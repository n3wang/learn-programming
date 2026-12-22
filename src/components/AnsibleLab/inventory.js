import yaml from 'js-yaml';

/** YAML 1.1 booleans and octal, as PyYAML (and so Ansible) reads them. */
const bool = new yaml.Type('tag:yaml.org,2002:bool', {
  kind: 'scalar',
  resolve: (d) => d !== null && /^(?:yes|no|true|false|on|off)$/i.test(d),
  construct: (d) => /^(?:yes|true|on)$/i.test(d),
  predicate: (o) => typeof o === 'boolean',
});
const int = new yaml.Type('tag:yaml.org,2002:int', {
  kind: 'scalar',
  resolve: (d) => d !== null && /^[-+]?(?:0|[1-9][0-9]*|0[0-7]+|0x[0-9a-fA-F]+)$/.test(d),
  construct: (d) => (/^[-+]?0[0-7]+$/.test(d) ? parseInt(d, 8) : Number(d)),
  predicate: (o) => Number.isInteger(o),
});
const vault = new yaml.Type('!vault', {kind: 'scalar', construct: () => 'vaulted-secret'});
const schema = yaml.DEFAULT_SCHEMA.extend({implicit: [bool, int], explicit: [vault]});

export class AnsibleError extends Error {}

export function loadYaml(text, file) {
  try {
    const data = yaml.load(text, {schema});
    const braces = (v) => v && typeof v === 'object' && (Array.isArray(v) ? v.some(braces) : Object.entries(v).some(([k, x]) => k.startsWith('[object') || braces(x)));
    if (braces(data)) {
      const line = text.split('\n').findIndex((l) => /:\s*\{\{/.test(l) || /^\s*-\s*\{\{/.test(l));
      const src = text.split('\n')[line] || '';
      throw new AnsibleError(
        `ERROR! We were unable to read either as JSON nor YAML.\n\nThe error appears to be in '${file}': line ${line + 1}, but may\nbe elsewhere in the file depending on the exact syntax problem.\n\nThe offending line appears to be:\n\n${src}\n${' '.repeat(Math.max(0, src.indexOf('{{')))}^ here\nWe could be wrong, but this one looks like it might be an issue with\nmissing quotes. Always quote template expression brackets when they\nstart a value. For instance:\n\n    with_items:\n      - {{ foo }}\n\nShould be written as:\n\n    with_items:\n      - "{{ foo }}"`,
      );
    }
    return data;
  } catch (e) {
    if (e instanceof AnsibleError) throw e;
    const line = (e.mark?.line ?? 0) + 1;
    const src = text.split('\n')[line - 1] ?? '';
    const tab = /\t/.test(src) ? '\nThere appears to be a tab character at the start of the line. YAML does\nnot use tabs for formatting. Use spaces.' : '';
    throw new AnsibleError(
      `ERROR! Syntax Error while loading YAML.\n  ${e.reason || e.message}\n\nThe error appears to be in '${file}': line ${line}, column ${(e.mark?.column ?? 0) + 1}, but may\nbe elsewhere in the file depending on the exact syntax problem.\n\nThe offending line appears to be:\n\n${src}\n${' '.repeat(e.mark?.column ?? 0)}^ here${tab}`,
    );
  }
}

export function scalar(raw) {
  const s = raw.trim();
  if (/^(['"]).*\1$/.test(s)) return s.slice(1, -1);
  if (/^-?\d+$/.test(s) && !/^-?0\d/.test(s)) return Number(s);
  if (/^(True|true|yes)$/.test(s)) return true;
  if (/^(False|false|no)$/.test(s)) return false;
  if (/^[[{].*[\]}]$/.test(s) && !s.startsWith('{{')) {
    try {
      return yaml.load(s, {schema});
    } catch {
      return s;
    }
  }
  return s;
}

/** key=value pairs, keeping quoted and {{ }} values whole. */
export function keyValues(text) {
  const out = {};
  const rest = [];
  const re = /(\w+)=((?:"(?:[^"\\]|\\.)*"|'[^']*'|\{\{.*?\}\}|[^\s"'{]|\{(?!\{))+)|(\S+)/g;
  for (let m = re.exec(text); m; m = re.exec(text)) {
    if (m[1]) out[m[1]] = scalar(m[2]);
    else rest.push(m[3]);
  }
  return {vars: out, rest};
}

export function expandRange(name) {
  const m = name.match(/^(.*?)\[(\w+):(\w+)(?::(\d+))?\](.*)$/);
  if (!m) return [name];
  const [, pre, from, to, step, post] = m;
  const out = [];
  const by = Number(step || 1);
  if (/^\d+$/.test(from)) {
    for (let i = Number(from); i <= Number(to); i += by) out.push(pre + String(i).padStart(from.length, '0') + post);
  } else {
    for (let c = from.charCodeAt(0); c <= to.charCodeAt(0); c += by) out.push(pre + String.fromCharCode(c) + post);
  }
  return out.flatMap(expandRange);
}

/** {hosts: {name: vars}, groups: {name: {hosts, children, vars}}} */
export function parseInventory(text, file = 'inventory.ini') {
  const inv = {hosts: {}, groups: {all: {hosts: [], children: [], vars: {}}, ungrouped: {hosts: [], children: [], vars: {}}}};
  const group = (n) => {
    inv.groups[n] = inv.groups[n] || {hosts: [], children: [], vars: {}};
    return inv.groups[n];
  };
  const addHost = (g, name, vars) => {
    expandRange(name).forEach((h) => {
      inv.hosts[h] = {...(inv.hosts[h] || {}), ...vars};
      if (!group(g).hosts.includes(h)) group(g).hosts.push(h);
    });
  };

  if (/\.ya?ml$/.test(file)) {
    const walk = (name, node) => {
      const g = group(name);
      Object.assign(g.vars, node?.vars || {});
      Object.entries(node?.hosts || {}).forEach(([h, v]) => addHost(name, h, v || {}));
      Object.entries(node?.children || {}).forEach(([c, sub]) => {
        if (name !== 'all' && !g.children.includes(c)) g.children.push(c);
        walk(c, sub);
      });
    };
    Object.entries(loadYaml(text, file) || {}).forEach(([n, node]) => walk(n, node));
  } else {
    let sect = 'ungrouped';
    let kind = 'hosts';
    text.split('\n').forEach((raw, i) => {
      const line = raw.replace(/(^|\s)[#;].*$/, '').trim();
      if (!line) return;
      const head = line.match(/^\[([^\]:]+)(?::(children|vars|hosts))?\]$/);
      if (head) {
        [, sect] = head;
        kind = head[2] || 'hosts';
        group(sect);
        return;
      }
      if (line.startsWith('[') ) throw new AnsibleError(`ERROR! ${file}:${i + 1}: Invalid section entry: '${line}'.`);
      if (kind === 'children') {
        group(line);
        group(sect).children.push(line);
      } else if (kind === 'vars') {
        const eq = line.indexOf('=');
        if (eq < 0) throw new AnsibleError(`ERROR! ${file}:${i + 1}: Expected key=value, got: ${line}`);
        group(sect).vars[line.slice(0, eq).trim()] = scalar(line.slice(eq + 1));
      } else {
        const [name] = line.split(/\s+/);
        addHost(sect, name, keyValues(line.slice(name.length)).vars);
      }
    });
  }
  Object.entries(inv.groups).forEach(([n, g]) => {
    if (!['all', 'ungrouped'].includes(n)) return;
    g.hosts = n === 'all' ? Object.keys(inv.hosts) : Object.keys(inv.hosts).filter((h) => !groupsOf(inv, h).length);
  });
  return inv;
}

export function groupHosts(inv, name, seen = new Set()) {
  if (seen.has(name) || !inv.groups[name]) return [];
  seen.add(name);
  if (name === 'all') return Object.keys(inv.hosts);
  const set = new Set([...inv.groups[name].hosts, ...inv.groups[name].children.flatMap((c) => groupHosts(inv, c, seen))]);
  return Object.keys(inv.hosts).filter((h) => set.has(h));
}

/** Groups of a host, parents before children, so later ones win. */
export function groupsOf(inv, host) {
  const depth = (g, d = 0) => {
    const up = Object.keys(inv.groups).filter((p) => p !== 'all' && inv.groups[p].children.includes(g));
    return up.length && d < 9 ? 1 + Math.max(...up.map((p) => depth(p, d + 1))) : 0;
  };
  return Object.keys(inv.groups)
    .filter((g) => !['all', 'ungrouped'].includes(g) && groupHosts(inv, g).includes(host))
    .sort((a, b) => depth(a) - depth(b) || (a < b ? -1 : 1));
}

const glob = (p) => new RegExp(`^${p.replace(/[.+^${}()|\\]/g, '\\$&').replace(/\*/g, '.*').replace(/\?/g, '.')}$`);

function matchOne(inv, p) {
  const hosts = Object.keys(inv.hosts);
  if (p === 'all' || p === '*') return hosts;
  if (p.startsWith('~')) {
    const re = new RegExp(`^(?:${p.slice(1)})`);
    const groups = Object.keys(inv.groups).filter((g) => re.test(g)).flatMap((g) => groupHosts(inv, g));
    return hosts.filter((h) => re.test(h) || groups.includes(h));
  }
  const sub = p.match(/^(.+)\[(-?\d+)(?:(:)(-?\d*))?\]$/);
  if (sub) {
    const base = matchOne(inv, sub[1]);
    const from = Number(sub[2]);
    if (!sub[3]) return base.slice(from).slice(0, 1);
    return base.slice(from, sub[4] === '' ? undefined : Number(sub[4]) + 1);
  }
  if (inv.groups[p]) return groupHosts(inv, p);
  if (p === 'localhost' && !inv.hosts.localhost) return ['localhost'];
  if (/[*?]/.test(p)) {
    const re = glob(p);
    const groups = Object.keys(inv.groups).filter((g) => re.test(g)).flatMap((g) => groupHosts(inv, g));
    return hosts.filter((h) => re.test(h) || groups.includes(h));
  }
  return hosts.filter((h) => h === p);
}

/** Ansible host patterns: union first, then :& intersections, then :! exclusions. */
export function matchPattern(inv, pattern) {
  const text = Array.isArray(pattern) ? pattern.join(',') : String(pattern);
  const parts = text.startsWith('~') ? [text] : text.split(/[,:](?![^[]*\])/).map((s) => s.trim()).filter(Boolean);
  const unknown = [];
  const find = (p) => {
    const got = matchOne(inv, p);
    if (!got.length && !inv.groups[p]) unknown.push(p);
    return got;
  };
  const plain = parts.filter((p) => !/^[&!]/.test(p));
  let hosts = plain.length ? [...new Set(plain.flatMap(find))] : Object.keys(inv.hosts);
  parts.filter((p) => p.startsWith('&')).forEach((p) => {
    const keep = find(p.slice(1));
    hosts = hosts.filter((h) => keep.includes(h));
  });
  parts.filter((p) => p.startsWith('!')).forEach((p) => {
    const drop = find(p.slice(1));
    hosts = hosts.filter((h) => !drop.includes(h));
  });
  return {hosts, unknown};
}

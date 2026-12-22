import {hash} from './jinja';

const DEB = 'Debian';
const DIRS = ['/', '/etc', '/usr', '/usr/share', '/usr/local', '/usr/local/bin', '/var', '/var/www', '/var/log', '/var/lib', '/opt', '/srv', '/home', '/home/ansible', '/root', '/tmp', '/etc/ssh', '/etc/cron.d', '/etc/profile.d', '/etc/systemd', '/etc/systemd/system', '/etc/sudoers.d', '/etc/ssl', '/etc/logrotate.d'];

/** deb / rpm: package name per OS family. service, conf: what installing it brings along. */
const CATALOG = [
  {deb: 'nginx', rpm: 'nginx', service: 'nginx', dirs: ['/etc/nginx', '/etc/nginx/conf.d', '/usr/share/nginx', '/usr/share/nginx/html'], debDirs: ['/etc/nginx/sites-available', '/etc/nginx/sites-enabled', '/var/www/html'], files: {'/etc/nginx/nginx.conf': 'worker_processes 1;\n', '/usr/share/nginx/html/index.html': '<h1>Welcome to nginx!</h1>\n'}},
  {deb: 'apache2', service: 'apache2', dirs: ['/etc/apache2', '/var/www/html'], files: {'/etc/apache2/apache2.conf': 'Listen 80\n'}},
  {rpm: 'httpd', service: 'httpd', dirs: ['/etc/httpd', '/etc/httpd/conf', '/etc/httpd/conf.d', '/var/www/html'], files: {'/etc/httpd/conf/httpd.conf': 'Listen 80\n'}},
  {deb: 'postgresql', rpm: 'postgresql-server', service: 'postgresql', dirs: ['/etc/postgresql'], files: {'/etc/postgresql/postgresql.conf': 'max_connections = 100\n'}},
  {deb: 'redis-server', rpm: 'redis', service: 'redis-server', rpmService: 'redis', dirs: ['/etc/redis'], files: {'/etc/redis/redis.conf': 'bind 127.0.0.1\nport 6379\n'}},
  {deb: 'haproxy', rpm: 'haproxy', service: 'haproxy', dirs: ['/etc/haproxy'], files: {'/etc/haproxy/haproxy.cfg': 'global\n  maxconn 256\n'}},
  {deb: 'memcached', rpm: 'memcached', service: 'memcached', dirs: [], files: {'/etc/memcached.conf': '-m 64\n'}},
  {deb: 'chrony', rpm: 'chrony', service: 'chrony', rpmService: 'chronyd', dirs: ['/etc/chrony'], files: {'/etc/chrony/chrony.conf': 'pool pool.ntp.org iburst\n'}},
  {deb: 'fail2ban', rpm: 'fail2ban', service: 'fail2ban', dirs: ['/etc/fail2ban'], files: {}},
  {deb: 'supervisor', rpm: 'supervisor', service: 'supervisor', rpmService: 'supervisord', dirs: ['/etc/supervisor', '/etc/supervisor/conf.d'], files: {}},
  {deb: 'docker.io', rpm: 'docker-ce', service: 'docker', dirs: ['/etc/docker'], files: {}},
  ...['git', 'curl', 'wget', 'htop', 'tree', 'vim', 'tmux', 'jq', 'unzip', 'rsync', 'openssl', 'ufw', 'python3', 'python3-pip', 'nodejs', 'make', 'gcc', 'ca-certificates', 'acl'].map((n) => ({deb: n, rpm: n})),
  ...['python3-psycopg2', 'python3-venv', 'libpq-dev', 'build-essential', 'apt-transport-https'].map((n) => ({deb: n})),
  ...['python3-devel', 'epel-release', 'libpq-devel', 'firewalld'].map((n) => ({rpm: n})),
];

const CONF_ROOT = {'redis-server': '/etc/redis', redis: '/etc/redis', memcached: '/etc/memcached.conf', chronyd: '/etc/chrony', ssh: '/etc/ssh', sshd: '/etc/ssh'};

export function newHost(name, spec = {}) {
  const os = spec.os || 'Ubuntu';
  const family = ['Ubuntu', 'Debian'].includes(os) ? DEB : 'RedHat';
  const h = {
    name,
    os,
    family,
    fs: {},
    packages: {python3: true, 'ca-certificates': true, curl: true},
    services: {},
    users: {root: {base: true}, ansible: {base: true, groups: ['sudo']}},
    groups: {sudo: {base: true}, 'www-data': {base: true}},
    misc: {},
    flags: {},
    crons: {},
    unreachable: Boolean(spec.unreachable),
    outdated: spec.outdated || [],
  };
  DIRS.forEach((d) => {
    h.fs[d] = {type: 'dir', mode: d === '/tmp' ? '1777' : '0755', owner: d === '/home/ansible' ? 'ansible' : 'root', group: 'root', base: true};
  });
  const put = (p, content) => {
    h.fs[p] = {type: 'file', content, mode: '0644', owner: 'root', group: 'root', base: true};
  };
  put('/etc/hosts', '127.0.0.1 localhost\n');
  put('/etc/ssh/sshd_config', 'Port 22\nPermitRootLogin yes\n#PasswordAuthentication yes\n');
  h.packages['openssh-server'] = true;
  const ssh = family === DEB ? 'ssh' : 'sshd';
  h.services[ssh] = {running: true, enabled: true, restarts: 0, base: true};
  Object.entries(spec.files || {}).forEach(([p, c]) => put(p, c));
  (spec.packages || []).forEach((p) => install(h, p));
  Object.entries(spec.services || {}).forEach(([n, s]) => {
    h.services[n] = {running: true, enabled: true, restarts: 0, ...h.services[n], ...s};
  });
  Object.entries(spec.users || {}).forEach(([n, u]) => {
    h.users[n] = {groups: [], ...u};
  });
  Object.values(h.services).forEach((s, i) => {
    s.loaded = confHash(h, Object.keys(h.services)[i]);
  });
  h.basePackages = {...h.packages};
  const ip = spec.ip || `10.0.0.${10 + (parseInt(hash(name), 16) % 200)}`;
  h.facts = {
    os_family: family,
    distribution: os,
    distribution_version: {Ubuntu: '22.04', Debian: '12', Rocky: '9.3', CentOS: '9', Fedora: '39'}[os] || '1',
    distribution_major_version: {Ubuntu: '22', Debian: '12', Rocky: '9', CentOS: '9', Fedora: '39'}[os] || '1',
    distribution_release: {Ubuntu: 'jammy', Debian: 'bookworm'}[os] || 'NA',
    pkg_mgr: family === DEB ? 'apt' : 'dnf',
    service_mgr: 'systemd',
    hostname: name.split('.')[0],
    nodename: name.split('.')[0],
    fqdn: name,
    architecture: 'x86_64',
    kernel: '5.15.0-91-generic',
    system: 'Linux',
    processor_vcpus: 2,
    memtotal_mb: 2048,
    user_id: 'ansible',
    default_ipv4: {address: ip, interface: 'eth0'},
    all_ipv4_addresses: [ip],
    python_version: '3.10.12',
    ...(spec.facts || {}),
  };
  return h;
}

export function confHash(h, svc) {
  const root = CONF_ROOT[svc] || `/etc/${svc}`;
  return hash(Object.keys(h.fs).sort()
    .filter((p) => p === root || p.startsWith(`${root}/`) || p === `/etc/systemd/system/${svc}.service`)
    .map((p) => `${p}:${h.fs[p].type}:${h.fs[p].content || h.fs[p].target || ''}`).join('|'));
}

const entry = (h, name) => CATALOG.find((c) => (h.family === DEB ? c.deb : c.rpm) === name);

function install(h, name) {
  const c = entry(h, name);
  h.packages[name] = true;
  if (!c) return;
  [...(c.dirs || []), ...(h.family === DEB ? c.debDirs || [] : [])].forEach((d) => {
    h.fs[d] = h.fs[d] || {type: 'dir', mode: '0755', owner: 'root', group: 'root', base: true};
  });
  Object.entries(c.files || {}).forEach(([p, content]) => {
    h.fs[p] = h.fs[p] || {type: 'file', content, mode: '0644', owner: 'root', group: 'root', base: true};
  });
  if (c.service) {
    const s = h.family === DEB ? c.service : c.rpmService || c.service;
    // Debian packages start their service on install; Red Hat ones do not.
    h.services[s] = h.services[s] || {running: h.family === DEB, enabled: h.family === DEB, restarts: 0, loaded: confHash(h, s)};
  }
}

const parent = (p) => p.split('/').slice(0, -1).join('/') || '/';
const tidy = (p) => (p.length > 1 ? String(p).replace(/\/+$/, '') : p);
const mode = (m) => (m === undefined || m === null ? undefined : typeof m === 'number' ? `0${m.toString(8)}` : /^\d{3}$/.test(m) ? `0${m}` : String(m));
const writable = (p) => p.startsWith('/tmp') || p.startsWith('/home/ansible');
const arr = (v) => (v === undefined || v === null || v === '' ? [] : Array.isArray(v) ? v : String(v).split(',').map((s) => s.trim()).filter(Boolean));
const fail = (msg, more) => ({changed: false, failed: true, msg, ...more});

function follow(h, p) {
  const f = h.fs[p];
  return f?.type === 'link' ? f.target : p;
}

function setAttrs(h, p, a) {
  const f = h.fs[p];
  let changed = false;
  const next = {mode: mode(a.mode), owner: a.owner, group: a.group};
  if (next.owner && !h.users[next.owner] && next.owner !== 'www-data') return fail(`chown failed: failed to look up user ${next.owner}`);
  if (next.group && !h.groups[next.group] && !h.users[next.group]) return fail(`chgrp failed: failed to look up group ${next.group}`);
  Object.entries(next).forEach(([k, v]) => {
    if (v !== undefined && f[k] !== v) {
      f[k] = v;
      changed = true;
    }
  });
  return {changed};
}

function writeFile(h, a, content, ctx, srcName) {
  let dest = a.dest || a.path;
  if (dest.endsWith('/') || h.fs[dest]?.type === 'dir') dest = `${tidy(dest)}/${srcName || ''}`;
  dest = follow(h, dest);
  const dir = parent(dest);
  if (!h.fs[dir]) return fail(`Destination directory ${dir} does not exist`);
  if (!ctx.root && !writable(dest)) return fail(`Destination ${dir} not writable`);
  const old = h.fs[dest];
  if (old && a.force === false) return {changed: false, dest};
  const before = old?.content;
  const changed = !old || old.content !== content;
  h.fs[dest] = {type: 'file', mode: '0644', owner: ctx.root ? 'root' : 'ansible', group: 'root', ...old, content};
  delete h.fs[dest].base;
  if (old && !changed) h.fs[dest].base = old.base;
  const at = setAttrs(h, dest, a);
  if (at.failed) return at;
  const f = h.fs[dest];
  return {changed: changed || at.changed, dest, mode: f.mode, owner: f.owner, state: 'file', checksum: hash(content), diff: changed ? {before: before ?? '', after: content, path: dest} : undefined};
}

function pkgModule(kind) {
  return (h, a, ctx) => {
    const need = {apt: DEB, dnf: 'RedHat', yum: 'RedHat'}[kind];
    if (need && need !== h.family) {
      return fail(kind === 'apt' ? 'Failed to find required executable "apt-get" in paths: /usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin' : `Could not detect a supported ${kind} backend on this ${h.os} host. It uses apt.`);
    }
    const names = arr(a.name ?? a.pkg ?? a.package).map((n) => String(n).split(/[=<>]/)[0]);
    const state = {installed: 'present', removed: 'absent', undefined: 'present'}[a.state] || a.state;
    const updating = Boolean(a.update_cache);
    if (!ctx.root && (names.length || updating)) {
      return fail(h.family === DEB
        ? 'Failed to lock apt for exclusive operation: Failed to lock directory /var/lib/apt/lists/: E:Could not open lock file /var/lib/apt/lists/lock - open (13: Permission denied)'
        : 'This command has to be run under the root user.');
    }
    const missing = names.filter((n) => state !== 'absent' && !entry(h, n) && !h.packages[n]);
    if (missing.length) return fail(h.family === DEB ? `No package matching '${missing[0]}' is available` : `Failed to install some of the specified packages`, h.family === DEB ? {} : {failures: missing.map((m) => `No package ${m} available.`)});
    let changed = false;
    names.forEach((n) => {
      if (state === 'absent') {
        if (h.packages[n]) {
          delete h.packages[n];
          const c = entry(h, n);
          if (c?.service) delete h.services[h.family === DEB ? c.service : c.rpmService || c.service];
          changed = true;
        }
      } else if (!h.packages[n]) {
        install(h, n);
        changed = true;
      } else if (state === 'latest' && h.outdated.includes(n)) {
        h.outdated = h.outdated.filter((x) => x !== n);
        changed = true;
      }
    });
    return {changed, ...(updating ? {cache_updated: false} : {})};
  };
}

function brokenConfig(h, svc) {
  const root = CONF_ROOT[svc] || `/etc/${svc}`;
  if (svc !== 'nginx') return null;
  const bad = Object.keys(h.fs).find((p) => {
    const f = h.fs[p];
    if (!p.startsWith(`${root}/`) || f.type !== 'file') return false;
    return (f.content.match(/\{/g) || []).length !== (f.content.match(/\}/g) || []).length;
  });
  return bad ? `nginx: [emerg] unexpected end of file, expecting "}" in ${bad}:${h.fs[bad].content.trimEnd().split('\n').length}` : null;
}

function service(h, a, ctx) {
  const name = String(a.name ?? a.service ?? '').replace(/\.service$/, '');
  if (!name) return a.daemon_reload ? {changed: false} : fail('missing required arguments: name');
  if (!h.services[name] && h.fs[`/etc/systemd/system/${name}.service`]) h.services[name] = {running: false, enabled: false, restarts: 0};
  const s = h.services[name];
  if (!s) return fail(`Could not find the requested service ${name}: host`);
  const before = JSON.stringify(s);
  const wants = a.state;
  const acts = ['restarted', 'reloaded'].includes(wants) || (wants === 'started' && !s.running) || (wants === 'stopped' && s.running) || (a.enabled !== undefined && a.enabled !== s.enabled);
  if (acts && !ctx.root) return fail(`Unable to ${wants === 'stopped' ? 'stop' : 'start'} service ${name}: Failed to ${wants === 'stopped' ? 'stop' : 'start'} ${name}.service: Interactive authentication required.`);
  if (['restarted', 'reloaded'].includes(wants) || (wants === 'started' && !s.running)) {
    const bad = brokenConfig(h, name);
    if (bad) {
      if (wants !== 'reloaded') s.running = false;
      return fail(`Unable to ${wants === 'reloaded' ? 'reload' : 'restart'} service ${name}: Job for ${name}.service failed because the control process exited with error code.\nSee "systemctl status ${name}.service" and "journalctl -xeu ${name}.service" for details.\n${bad}`);
    }
    s.running = true;
    s.loaded = confHash(h, name);
    if (wants !== 'started') s.restarts += 1;
  }
  if (wants === 'stopped') s.running = false;
  if (a.enabled !== undefined) s.enabled = a.enabled;
  return {changed: before !== JSON.stringify(s) || ['restarted', 'reloaded'].includes(wants), name, ...(wants ? {state: s.running ? 'started' : 'stopped'} : {}), enabled: s.enabled};
}

function file(h, a, ctx) {
  const p = tidy(a.path ?? a.dest ?? a.name);
  const f = h.fs[p];
  const state = a.state || (f ? (f.type === 'dir' ? 'directory' : 'file') : 'file');
  if (!ctx.root && !writable(p)) return fail(`[Errno 13] Permission denied: b'${p}'`, {path: p});
  if (state === 'absent') {
    if (!f) return {changed: false, path: p, state};
    Object.keys(h.fs).forEach((k) => {
      if (k === p || k.startsWith(`${p}/`)) delete h.fs[k];
    });
    return {changed: true, path: p, state};
  }
  let changed = false;
  if (state === 'directory') {
    if (f && f.type !== 'dir') return fail(`${p} already exists as a file`, {path: p});
    if (!f) {
      p.split('/').slice(1).reduce((up, part) => {
        const here = `${up}/${part}`;
        h.fs[here] = h.fs[here] || {type: 'dir', mode: '0755', owner: 'root', group: 'root'};
        return here;
      }, '');
      changed = true;
    }
  } else if (state === 'link' || state === 'hard') {
    if (!a.src) return fail('src is required for creating new symlinks');
    if (f && f.type === 'link' && f.target === a.src) return {changed: false, dest: p, src: a.src, state};
    if (f && f.type !== 'link' && !a.force) return fail(`refusing to convert from ${f.type === 'dir' ? 'directory' : 'file'} to symlink for ${p}`, {path: p});
    if (!h.fs[a.src] && !a.force) return fail(`src file does not exist, use "force=yes" if you really want to create the link: ${a.src}`, {path: p, src: a.src});
    if (!h.fs[parent(p)]) return fail(`Error while linking: [Errno 2] No such file or directory`, {path: p});
    h.fs[p] = {type: 'link', target: a.src, mode: '0777', owner: 'root', group: 'root'};
    return {changed: true, dest: p, src: a.src, state};
  } else if (state === 'touch') {
    if (!h.fs[parent(p)]) return fail(`Error, could not touch target: [Errno 2] No such file or directory: b'${p}'`, {path: p});
    h.fs[p] = f || {type: 'file', content: '', mode: '0644', owner: 'root', group: 'root'};
    changed = true;
  } else if (!f) return fail(`file (${p}) is absent, cannot continue`, {path: p, state: 'absent'});
  const at = setAttrs(h, p, a);
  if (at.failed) return at;
  if (a.recurse) {
    Object.keys(h.fs).filter((k) => k.startsWith(`${p}/`)).forEach((k) => {
      if (setAttrs(h, k, {owner: a.owner, group: a.group}).changed) at.changed = true;
    });
  }
  return {changed: changed || at.changed, path: p, state, mode: h.fs[p].mode, owner: h.fs[p].owner};
}

function editFile(h, a, ctx, edit) {
  const p = follow(h, a.path ?? a.dest ?? a.name);
  const f = h.fs[p];
  if (!f && !a.create) return fail(`Destination ${p} does not exist !`, {rc: 257});
  if (!ctx.root && !writable(p)) return fail(`The destination directory (${parent(p)}) is not writable by the current user. Error was: [Errno 13] Permission denied`);
  const text = f?.content ?? '';
  const next = edit(text);
  if (next.failed) return next;
  const changed = next.text !== text || !f;
  if (changed) {
    h.fs[p] = {type: 'file', mode: '0644', owner: 'root', group: 'root', ...f, content: next.text};
    delete h.fs[p].base;
  }
  const at = setAttrs(h, p, a);
  if (at.failed) return at;
  return {changed: changed || at.changed, msg: changed ? next.msg : '', diff: changed ? {before: text, after: next.text, path: p} : undefined};
}

const lines = (t) => (t === '' ? [] : t.replace(/\n$/, '').split('\n'));
const rx = (p, f = '') => new RegExp(String(p), f);

function place(l, a, items) {
  const after = a.insertafter && a.insertafter !== 'EOF' ? l.map((x) => rx(a.insertafter).test(x)).lastIndexOf(true) : -1;
  const before = a.insertbefore ? (a.insertbefore === 'BOF' ? 0 : l.map((x) => rx(a.insertbefore).test(x)).lastIndexOf(true)) : -1;
  const at = before >= 0 ? before : after >= 0 ? after + 1 : l.length;
  return [...l.slice(0, at), ...items, ...l.slice(at)];
}

function lineinfile(h, a, ctx) {
  return editFile(h, a, ctx, (text) => {
    const l = lines(text);
    if (a.state === 'absent') {
      const keep = l.filter((x) => (a.regexp ? !rx(a.regexp).test(x) : x !== a.line));
      return {text: keep.length === l.length ? text : `${keep.join('\n')}\n`, msg: `${l.length - keep.length} line(s) removed`};
    }
    if (a.line === undefined) return fail('line is required with state=present');
    const at = a.regexp ? l.map((x) => rx(a.regexp).test(x)).lastIndexOf(true) : -1;
    if (at >= 0) {
      if (l[at] === String(a.line)) return {text};
      l[at] = String(a.line);
      return {text: `${l.join('\n')}\n`, msg: 'line replaced'};
    }
    if (l.includes(String(a.line))) return {text};
    return {text: `${place(l, a, [String(a.line)]).join('\n')}\n`, msg: 'line added'};
  });
}

function blockinfile(h, a, ctx) {
  return editFile(h, a, ctx, (text) => {
    const mark = a.marker || '# {mark} ANSIBLE MANAGED BLOCK';
    const [b, e] = [mark.replace('{mark}', 'BEGIN'), mark.replace('{mark}', 'END')];
    const l = lines(text);
    const [i, j] = [l.indexOf(b), l.indexOf(e)];
    const body = a.state === 'absent' || !a.block ? [] : [b, ...lines(String(a.block)), e];
    const next = i >= 0 && j > i ? [...l.slice(0, i), ...body, ...l.slice(j + 1)] : place(l, a, body);
    return {text: next.length ? `${next.join('\n')}\n` : '', msg: i >= 0 ? 'Block updated' : 'Block inserted'};
  });
}

/** Commands a lab can use. A world adds its own with {match, stdout, rc, once, then, creates}. */
function shell(h, line, ctx, isShell) {
  const custom = (ctx.world.commands || []).find((c) => (!c.hosts || c.hosts.includes(h.name)) && rx(c.match).test(line));
  if (custom) {
    const key = custom.match;
    const again = custom.then && h.flags[key];
    const r = again ? custom.then : custom;
    if (r.root && !ctx.root) return {rc: 1, stderr: 'Permission denied (are you root?)', stdout: ''};
    h.flags[key] = (h.flags[key] || 0) + 1;
    if (r.failFirst && h.flags[key] <= r.failFirst) return {rc: 1, stdout: '', stderr: r.stderr || 'not ready'};
    Object.entries(r.writes || {}).forEach(([p, content]) => {
      h.fs[p] = {type: 'file', content, mode: '0644', owner: 'root', group: 'root'};
    });
    return {rc: r.failFirst ? 0 : r.rc || 0, stdout: r.stdout || '', stderr: r.failFirst ? '' : r.stderr || ''};
  }
  const [cmd, ...rest] = line.trim().split(/\s+/);
  const arg = rest.join(' ');
  if (isShell && /&&|\|\||[|;>]/.test(line)) {
    const redirect = line.match(/^echo\s+(['"]?)(.*?)\1\s*(>>?)\s*(\S+)$/);
    if (redirect) {
      const [, , text, op, p] = redirect;
      if (!ctx.root && !writable(p)) return {rc: 1, stdout: '', stderr: `/bin/sh: 1: cannot create ${p}: Permission denied`};
      h.fs[p] = {type: 'file', mode: '0644', owner: 'root', group: 'root', ...h.fs[p], content: `${op === '>>' ? h.fs[p]?.content || '' : ''}${text}\n`};
      delete h.fs[p].base;
      return {rc: 0, stdout: '', stderr: ''};
    }
    return {rc: 0, stdout: '', stderr: ''};
  }
  const fsAt = (p) => h.fs[follow(h, tidy(p))];
  switch (cmd.split('/').pop()) {
    case 'echo': return {rc: 0, stdout: arg.replace(/^(['"])(.*)\1$/, '$2'), stderr: ''};
    case 'true': case 'sleep': return {rc: 0, stdout: '', stderr: ''};
    case 'false': return {rc: 1, stdout: '', stderr: ''};
    case 'hostname': return {rc: 0, stdout: h.facts.hostname, stderr: ''};
    case 'whoami': return {rc: 0, stdout: ctx.root ? 'root' : 'ansible', stderr: ''};
    case 'uptime': return {rc: 0, stdout: ' 09:41:07 up 12 days,  3:22,  1 user,  load average: 0.08, 0.03, 0.01', stderr: ''};
    case 'date': return {rc: 0, stdout: 'Mon Jan  8 09:41:07 UTC 2024', stderr: ''};
    case 'uname': return {rc: 0, stdout: rest[0] === '-r' ? h.facts.kernel : 'Linux', stderr: ''};
    case 'df': return {rc: 0, stdout: 'Filesystem      Size  Used Avail Use% Mounted on\n/dev/sda1        39G  4.1G   35G  11% /', stderr: ''};
    case 'cat': case 'tail': case 'head': {
      const p = rest[rest.length - 1];
      return fsAt(p)?.type === 'file' ? {rc: 0, stdout: fsAt(p).content.replace(/\n$/, ''), stderr: ''} : {rc: 1, stdout: '', stderr: `${cmd}: ${p}: No such file or directory`};
    }
    case 'ls': {
      const p = tidy(rest.filter((x) => !x.startsWith('-')).pop() || '/home/ansible');
      if (!h.fs[p]) return {rc: 2, stdout: '', stderr: `ls: cannot access '${p}': No such file or directory`};
      return {rc: 0, stdout: Object.keys(h.fs).filter((k) => k !== '/' && parent(k) === p).map((k) => k.split('/').pop()).sort().join('\n'), stderr: ''};
    }
    case 'test': return {rc: fsAt(rest[rest.length - 1]) ? 0 : 1, stdout: '', stderr: ''};
    case 'mkdir': {
      const p = tidy(rest[rest.length - 1]);
      if (h.fs[p] && !rest.includes('-p')) return {rc: 1, stdout: '', stderr: `mkdir: cannot create directory ‘${p}’: File exists`};
      if (!ctx.root && !writable(p)) return {rc: 1, stdout: '', stderr: `mkdir: cannot create directory ‘${p}’: Permission denied`};
      h.fs[p] = h.fs[p] || {type: 'dir', mode: '0755', owner: 'root', group: 'root'};
      return {rc: 0, stdout: '', stderr: ''};
    }
    case 'touch': {
      h.fs[arg] = h.fs[arg] || {type: 'file', content: '', mode: '0644', owner: 'root', group: 'root'};
      return {rc: 0, stdout: '', stderr: ''};
    }
    case 'nginx': {
      if (!h.packages.nginx) return null;
      if (rest[0] === '-v') return {rc: 0, stdout: '', stderr: 'nginx version: nginx/1.18.0'};
      const bad = brokenConfig(h, 'nginx');
      return bad ? {rc: 1, stdout: '', stderr: `${bad}\nnginx: configuration file /etc/nginx/nginx.conf test failed`} : {rc: 0, stdout: '', stderr: 'nginx: configuration file /etc/nginx/nginx.conf test is successful'};
    }
    case 'systemctl': {
      const s = h.services[rest[1]];
      if (rest[0] === 'is-active') return {rc: s?.running ? 0 : 3, stdout: s?.running ? 'active' : 'inactive', stderr: ''};
      const r = service(h, {name: rest[1], state: {restart: 'restarted', start: 'started', stop: 'stopped', reload: 'reloaded'}[rest[0]]}, ctx);
      return r.failed ? {rc: 1, stdout: '', stderr: r.msg} : {rc: 0, stdout: '', stderr: ''};
    }
    case 'apt-get': case 'apt': {
      const r = pkgModule('apt')(h, {name: rest.slice(1).filter((x) => !x.startsWith('-')), state: rest[0] === 'remove' ? 'absent' : 'present'}, ctx);
      return r.failed ? {rc: 100, stdout: '', stderr: r.msg} : {rc: 0, stdout: 'Reading package lists...', stderr: ''};
    }
    case 'git': return h.packages.git ? {rc: 0, stdout: 'git version 2.34.1', stderr: ''} : null;
    case 'python3': return {rc: 0, stdout: 'Python 3.10.12', stderr: ''};
    default: return isShell ? {rc: 127, stdout: '', stderr: `/bin/sh: 1: ${cmd}: not found`} : null;
  }
}

function command(isShell) {
  return (h, a, ctx) => {
    const line = Array.isArray(a.argv) ? a.argv.join(' ') : String(a.cmd ?? a._raw ?? '').trim();
    if (!line) return fail('no command given', {rc: 256});
    if (a.creates && h.fs[tidy(a.creates)]) return {changed: false, rc: 0, cmd: line, stdout: `skipped, since ${a.creates} exists`, stdout_lines: [], stderr: '', stderr_lines: []};
    if (a.removes && !h.fs[tidy(a.removes)]) return {changed: false, rc: 0, cmd: line, stdout: `skipped, since ${a.removes} does not exist`, stdout_lines: [], stderr: '', stderr_lines: []};
    if (ctx.check) return {changed: false, skipped: true, msg: 'skipped, running in check mode'};
    if (a.chdir && !h.fs[tidy(a.chdir)]) return fail(`Unable to change directory before execution: [Errno 2] No such file or directory: b'${a.chdir}'`);
    const r = shell(h, line, ctx, isShell);
    if (!r) return fail(`[Errno 2] No such file or directory: b'${line.split(/\s+/)[0]}'`, {cmd: line, rc: 2, stdout: '', stderr: ''});
    if (a.creates && !r.rc && !h.fs[tidy(a.creates)]) h.fs[tidy(a.creates)] = {type: 'file', content: '', mode: '0644', owner: 'root', group: 'root'};
    return {changed: true, cmd: line, rc: r.rc, stdout: r.stdout, stdout_lines: lines(r.stdout), stderr: r.stderr, stderr_lines: lines(r.stderr), ...(r.rc ? {failed: true, msg: 'non-zero return code'} : {})};
  };
}

function uri(h, a, ctx) {
  const urls = ctx.world.urls || {};
  const hit = Object.keys(urls).find((u) => String(a.url).startsWith(u));
  let status = -1;
  let content = '';
  if (hit) {
    const u = urls[hit];
    h.flags[hit] = (h.flags[hit] || 0) + 1;
    status = u.readyAfter && h.flags[hit] <= u.readyAfter ? 503 : u.status || 200;
    content = u.content || '';
  } else {
    const m = String(a.url).match(/^https?:\/\/([^:/]+)(?::(\d+))?/);
    const target = m && (['localhost', '127.0.0.1'].includes(m[1]) ? h : ctx.find(m[1]));
    if (target && ['nginx', 'apache2', 'httpd'].some((s) => target.services[s]?.running)) {
      status = 200;
      content = (target.fs['/usr/share/nginx/html/index.html'] || target.fs['/var/www/html/index.html'])?.content || '';
    }
  }
  const want = a.status_code ? [].concat(a.status_code).map(Number) : [200];
  const base = {changed: false, status, url: a.url, ...(a.return_content ? {content} : {})};
  if (!want.includes(status)) return {...base, failed: true, msg: status === -1 ? 'Status code was -1 and not [200]: Request failed: <urlopen error [Errno 111] Connection refused>' : `Status code was ${status} and not [${want.join(', ')}]: HTTP Error ${status}`};
  return {...base, msg: 'OK (unknown bytes)'};
}

/** Modules that just keep a named record: enough to show idempotence. */
function record(key, {root = true, absent = ['absent']} = {}) {
  return (h, a, ctx) => {
    const id = String([].concat(a[key] ?? a.name ?? a.host ?? 'default').join(','));
    if (root && !ctx.root) return fail('You need to be root to perform this command.');
    const store = h.misc[ctx.module] = h.misc[ctx.module] || {};
    if (absent.includes(a.state)) {
      const had = Boolean(store[id]);
      delete store[id];
      return {changed: had};
    }
    const next = JSON.stringify(a);
    const changed = !store[id] || JSON.stringify(store[id]) !== next;
    store[id] = JSON.parse(next);
    return {changed, name: id};
  };
}

const F = ['mode', 'owner', 'group'];

/** name: [function, allowed arguments, required arguments] */
export const MODULES = {
  ping: [(h, a) => ({changed: false, ping: a.data || 'pong'}), ['data']],
  setup: [(h) => ({changed: false, ansible_facts: h.facts}), ['filter', 'gather_subset']],
  apt: [pkgModule('apt'), ['name', 'pkg', 'package', 'state', 'update_cache', 'cache_valid_time', 'upgrade', 'autoremove', 'purge', 'install_recommends', 'force_apt_get', 'default_release', 'deb']],
  dnf: [pkgModule('dnf'), ['name', 'pkg', 'state', 'update_cache', 'enablerepo', 'disablerepo', 'disable_gpg_check']],
  yum: [pkgModule('yum'), ['name', 'pkg', 'state', 'update_cache', 'enablerepo', 'disablerepo', 'disable_gpg_check']],
  package: [pkgModule('package'), ['name', 'state', 'use', 'update_cache'], ['name', 'state']],
  service: [service, ['name', 'state', 'enabled', 'arguments', 'pattern', 'sleep'], ['name']],
  systemd: [service, ['name', 'service', 'state', 'enabled', 'daemon_reload', 'masked', 'scope']],
  copy: [(h, a, ctx) => {
    if (a.content !== undefined && a.src) return fail('src and content are mutually exclusive');
    if (a.content !== undefined) return writeFile(h, a, typeof a.content === 'string' ? a.content : JSON.stringify(a.content), ctx);
    if (!a.src) return fail('src (or content) is required');
    if (a.remote_src) {
      if (h.fs[a.src]?.type !== 'file') return fail(`Source ${a.src} not found`);
      return writeFile(h, a, h.fs[a.src].content, ctx, a.src.split('/').pop());
    }
    const f = ctx.localFile(a.src, 'files');
    if (f === null) return fail(`Could not find or access '${a.src}'\nSearched in:\n\t${ctx.searched(a.src, 'files').join('\n\t')} on the Ansible Controller.\nIf you are using a module and expect the file to exist on the remote, see the remote_src option`);
    return writeFile(h, a, f, ctx, a.src.split('/').pop());
  }, ['src', 'content', 'dest', 'backup', 'force', 'remote_src', 'validate', 'directory_mode', ...F], ['dest']],
  template: [(h, a, ctx) => {
    const f = ctx.localFile(a.src, 'templates');
    if (f === null) return fail(`Could not find or access '${a.src}'\nSearched in:\n\t${ctx.searched(a.src, 'templates').join('\n\t')} on the Ansible Controller.\nIf you are using a module and expect the file to exist on the remote, see the remote_src option`);
    return writeFile(h, a, ctx.renderFile(f), ctx, a.src.split('/').pop().replace(/\.j2$/, ''));
  }, ['src', 'dest', 'backup', 'force', 'validate', 'trim_blocks', 'lstrip_blocks', ...F], ['src', 'dest']],
  file: [file, ['path', 'dest', 'name', 'state', 'src', 'recurse', 'force', ...F]],
  lineinfile: [lineinfile, ['path', 'dest', 'name', 'line', 'regexp', 'state', 'insertafter', 'insertbefore', 'create', 'backup', 'backrefs', 'validate', ...F]],
  blockinfile: [blockinfile, ['path', 'dest', 'name', 'block', 'marker', 'state', 'insertafter', 'insertbefore', 'create', 'backup', 'validate', ...F]],
  replace: [(h, a, ctx) => editFile(h, a, ctx, (t) => ({text: t.replace(rx(a.regexp, 'gm'), a.replace ?? ''), msg: 'replacements made'})), ['path', 'dest', 'regexp', 'replace', 'backup', ...F], ['regexp']],
  stat: [(h, a) => {
    const f = h.fs[tidy(a.path)];
    return {changed: false, stat: f ? {exists: true, isdir: f.type === 'dir', isreg: f.type === 'file', islnk: f.type === 'link', mode: f.mode, pw_name: f.owner, gr_name: f.group, size: (f.content || '').length, checksum: hash(f.content || '')} : {exists: false}};
  }, ['path', 'follow', 'get_checksum'], ['path']],
  slurp: [(h, a) => (h.fs[a.src]?.type === 'file' ? {changed: false, content: btoa(h.fs[a.src].content), encoding: 'base64', source: a.src} : fail(`file not found: ${a.src}`)), ['src'], ['src']],
  user: [(h, a, ctx) => {
    const name = a.name;
    const u = h.users[name];
    if (a.state === 'absent') {
      if (!u) return {changed: false, name, state: 'absent'};
      if (!ctx.root) return fail(`userdel: Permission denied.`);
      delete h.users[name];
      return {changed: true, name, state: 'absent'};
    }
    const groups = arr(a.groups);
    const lost = groups.find((g) => !h.groups[g]);
    if (lost) return fail(`Group ${lost} does not exist`);
    const next = {...(u || {groups: []})};
    if (a.groups !== undefined) next.groups = a.append ? [...new Set([...next.groups, ...groups])] : groups;
    ['shell', 'home', 'comment', 'uid', 'system', 'group'].forEach((k) => {
      if (a[k] !== undefined) next[k] = a[k];
    });
    if (a.password !== undefined && (a.update_password !== 'on_create' || !u)) next.password = a.password;
    const changed = !u || JSON.stringify(u) !== JSON.stringify(next);
    if (changed && !ctx.root) return fail(`useradd: Permission denied.\nuseradd: cannot lock /etc/passwd; try again later.`, {name, rc: 1});
    if (changed) delete next.base;
    h.users[name] = next;
    h.groups[name] = h.groups[name] || {base: true};
    if (!u && a.create_home !== false) h.fs[next.home || `/home/${name}`] = {type: 'dir', mode: '0755', owner: name, group: name};
    return {changed, name, state: 'present', groups: next.groups.join(',')};
  }, ['name', 'state', 'groups', 'append', 'shell', 'home', 'comment', 'uid', 'system', 'group', 'password', 'update_password', 'create_home', 'createhome', 'remove', 'generate_ssh_key'], ['name']],
  group: [(h, a, ctx) => {
    const had = Boolean(h.groups[a.name]);
    const want = a.state !== 'absent';
    if (had !== want && !ctx.root) return fail('groupadd: Permission denied.');
    if (want && !had) h.groups[a.name] = {};
    if (!want) delete h.groups[a.name];
    return {changed: had !== want, name: a.name};
  }, ['name', 'state', 'gid', 'system'], ['name']],
  cron: [(h, a) => {
    const id = a.name;
    if (a.state === 'absent') {
      const had = Boolean(h.crons[id]);
      delete h.crons[id];
      return {changed: had};
    }
    const when = a.special_time ? `@${a.special_time}` : ['minute', 'hour', 'day', 'month', 'weekday'].map((k) => a[k] ?? '*').join(' ');
    const next = `${when} ${a.job}`;
    const changed = h.crons[id] !== next;
    h.crons[id] = next;
    return {changed};
  }, ['name', 'job', 'minute', 'hour', 'day', 'month', 'weekday', 'special_time', 'state', 'user', 'cron_file'], ['name']],
  git: [(h, a, ctx) => {
    if (!h.packages.git) return fail('Failed to find required executable "git" in paths: /usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin');
    const dest = tidy(a.dest);
    if (!ctx.root && !writable(dest)) return fail(`fatal: could not create work tree dir '${dest}': Permission denied`);
    const version = String(a.version ?? 'HEAD');
    const old = h.fs[dest];
    const changed = !old?.git || old.git !== version;
    h.fs[dest] = {type: 'dir', mode: '0755', owner: ctx.root ? ctx.user : 'ansible', group: 'root', ...old, git: version, repo: a.repo};
    delete h.fs[dest].base;
    return {changed, before: old?.git ?? null, after: version};
  }, ['repo', 'name', 'dest', 'version', 'force', 'update', 'depth', 'accept_hostkey', 'key_file'], ['repo', 'dest']],
  get_url: [(h, a, ctx) => {
    const urls = ctx.world.urls || {};
    return writeFile(h, a, urls[a.url]?.content ?? `downloaded from ${a.url}\n`, ctx, String(a.url).split('/').pop());
  }, ['url', 'dest', 'checksum', 'force', 'timeout', 'headers', ...F], ['url', 'dest']],
  unarchive: [(h, a, ctx) => {
    const d = tidy(a.dest);
    if (h.fs[d]?.type !== 'dir') return fail(`dest '${d}' must be an existing dir`);
    if (a.creates && h.fs[a.creates]) return {changed: false};
    return record('src')(h, a, ctx);
  }, ['src', 'dest', 'remote_src', 'creates', 'extra_opts', ...F], ['src', 'dest']],
  uri: [uri, ['url', 'method', 'status_code', 'return_content', 'validate_certs', 'body', 'body_format', 'headers', 'timeout', 'user', 'password'], ['url']],
  wait_for: [(h, a, ctx) => {
    const key = `port:${a.port}`;
    const p = (ctx.world.ports || {})[a.port];
    return p === false ? fail(`Timeout when waiting for ${a.host || '127.0.0.1'}:${a.port}`, {elapsed: a.timeout ?? 300}) : {changed: false, port: a.port ?? null, elapsed: 0, state: a.state || 'started', key};
  }, ['port', 'host', 'timeout', 'delay', 'state', 'path', 'search_regex', 'connect_timeout', 'sleep', 'msg']],
  command: [command(false), ['cmd', '_raw', 'argv', 'chdir', 'creates', 'removes', 'stdin']],
  shell: [command(true), ['cmd', '_raw', 'chdir', 'creates', 'removes', 'executable', 'stdin']],
  raw: [command(true), ['_raw', 'executable']],
  script: [command(true), ['_raw', 'cmd', 'chdir', 'creates', 'removes', 'executable']],
  pip: [record('name', {root: false}), ['name', 'state', 'virtualenv', 'version', 'requirements', 'virtualenv_command', 'executable', 'extra_args']],
  apt_repository: [record('repo'), ['repo', 'state', 'filename', 'update_cache', 'mode']],
  apt_key: [record('url'), ['url', 'id', 'state', 'keyring', 'data']],
  ufw: [record('port'), ['port', 'rule', 'state', 'policy', 'proto', 'name', 'direction', 'from_ip', 'src']],
  firewalld: [record('service'), ['service', 'port', 'permanent', 'state', 'immediate', 'zone']],
  sysctl: [record('name'), ['name', 'value', 'state', 'reload', 'sysctl_file', 'sysctl_set']],
  timezone: [record('name'), ['name', 'hwclock']],
  hostname: [record('name'), ['name', 'use']],
  authorized_key: [record('key'), ['user', 'key', 'state', 'exclusive', 'path']],
  openssl_privatekey: [record('path'), ['path', 'size', 'type', 'state', 'mode', 'owner']],
  x509_certificate: [record('path'), ['path', 'privatekey_path', 'provider', 'csr_path', 'state', 'mode']],
  postgresql_db: [record('name', {root: false}), ['name', 'state', 'encoding', 'owner', 'lc_collate', 'lc_ctype', 'template', 'login_host', 'login_user', 'login_password']],
  postgresql_user: [record('name', {root: false}), ['name', 'password', 'db', 'state', 'priv', 'role_attr_flags', 'login_host', 'login_user', 'login_password']],
  docker_image: [record('name', {root: false}), ['name', 'tag', 'source', 'build', 'push', 'repository', 'state', 'force_source']],
  docker_container: [record('name', {root: false}), ['name', 'image', 'state', 'ports', 'published_ports', 'env', 'volumes', 'networks', 'restart_policy', 'command', 'recreate', 'pull']],
  docker_network: [record('name', {root: false}), ['name', 'state', 'driver']],
  docker_login: [record('registry_url', {root: false}), ['registry_url', 'username', 'password', 'state']],
  haproxy: [(h, a, ctx) => {
    const store = h.misc.haproxy = h.misc.haproxy || {};
    const was = store[a.host] || 'enabled';
    store[a.host] = a.state;
    ctx.note?.(a.host, a.state);
    return {changed: was !== a.state, host: a.host, state: a.state};
  }, ['host', 'state', 'backend', 'socket', 'wait', 'weight', 'drain', 'wait_interval', 'wait_retries'], ['host', 'state']],
};

MODULES.systemd_service = MODULES.systemd;
MODULES.dnf5 = MODULES.dnf;

/** What the server cards show: only what is not part of a bare machine. */
export function summary(h) {
  return {
    packages: Object.keys(h.packages).filter((p) => !['python3', 'ca-certificates', 'curl', 'openssh-server'].includes(p)).sort(),
    services: Object.entries(h.services).filter(([, s]) => !s.base || s.restarts).map(([name, s]) => ({name, ...s, stale: s.running && s.loaded !== undefined && s.loaded !== confHash(h, name)})),
    files: Object.entries(h.fs).filter(([, f]) => !f.base).map(([path, f]) => ({path, ...f})).sort((a, b) => (a.path < b.path ? -1 : 1)),
    users: Object.entries(h.users).filter(([, u]) => !u.base).map(([name, u]) => ({name, ...u})),
    crons: Object.entries(h.crons).map(([name, line]) => ({name, line})),
    misc: Object.entries(h.misc).flatMap(([m, o]) => Object.entries(o).map(([name, v]) => ({module: m, name, state: typeof v === 'string' ? v : v.state}))),
  };
}

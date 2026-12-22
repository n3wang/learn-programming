/**
 * Small Jinja2 subset for the Ansible lab: expressions, filters, tests, if/for/set.
 * A scope is any object with has(name) and get(name).
 */

export class Undefined {
  constructor(message) {
    this.message = message;
  }
}

export class TemplateError extends Error {}

const isObj = (v) => v !== null && typeof v === 'object' && !Array.isArray(v) && !(v instanceof Undefined);

function must(v) {
  if (v instanceof Undefined) throw new TemplateError(v.message);
  return v;
}

export function truthy(v) {
  must(v);
  if (Array.isArray(v)) return v.length > 0;
  if (isObj(v) && !v.isScope) return Object.keys(v).length > 0;
  return Boolean(v);
}

function repr(v) {
  if (typeof v === 'string') return v.includes("'") && !v.includes('"') ? `"${v}"` : `'${v.replace(/'/g, "\\'")}'`;
  return toText(v);
}

/** str() as Python would print it. */
export function toText(v) {
  must(v);
  if (v === null || v === undefined) return 'None';
  if (v === true) return 'True';
  if (v === false) return 'False';
  if (Array.isArray(v)) return `[${v.map(repr).join(', ')}]`;
  if (isObj(v)) return `{${Object.entries(v).map(([k, x]) => `${repr(k)}: ${repr(x)}`).join(', ')}}`;
  return String(v);
}

export function toJson(v, indent) {
  if (indent) return JSON.stringify(v, null, indent);
  if (Array.isArray(v)) return `[${v.map((x) => toJson(x)).join(', ')}]`;
  if (isObj(v)) return `{${Object.entries(v).map(([k, x]) => `${JSON.stringify(k)}: ${toJson(x)}`).join(', ')}}`;
  return JSON.stringify(v ?? null);
}

function toYaml(v, pad = '') {
  if (Array.isArray(v)) return v.map((x) => `${pad}- ${isObj(x) ? toYaml(x, `${pad}  `).trimStart() : toYaml(x)}`).join('\n');
  if (isObj(v)) {
    return Object.entries(v)
      .map(([k, x]) => (x !== null && typeof x === 'object' ? `${pad}${k}:\n${toYaml(x, `${pad}  `)}` : `${pad}${k}: ${toYaml(x)}`))
      .join('\n');
  }
  return v === null ? 'null' : String(v);
}

export function same(a, b) {
  if (a === b) return true;
  if (typeof a === 'boolean' && typeof b === 'number') return Number(a) === b;
  if (a && b && typeof a === 'object' && typeof b === 'object') return toJson(a) === toJson(b);
  return false;
}

const TOKEN = /\s*(?:(\d+\.\d+|\d+)|('(?:[^'\\]|\\.)*'|"(?:[^"\\]|\\.)*")|([A-Za-z_]\w*)|(\/\/|\*\*|==|!=|<=|>=|[-+*/%~<>()[\]{}.,:|=]))/y;

function tokenize(src) {
  const out = [];
  TOKEN.lastIndex = 0;
  while (TOKEN.lastIndex < src.length) {
    const at = TOKEN.lastIndex;
    if (/^\s*$/.test(src.slice(at))) break;
    const m = TOKEN.exec(src);
    if (!m) throw new TemplateError(`template error while templating string: unexpected char ${repr(src.slice(at).trim()[0])}. String: ${src}`);
    if (m[1] !== undefined) out.push({t: 'num', v: Number(m[1])});
    else if (m[2] !== undefined) {
      const body = m[2].slice(1, -1).replace(/\\(.)/g, (_, c) => ({n: '\n', t: '\t', "'": "'", '"': '"', '\\': '\\'}[c] ?? `\\${c}`));
      out.push({t: 'str', v: body});
    } else if (m[3] !== undefined) out.push({t: 'name', v: m[3]});
    else out.push({t: 'op', v: m[4]});
  }
  return out;
}

const CONST = {true: true, True: true, false: false, False: false, none: null, None: null};
const RESERVED = new Set(['and', 'or', 'not', 'in', 'is', 'if', 'else']);

/** Recursive-descent evaluator: parses and evaluates to a thunk, so and/or/if stay lazy. */
class Parser {
  constructor(src) {
    this.src = src;
    this.k = tokenize(src);
    this.i = 0;
  }

  peek(v, type) {
    const x = this.k[this.i];
    return Boolean(x) && x.v === v && (type ? x.t === type : x.t !== 'str');
  }

  take(v) {
    if (this.peek(v)) {
      this.i += 1;
      return true;
    }
    return false;
  }

  need(v) {
    if (!this.take(v)) {
      const got = this.k[this.i];
      throw new TemplateError(`template error while templating string: expected token '${v}', got ${got ? `'${got.v}'` : "'end of print statement'"}. String: ${this.src}`);
    }
  }

  all() {
    const e = this.ternary();
    if (this.i < this.k.length) {
      throw new TemplateError(`template error while templating string: expected token 'end of statement block', got '${this.k[this.i].v}'. String: ${this.src}`);
    }
    return e;
  }

  ternary() {
    const a = this.or();
    if (!this.take('if')) return a;
    const c = this.or();
    const b = this.take('else') ? this.ternary() : () => '';
    return (s) => (truthy(c(s)) ? a(s) : b(s));
  }

  or() {
    let a = this.and();
    while (this.take('or')) {
      const l = a;
      const r = this.and();
      a = (s) => {
        const v = l(s);
        return truthy(v) ? v : r(s);
      };
    }
    return a;
  }

  and() {
    let a = this.not();
    while (this.take('and')) {
      const l = a;
      const r = this.not();
      a = (s) => {
        const v = l(s);
        return truthy(v) ? r(s) : v;
      };
    }
    return a;
  }

  not() {
    if (this.take('not')) {
      const e = this.not();
      return (s) => !truthy(e(s));
    }
    return this.compare();
  }

  compare() {
    let a = this.add();
    for (;;) {
      const l = a;
      const op = this.k[this.i];
      if (op && op.t === 'op' && ['==', '!=', '<', '>', '<=', '>='].includes(op.v)) {
        this.i += 1;
        const r = this.add();
        a = (s) => {
          const x = must(l(s));
          const y = must(r(s));
          if (op.v === '==') return same(x, y);
          if (op.v === '!=') return !same(x, y);
          if (typeof x !== typeof y) {
            const n = (v) => (typeof v === 'string' ? 'str' : typeof v === 'number' ? 'int' : typeof v);
            throw new TemplateError(`'${op.v}' not supported between instances of '${n(x)}' and '${n(y)}'`);
          }
          return op.v === '<' ? x < y : op.v === '>' ? x > y : op.v === '<=' ? x <= y : x >= y;
        };
      } else if (this.peek('in') || (this.peek('not') && this.k[this.i + 1]?.v === 'in')) {
        const neg = this.take('not');
        this.need('in');
        const r = this.add();
        a = (s) => {
          const x = must(l(s));
          const y = must(r(s));
          const hit = typeof y === 'string' ? y.includes(String(x)) : Array.isArray(y) ? y.some((v) => same(v, x)) : y.isScope ? y.has(x) : Object.prototype.hasOwnProperty.call(y ?? {}, x);
          return neg ? !hit : hit;
        };
      } else if (this.take('is')) {
        const neg = this.take('not');
        const name = this.word();
        let args = [];
        if (this.take('(')) args = this.args(')').pos;
        else if (this.k[this.i] && ['str', 'num'].includes(this.k[this.i].t)) args = [this.primary()];
        a = (s) => {
          const hit = runTest(name, l(s), args.map((f) => f(s)));
          return neg ? !hit : hit;
        };
      } else return a;
    }
  }

  add() {
    let a = this.mul();
    for (;;) {
      const l = a;
      if (this.take('+')) {
        const r = this.mul();
        a = (s) => {
          const x = must(l(s));
          const y = must(r(s));
          if (Array.isArray(x) && Array.isArray(y)) return [...x, ...y];
          if ((typeof x === 'string') !== (typeof y === 'string')) throw new TemplateError('can only concatenate str (not "int") to str');
          return x + y;
        };
      } else if (this.take('-')) {
        const r = this.mul();
        a = (s) => must(l(s)) - must(r(s));
      } else if (this.take('~')) {
        const r = this.mul();
        a = (s) => toText(l(s)) + toText(r(s));
      } else return a;
    }
  }

  mul() {
    let a = this.unary();
    for (;;) {
      const l = a;
      const op = ['*', '/', '//', '%', '**'].find((o) => this.peek(o));
      if (!op) return a;
      this.i += 1;
      const r = this.unary();
      a = (s) => {
        const x = must(l(s));
        const y = must(r(s));
        if (op === '*') return typeof x === 'string' ? x.repeat(y) : x * y;
        if (op === '/') return x / y;
        if (op === '//') return Math.floor(x / y);
        if (op === '%') return ((x % y) + y) % y;
        return x ** y;
      };
    }
  }

  unary() {
    if (this.take('-')) {
      const e = this.unary();
      return (s) => -must(e(s));
    }
    return this.postfix(this.primary());
  }

  postfix(start) {
    let a = start;
    for (;;) {
      const l = a;
      if (this.take('.')) {
        const x = this.k[this.i];
        this.i += 1;
        if (!x) this.need('name');
        const key = x.v;
        if (this.take('(')) {
          const {pos} = this.args(')');
          a = (s) => callMethod(must(l(s)), key, pos.map((f) => must(f(s))));
        } else a = (s) => attr(l(s), key);
      } else if (this.take('[')) {
        const from = this.peek(':') ? null : this.ternary();
        if (this.take(':')) {
          const to = this.peek(']') ? null : this.ternary();
          this.need(']');
          a = (s) => must(l(s)).slice(from ? from(s) : 0, to ? to(s) : undefined);
        } else {
          this.need(']');
          a = (s) => attr(l(s), must(from(s)));
        }
      } else if (this.take('|')) {
        let name = this.word();
        while (this.take('.')) name = this.word();
        const args = this.take('(') ? this.args(')') : {pos: [], kw: {}};
        a = (s) => {
          const kw = {};
          Object.entries(args.kw).forEach(([k, f]) => {
            kw[k] = f(s);
          });
          return runFilter(name, l(s), args.pos.map((f) => f(s)), kw);
        };
      } else return a;
    }
  }

  word() {
    const x = this.k[this.i];
    if (!x || x.t !== 'name') this.need('name');
    this.i += 1;
    return x.v;
  }

  args(end) {
    const pos = [];
    const kw = {};
    while (!this.peek(end)) {
      if (this.k[this.i]?.t === 'name' && this.k[this.i + 1]?.v === '=' && this.k[this.i + 1].t === 'op') {
        const k = this.word();
        this.i += 1;
        kw[k] = this.ternary();
      } else pos.push(this.ternary());
      if (!this.take(',')) break;
    }
    this.need(end);
    return {pos, kw};
  }

  primary() {
    const x = this.k[this.i];
    if (!x) this.need('expression');
    this.i += 1;
    if (x.t === 'num' || x.t === 'str') return () => x.v;
    if (x.t === 'name') {
      if (RESERVED.has(x.v)) throw new TemplateError(`template error while templating string: unexpected '${x.v}'. String: ${this.src}`);
      if (Object.prototype.hasOwnProperty.call(CONST, x.v)) return () => CONST[x.v];
      if (this.take('(')) {
        const {pos, kw} = this.args(')');
        return (s) => {
          const f = s.call;
          const named = {};
          Object.entries(kw).forEach(([k, g]) => {
            named[k] = must(g(s));
          });
          const vals = pos.map((g) => must(g(s)));
          if (x.v === 'range') {
            const [p, q] = vals.length > 1 ? vals : [0, vals[0]];
            return Array.from({length: Math.max(0, q - p)}, (_, i) => p + i);
          }
          if (x.v === 'dict') return named;
          if (f) return f.call(s, x.v, vals, named);
          throw new TemplateError(`'${x.v}' is undefined`);
        };
      }
      return (s) => (s.has(x.v) ? s.get(x.v) : new Undefined(`'${x.v}' is undefined`));
    }
    if (x.v === '(') {
      const e = this.ternary();
      this.need(')');
      return e;
    }
    if (x.v === '[') {
      const {pos} = this.args(']');
      return (s) => pos.map((f) => must(f(s)));
    }
    if (x.v === '{') {
      const pairs = [];
      while (!this.peek('}')) {
        const k = this.ternary();
        this.need(':');
        pairs.push([k, this.ternary()]);
        if (!this.take(',')) break;
      }
      this.need('}');
      return (s) => Object.fromEntries(pairs.map(([k, v]) => [must(k(s)), must(v(s))]));
    }
    throw new TemplateError(`template error while templating string: unexpected '${x.v}'. String: ${this.src}`);
  }
}

function attr(obj, key) {
  must(obj);
  if (obj === null || obj === undefined) return new Undefined(`'None' has no attribute '${key}'`);
  if (obj.isScope) return obj.has(key) ? obj.get(key) : new Undefined(`'${obj.label || 'dict object'}' has no attribute '${key}'`);
  if (typeof obj === 'object' && !Array.isArray(obj)) {
    return Object.prototype.hasOwnProperty.call(obj, key) ? obj[key] : new Undefined(`'dict object' has no attribute '${key}'`);
  }
  if ((Array.isArray(obj) || typeof obj === 'string') && /^-?\d+$/.test(String(key))) {
    const n = Number(key);
    const v = obj[n < 0 ? obj.length + n : n];
    return v === undefined ? new Undefined(`list object has no element ${key}`) : v;
  }
  const kind = Array.isArray(obj) ? 'list object' : typeof obj === 'string' ? 'str object' : 'int object';
  return new Undefined(`'${kind}' has no attribute '${key}'`);
}

function callMethod(obj, name, args) {
  if (typeof obj === 'string') {
    if (name === 'split') return args.length ? obj.split(args[0]) : obj.trim().split(/\s+/);
    if (name === 'startswith') return obj.startsWith(args[0]);
    if (name === 'endswith') return obj.endsWith(args[0]);
    if (name === 'upper') return obj.toUpperCase();
    if (name === 'lower') return obj.toLowerCase();
    if (name === 'strip') return obj.trim();
    if (name === 'replace') return obj.split(args[0]).join(args[1]);
    if (name === 'find') return obj.indexOf(args[0]);
    if (name === 'join') return args[0].map(toText).join(obj);
  }
  if (isObj(obj)) {
    if (name === 'items') return Object.entries(obj);
    if (name === 'keys') return Object.keys(obj);
    if (name === 'values') return Object.values(obj);
    if (name === 'get') return Object.prototype.hasOwnProperty.call(obj, args[0]) ? obj[args[0]] : args[1] ?? null;
  }
  throw new TemplateError(`'${typeof obj === 'string' ? 'str' : 'dict'} object' has no attribute '${name}'`);
}

const pyRegex = (p) => new RegExp(String(p).replace(/\(\?i\)/, '').replace(/\(\?P</g, '(?<'), String(p).includes('(?i)') ? 'i' : '');

function runTest(name, v, args) {
  switch (name) {
    case 'defined': return !(v instanceof Undefined);
    case 'undefined': return v instanceof Undefined;
    default:
  }
  must(v);
  switch (name) {
    case 'none': return v === null;
    case 'string': return typeof v === 'string';
    case 'number': return typeof v === 'number';
    case 'mapping': return isObj(v);
    case 'iterable': case 'sequence': return Array.isArray(v) || typeof v === 'string';
    case 'even': return v % 2 === 0;
    case 'odd': return v % 2 !== 0;
    case 'divisibleby': return v % args[0] === 0;
    case 'succeeded': case 'success': case 'successful': return !v.failed;
    case 'failed': return Boolean(v.failed);
    case 'changed': return Boolean(v.changed);
    case 'skipped': return Boolean(v.skipped);
    case 'finished': return Boolean(v.finished);
    case 'match': return new RegExp(`^(?:${pyRegex(args[0]).source})`).test(String(v));
    case 'search': case 'regex': return pyRegex(args[0]).test(String(v));
    case 'in': return args[0].some((x) => same(x, v));
    case 'equalto': case 'eq': return same(v, args[0]);
    case 'truthy': return truthy(v);
    case 'version': return compareVersions(v, args[0], args[1] || '==');
    default: throw new TemplateError(`template error while templating string: No test named '${name}'.`);
  }
}

function compareVersions(a, b, op) {
  const x = String(a).split('.').map(Number);
  const y = String(b).split('.').map(Number);
  let c = 0;
  for (let i = 0; i < Math.max(x.length, y.length) && !c; i += 1) c = Math.sign((x[i] || 0) - (y[i] || 0));
  return {'==': c === 0, '>=': c >= 0, '<=': c <= 0, '>': c > 0, '<': c < 0, '!=': c !== 0}[op];
}

export function hash(text) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i += 1) h = Math.imul(h ^ text.charCodeAt(i), 16777619);
  return (h >>> 0).toString(16).padStart(8, '0');
}

const cmp = (a, b) => (a < b ? -1 : a > b ? 1 : 0);
const path = (obj, p) => String(p).split('.').reduce((o, k) => attr(o, k), obj);

function runFilter(name, input, args, kw) {
  if (name === 'default' || name === 'd') {
    const alt = args.length ? args[0] : '';
    if (input instanceof Undefined) return alt;
    return (args[1] || kw.boolean) && !truthy(input) ? alt : input;
  }
  if (name === 'mandatory') {
    if (input instanceof Undefined) throw new TemplateError(args[0] || `Mandatory variable ${input.message.replace(' is undefined', '')} not defined.`);
    return input;
  }
  const v = must(input);
  const a = args.map(must);
  const list = () => (Array.isArray(v) ? v : typeof v === 'string' ? [...v] : Object.keys(v ?? {}));
  switch (name) {
    case 'upper': return toText(v).toUpperCase();
    case 'lower': return toText(v).toLowerCase();
    case 'capitalize': return toText(v).charAt(0).toUpperCase() + toText(v).slice(1).toLowerCase();
    case 'title': return toText(v).replace(/\b\w/g, (c) => c.toUpperCase());
    case 'trim': return toText(v).trim();
    case 'replace': return toText(v).split(a[0]).join(a[1]);
    case 'split': return a.length ? toText(v).split(a[0]) : toText(v).trim().split(/\s+/);
    case 'join': return list().map((x) => toText(kw.attribute ? path(x, kw.attribute) : x)).join(a[0] ?? '');
    case 'length': case 'count': return Array.isArray(v) || typeof v === 'string' ? v.length : Object.keys(v ?? {}).length;
    case 'int': return Number.isNaN(parseInt(v, 10)) ? (v === true ? 1 : a[0] ?? 0) : parseInt(v, 10);
    case 'float': return Number.isNaN(parseFloat(v)) ? 0 : parseFloat(v);
    case 'string': return toText(v);
    case 'bool': return typeof v === 'string' ? ['yes', 'on', '1', 'true'].includes(v.toLowerCase()) : v === 1 || v === true;
    case 'list': return list();
    case 'sort': {
      const by = (x) => (kw.attribute ? path(x, kw.attribute) : x);
      const out = [...list()].sort((x, y) => cmp(by(x), by(y)));
      return kw.reverse ? out.reverse() : out;
    }
    case 'reverse': return typeof v === 'string' ? [...v].reverse().join('') : [...list()].reverse();
    case 'unique': return list().filter((x, i, l) => l.findIndex((y) => same(x, y)) === i);
    case 'union': return [...list(), ...a[0]].filter((x, i, l) => l.findIndex((y) => same(x, y)) === i);
    case 'difference': return list().filter((x) => !a[0].some((y) => same(x, y)));
    case 'intersect': return list().filter((x) => a[0].some((y) => same(x, y)));
    case 'flatten': return list().flat(a[0] ?? Infinity);
    case 'zip': return list().map((x, i) => [x, a[0][i]]).slice(0, a[0].length);
    case 'first': return list().length ? list()[0] : new Undefined('No first item, sequence was empty.');
    case 'last': return list().length ? list()[list().length - 1] : new Undefined('No last item, sequence was empty.');
    case 'min': return list().reduce((x, y) => (cmp(x, y) <= 0 ? x : y));
    case 'max': return list().reduce((x, y) => (cmp(x, y) >= 0 ? x : y));
    case 'sum': return list().reduce((x, y) => x + (kw.attribute ? path(y, kw.attribute) : y), kw.start ?? 0);
    case 'round': return Number(Number(v).toFixed(a[0] ?? 0));
    case 'abs': return Math.abs(v);
    case 'map': return list().map((x) => {
      if (kw.attribute) {
        const got = path(x, kw.attribute);
        return got instanceof Undefined && 'default' in kw ? kw.default : must(got);
      }
      if (a[0] === 'extract') return must(attr(a[1], x));
      return runFilter(a[0], x, a.slice(1), {});
    });
    case 'select': return list().filter((x) => (a.length ? runTest(a[0], x, a.slice(1)) : truthy(x)));
    case 'reject': return list().filter((x) => !(a.length ? runTest(a[0], x, a.slice(1)) : truthy(x)));
    case 'selectattr': case 'rejectattr': return list().filter((x) => {
      const got = path(x, a[0]);
      const hit = a[1] ? (a[1] === '==' ? same(must(got), a[2]) : runTest(a[1], got, a.slice(2))) : !(got instanceof Undefined) && truthy(got);
      return name === 'selectattr' ? hit : !hit;
    });
    case 'dict2items': return Object.entries(v).map(([key, value]) => ({key, value}));
    case 'items2dict': return Object.fromEntries(v.map((x) => [x.key, x.value]));
    case 'combine': return a.reduce((o, x) => ({...o, ...x}), v);
    case 'ternary': return truthy(v) ? a[0] : a[1];
    case 'to_json': return toJson(v);
    case 'to_nice_json': return toJson(v, 4);
    case 'to_yaml': case 'to_nice_yaml': return `${toYaml(v)}\n`;
    case 'from_json': return JSON.parse(v);
    case 'b64encode': return btoa(v);
    case 'b64decode': return atob(v);
    case 'basename': return toText(v).split('/').pop();
    case 'dirname': return toText(v).split('/').slice(0, -1).join('/') || '/';
    case 'quote': return /^[\w./:@-]+$/.test(v) ? v : `'${v}'`;
    case 'regex_replace': return toText(v).replace(new RegExp(pyRegex(a[0]).source, `g${pyRegex(a[0]).flags}`), String(a[1] ?? '').replace(/\\(\d)/g, '$$$1'));
    case 'regex_search': return toText(v).match(pyRegex(a[0]))?.[0] ?? null;
    case 'indent': return toText(v).replace(/\n(?=.)/g, `\n${' '.repeat(a[0] ?? 4)}`);
    case 'comment': return toText(v).split('\n').map((l) => `# ${l}`).join('\n');
    case 'hash': case 'password_hash': return `$${a[0] || 'sha512'}$${hash(toText(v) + toText(a[1] ?? ''))}`;
    default: throw new TemplateError(`template error while templating string: No filter named '${name}'.`);
  }
}

const cache = new Map();

export function evaluate(src, scope) {
  let f = cache.get(src);
  if (!f) {
    f = new Parser(src).all();
    cache.set(src, f);
  }
  return f(scope);
}

export function childScope(parent, vars) {
  return {
    isScope: true,
    call: parent.call,
    has: (n) => n in vars || parent.has(n),
    get: (n) => (n in vars ? vars[n] : parent.get(n)),
  };
}

function lex(src) {
  const parts = [];
  const re = /\{\{([\s\S]*?)\}\}|\{%([-+]?)([\s\S]*?)(-?)%\}(\n?)|\{#[\s\S]*?#\}(\n?)/g;
  let at = 0;
  let trim = false;
  const text = (s) => {
    const body = trim ? s.trimStart() : s;
    trim = false;
    if (body) parts.push({k: 'text', v: body});
  };
  for (let m = re.exec(src); m; m = re.exec(src)) {
    let before = src.slice(at, m.index);
    if (m[2] === '-') before = before.trimEnd();
    text(before);
    if (m[1] !== undefined) parts.push({k: 'expr', v: m[1].replace(/^-|-$/g, '').trim()});
    else if (m[3] !== undefined) {
      parts.push({k: 'tag', v: m[3].trim()});
      trim = m[4] === '-';
    }
    at = re.lastIndex;
  }
  text(src.slice(at));
  return parts;
}

function block(parts, i, stops) {
  const nodes = [];
  let at = i;
  while (at < parts.length) {
    const p = parts[at];
    if (p.k !== 'tag') {
      nodes.push(p);
      at += 1;
      continue;
    }
    const word = p.v.split(/\s+/)[0];
    if (stops.includes(word)) return {nodes, at, tag: p.v, word};
    const rest = p.v.slice(word.length).trim();
    if (word === 'if') {
      const arms = [];
      let cond = rest;
      for (;;) {
        const b = block(parts, at + 1, ['elif', 'else', 'endif']);
        arms.push({cond, nodes: b.nodes});
        at = b.at;
        if (b.word === 'endif') break;
        cond = b.word === 'else' ? null : b.tag.slice(4).trim();
      }
      nodes.push({k: 'if', arms});
    } else if (word === 'for') {
      const m = rest.match(/^([\w\s,]+?)\s+in\s+([\s\S]+)$/);
      if (!m) throw new TemplateError(`template error while templating string: bad for loop '${rest}'`);
      const b = block(parts, at + 1, ['endfor']);
      at = b.at;
      nodes.push({k: 'for', names: m[1].split(',').map((s) => s.trim()), list: m[2], nodes: b.nodes});
    } else if (word === 'set') {
      const m = rest.match(/^(\w+)\s*=\s*([\s\S]+)$/);
      nodes.push({k: 'set', name: m[1], v: m[2]});
    } else throw new TemplateError(`template error while templating string: Encountered unknown tag '${word}'.`);
    at += 1;
  }
  if (stops.length) {
    const end = stops[stops.length - 1];
    throw new TemplateError(`template error while templating string: Unexpected end of template. Jinja was looking for the following tags: '${end}'.`);
  }
  return {nodes, at};
}

function print(nodes, scope) {
  let out = '';
  let s = scope;
  nodes.forEach((n) => {
    if (n.k === 'text') out += n.v;
    else if (n.k === 'expr') out += toText(evaluate(n.v, s));
    else if (n.k === 'set') s = childScope(s, {[n.name]: must(evaluate(n.v, s))});
    else if (n.k === 'if') {
      const arm = n.arms.find((x) => x.cond === null || truthy(evaluate(x.cond, s)));
      if (arm) out += print(arm.nodes, s);
    } else if (n.k === 'for') {
      const got = must(evaluate(n.list, s));
      const items = Array.isArray(got) ? got : Object.keys(got);
      items.forEach((x, i) => {
        const vars = {loop: {index: i + 1, index0: i, first: i === 0, last: i === items.length - 1, length: items.length}};
        if (n.names.length === 1) [vars[n.names[0]]] = [x];
        else n.names.forEach((name, j) => { vars[name] = x[j]; });
        out += print(n.nodes, childScope(s, vars));
      });
    }
  });
  return out;
}

/** Template file: always a string. */
export function renderText(src, scope) {
  return print(block(lex(src), 0, []).nodes, scope);
}

/** YAML value: a lone {{ expression }} keeps its type. */
export function renderValue(v, scope) {
  if (typeof v === 'string') {
    if (!v.includes('{{') && !v.includes('{%')) return v;
    const parts = lex(v);
    if (parts.length === 1 && parts[0].k === 'expr') return must(evaluate(parts[0].v, scope));
    return print(block(parts, 0, []).nodes, scope);
  }
  if (Array.isArray(v)) return v.map((x) => renderValue(x, scope));
  if (isObj(v) && !v.isScope) return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, renderValue(x, scope)]));
  return v;
}

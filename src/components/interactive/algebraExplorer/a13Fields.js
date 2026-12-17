/** Chapters 13 and 14: field extensions, roots of unity, Galois theory. */
import * as C from '../complexExplorer/cx';
import {L, A, D, T, F, P, PO, S, CIR, graph} from '../complexExplorer/draw';
import {memo, mod, gcd, divisors, isPrime, sup} from '../groupExplorer/groups';
import {tone, plain, yes, cell, link, circle, TONES} from '../groupExplorer/shapes';
import {blank, opts, num, sumText} from '../linearExplorer/lin';
import {rootsOf, cpx} from '../linearExplorer/l5Eigen';

const {add, sub, mul, scale, range, pol, abs, TAU, O} = C;
const PRIMES = range(400).filter(isPrime);

/** Finite fields as remainders modulo an irreducible polynomial (lowest power first, leading 1 left out). */
const FIELDS = [
  {name: '𝔽₄', p: 2, m: [1, 1], rule: 'α² = α + 1'},
  {name: '𝔽₈', p: 2, m: [1, 1, 0], rule: 'α³ = α + 1'},
  {name: '𝔽₉', p: 3, m: [1, 0], rule: 'α² = −1'},
];
const fieldOf = memo((i) => {
  const {p, m} = FIELDS[i];
  const n = m.length;
  const q = p ** n;
  const vec = (x) => range(n).map((k) => Math.floor(x / p ** k) % p);
  const num1 = (v) => v.reduce((s, a, k) => s + a * p ** k, 0);
  const times = (x, y) => {
    const c = range(2 * n - 1).map(() => 0);
    vec(x).forEach((a, s) => vec(y).forEach((b, t) => { c[s + t] = (c[s + t] + a * b) % p; }));
    for (let k = 2 * n - 2; k >= n; k--) m.forEach((a, s) => { c[k - n + s] = mod(c[k - n + s] - c[k] * a, p); });
    return num1(c.slice(0, n));
  };
  const plus = (x, y) => num1(vec(x).map((a, k) => (a + vec(y)[k]) % p));
  const names = range(q).map((x) => sumText(vec(x).map((a, k) => [a, k ? `α${k > 1 ? sup(k) : ''}` : '']).reverse()).replace(/ /g, ''));
  return {p, n, q, names, times, plus};
});

const TOWERS = [
  {name: '√2 and √3', rows: ['1', '√2'], cols: ['1', '√3'], a: '√2: degree 2', b: '√3 over ℚ(√2): degree 2', cells: [['1', '√3'], ['√2', '√6']], d: 4, K: 'ℚ(√2, √3)'},
  {name: '∛2 and ω', rows: ['1', '∛2', '∛4'], cols: ['1', 'ω'], a: '∛2: degree 3', b: 'ω over ℚ(∛2): degree 2', cells: [['1', 'ω'], ['∛2', 'ω∛2'], ['∛4', 'ω∛4']], d: 6, K: 'ℚ(∛2, ω)'},
  {name: '⁴√2 and i', rows: ['1', 'r', 'r²', 'r³'], cols: ['1', 'i'], a: 'r = ⁴√2: degree 4', b: 'i over ℚ(r): degree 2', cells: [['1', 'i'], ['r', 'ir'], ['r²', 'ir²'], ['r³', 'ir³']], d: 8, K: 'ℚ(⁴√2, i)'},
];

/** Fixed fields and subgroups, drawn side by side. Nodes: [x, y, field, group, normal]. */
const GALOIS = [
  {name: 'ℚ(√2, √3)', n: [[0, 0, 'ℚ', 'G (4)', 1], [-1.6, 1, 'ℚ(√2)', '⟨τ⟩ (2)', 1], [0, 1, 'ℚ(√6)', '⟨στ⟩ (2)', 1], [1.6, 1, 'ℚ(√3)', '⟨σ⟩ (2)', 1], [0, 2, 'ℚ(√2, √3)', '1', 1]], e: [[0, 1], [0, 2], [0, 3], [1, 4], [2, 4], [3, 4]], say: 'The group is Z₂ × Z₂. σ changes the sign of √2, and τ changes the sign of √3.'},
  {name: 'zeros of x³ − 2', n: [[0, 0, 'ℚ', 'S₃ (6)', 1], [-2, 1, 'ℚ(ω)', 'A₃ (3)', 1], [-0.65, 2, 'ℚ(∛2)', '⟨(2 3)⟩ (2)', 0], [0.75, 2, 'ℚ(ω∛2)', '⟨(1 3)⟩ (2)', 0], [2.15, 2, 'ℚ(ω²∛2)', '⟨(1 2)⟩ (2)', 0], [0, 3, 'ℚ(∛2, ω)', '1', 1]], e: [[0, 1], [0, 2], [0, 3], [0, 4], [1, 5], [2, 5], [3, 5], [4, 5]], say: 'The group is S₃. The field ℚ(∛2) contains only one zero of x³ − 2, so it is not Galois over ℚ. Its group is not normal.'},
  {name: '8th roots of 1', n: [[0, 0, 'ℚ', 'G (4)', 1], [-1.6, 1, 'ℚ(i)', '{1, 5}', 1], [0, 1, 'ℚ(√2)', '{1, 7}', 1], [1.6, 1, 'ℚ(√−2)', '{1, 3}', 1], [0, 2, 'ℚ(ζ₈)', '1', 1]], e: [[0, 1], [0, 2], [0, 3], [1, 4], [2, 4], [3, 4]], say: 'The group is (ℤ/8)ˣ = {1, 3, 5, 7}. The element k sends ζ to ζᵏ.'},
];

/** Polynomials with their Galois group and the shares of the cycle types. */
const CHEB = [
  {name: 'x³ − 2', c: [-2, 0, 0, 1], G: 'S₃', want: {'1+1+1': 1 / 6, '2+1': 1 / 2, 3: 1 / 3}},
  {name: 'x³ − 3x + 1', c: [1, -3, 0, 1], G: 'A₃', want: {'1+1+1': 1 / 3, 3: 2 / 3}},
  {name: 'x⁴ + 1', c: [1, 0, 0, 0, 1], G: 'Z₂ × Z₂', want: {'1+1+1+1': 1 / 4, '2+2': 3 / 4}},
  {name: 'x⁴ − 2', c: [-2, 0, 0, 0, 1], G: 'D₄', want: {'1+1+1+1': 1 / 8, '2+1+1': 1 / 4, '2+2': 3 / 8, 4: 1 / 4}},
  {name: 'x⁵ − x − 1', c: [-1, -1, 0, 0, 0, 1], G: 'S₅', want: {'1+1+1+1+1': 1 / 120, '2+1+1+1': 1 / 12, '2+2+1': 1 / 8, '3+1+1': 1 / 6, '3+2': 1 / 6, '4+1': 1 / 4, 5: 1 / 5}},
];
/* polynomials over 𝔽ₚ, lowest power first */
const tidy = (a) => { const x = [...a]; while (x.length && !x[x.length - 1]) x.pop(); return x; };
const inverse = (a, p) => { let [r, e, b] = [1, p - 2, a]; while (e) { if (e & 1) r = (r * b) % p; b = (b * b) % p; e >>= 1; } return r; };
const rem = (a, b, p) => { const x = tidy(a); const k = inverse(b[b.length - 1], p); while (x.length >= b.length) { const c = (x[x.length - 1] * k) % p; const s = x.length - b.length; b.forEach((y, i) => { x[s + i] = mod(x[s + i] - c * y, p); }); while (x.length && !x[x.length - 1]) x.pop(); } return x; };
const pgcd = (a, b, p) => { let [x, y] = [tidy(a), tidy(b)]; while (y.length) [x, y] = [y, rem(x, y, p)]; return x; };
const pmulmod = (a, b, f, p) => { const c = range(Math.max(a.length + b.length - 1, 0)).map(() => 0); a.forEach((x, i) => b.forEach((y, j) => { c[i + j] = (c[i + j] + x * y) % p; })); return rem(c, f, p); };
const quot = (a, b, p) => { const x = [...a]; const q = []; const k = inverse(b[b.length - 1], p); for (let s = a.length - b.length; s >= 0; s--) { const c = (x[s + b.length - 1] * k) % p; q[s] = c; b.forEach((y, i) => { x[s + i] = mod(x[s + i] - c * y, p); }); } return tidy(q); };
/** Degrees of the irreducible factors modulo p, or null when a factor is repeated. */
const typeMod = (c, p) => {
  let f = tidy(c.map((x) => mod(x, p)));
  const d = tidy(f.slice(1).map((x, i) => (x * (i + 1)) % p));
  if (!d.length || pgcd(f, d, p).length > 1) return null;
  const out = [];
  let h = [0, 1];
  for (let k = 1; f.length > 1; k++) {
    if (2 * k > f.length - 1) { out.push(f.length - 1); break; }
    let [r, e, b] = [[1], p, rem(h, f, p)];
    while (e) { if (e & 1) r = pmulmod(r, b, f, p); b = pmulmod(b, b, f, p); e >>= 1; }
    h = r;
    const t = [...h, 0, 0].slice(0, Math.max(h.length, 2));
    t[1] = mod(t[1] - 1, p);
    const g = pgcd(f, t, p);
    if (g.length > 1) { range((g.length - 1) / k).forEach(() => out.push(k)); f = quot(f, g, p); h = rem(h, f.length > 1 ? f : [1], p); }
  }
  return out.sort((a, b) => b - a).join('+');
};
const typesOf = memo((i) => PRIMES.map((p) => [p, typeMod(CHEB[i].c, p)]));
const pw = (b, e, n) => range(e).reduce((s) => (s * b) % n, 1 % n);
const GEN17 = 3;

export const A13 = {
  fieldTable: {
    title: 'A field with 4, 8 or 9 elements',
    subtitle: 'Calculate with polynomials in α and replace the highest power by its rule',
    formula: '$\\mathbb F_p[x]/(m(x))$',
    params: [{key: 'k', label: 'field', default: 2, options: FIELDS.map((f, value) => ({value, label: f.name}))}, {key: 'op', label: 'table', default: 0, options: opts('multiplication', 'addition')}, S('i', 'row', 0, 8, 1, 4, '', {color: 'a'}), S('j', 'column', 0, 8, 1, 5, '', {color: 'b'})],
    compute({k, op, i, j}) {
      const K = fieldOf(k);
      const [a, b] = [i % K.q, j % K.q];
      const f = op ? K.plus : K.times;
      const s = K.q > 8 ? 10.5 : K.q > 4 ? 11 : 17;
      const n = K.q;
      const c = f(a, b);
      return {
        panels: [blank(`${op ? 'Sums' : 'Products'} in ${FIELDS[k].name}`, [-1, n], [0, n + 1], [range(n).map((x) => [cell(-1, n - 1 - x, 1, 1, 'ink', x === a ? 0.3 : 0.04), cell(x, n, 1, 1, 'ink', x === b ? 0.3 : 0.04), T([-0.5, n - 0.5 - x], plain(K.names[x]), {size: s}), T([x + 0.5, n + 0.5], plain(K.names[x]), {size: s})]), range(n).map((x) => range(n).map((y) => { const z = f(x, y); return [cell(y, n - 1 - x, 1, 1, z === 0 ? 'ink' : tone(z - 1), x === a && y === b ? 0.75 : z === 0 ? 0.02 : 0.28), T([y + 0.5, n - 0.5 - x], plain(K.names[z]), {size: s})]; }))])],
        stats: [['rule', FIELDS[k].rule], ['this entry', `(${K.names[a]}) ${op ? '+' : '·'} (${K.names[b]}) = ${K.names[c]}`], ['elements', `${K.p}${sup(K.n)} = ${n}`]],
        note: op ? `Adding any element to itself ${K.p} times gives 0: the characteristic is ${K.p}.` : 'In each row except the row of 0, every element appears exactly once. So 1 appears too, and every element except 0 has an inverse. This is a field.',
      };
    },
  },
  tower: {
    title: 'Degrees are multiplied',
    subtitle: 'A basis of the large field: all products of the two small bases',
    formula: '$[K:\\mathbb Q]=[K:E]\\,[E:\\mathbb Q]$',
    params: [{key: 'k', label: 'add', default: 1, options: TOWERS.map((t, value) => ({value, label: t.name}))}],
    compute({k}) {
      const X = TOWERS[k];
      const [m, n] = [X.rows.length, X.cols.length];
      return {
        panels: [blank('A basis over ℚ', [-1.4, n + 0.3], [-m - 0.2, 1.1], [X.rows.map((r, i) => T([-0.6, -i - 0.5], plain(r), {c: 'a', size: 18})), X.cols.map((r, j) => T([j + 0.5, 0.5], plain(r), {c: 'b', size: 18})), X.cells.map((r, i) => r.map((x, j) => [cell(j + 0.04, -i - 0.96, 0.92, 0.92, 'd', 0.2), T([j + 0.5, -i - 0.5], plain(x), {size: 18})]))]), blank('The tower', [-2.4, 2.4], [-0.6, 4.6], [[0, 2].map((y) => L([[0, y + 0.4], [0, y + 1.6]], {w: 2, c: y ? 'b' : 'a'})), T([0.3, 1], plain(String(m)), {c: 'a', anchor: 'start', size: 17}), T([0.3, 3], plain(String(n)), {c: 'b', anchor: 'start', size: 17}), T([0, 0], 'ℚ', {size: 18}), T([0, 2], plain(X.K.split(',')[0] + ')'), {size: 18}), T([0, 4], plain(X.K), {size: 18})])],
        stats: [['first step', X.a], ['second step', X.b], ['degree', `${m} · ${n} = ${X.d}`]],
        note: 'Each number of the large field is written in exactly one way as a combination of the purple products with rational coefficients. So the degree tells how many rational numbers describe one element.',
      };
    },
  },
  squareRoot: {
    title: 'A square root with compass and straightedge',
    subtitle: 'Put 1 and a side by side and draw a half circle over both',
    formula: '$h^2=1\\cdot a$',
    params: [S('a', 'a', 0.2, 5, 0.1, 3)],
    compute({a}) {
      const r = (1 + a) / 2;
      const h = Math.sqrt(a);
      const c = [r - 1, 0];
      return {
        panels: [P('Lengths from −1 to a', [-1.4, 5.4], [-0.9, 3.3], [F([[-1, 0], [0, 0], [0, h]], 'b', {fo: 0.12, w: 1}), F([[0, 0], [a, 0], [0, h]], 'a', {fo: 0.12, w: 1}), L(range(61).map((i) => add(c, pol(r, (i * Math.PI) / 60))), {c: 'muted', w: 1.4}), L([[-1, 0], [0, 0]], {c: 'b', w: 4}), L([[0, 0], [a, 0]], {c: 'a', w: 4}), L([[0, 0], [0, h]], {c: 'd', w: 4}), D(c, undefined, {c: 'muted', r: 3}), T([-0.5, -0.35], plain('1'), {c: 'b', size: 16}), T([a / 2, -0.35], plain('a'), {c: 'a', size: 16}), T([0.35, h / 2], '√a', {c: 'd', size: 16})], {axes: false})],
        stats: [['a', num(a)], ['√a', num(h, 3)], ['steps of degree 2', '√a has degree 1 or 2 over ℚ(a)']],
        note: 'The two coloured triangles have the same angles, so 1 : h = h : a. Each step with compass and straightedge can only solve linear and quadratic equations. So every constructed length has a degree 1, 2, 4, 8, … over ℚ.',
      };
    },
  },
  splitting: {
    title: 'All zeros of xⁿ − a',
    subtitle: 'One real root is not enough: you also need the corners of a regular n-gon',
    formula: '$x^n-a=\\prod_{k=0}^{n-1}\\big(x-\\zeta^k\\sqrt[n]{a}\\big)$',
    params: [S('n', 'n', 2, 12, 1, 3), S('a', 'a', 2, 9, 1, 2), S('k', 'k', 0, 11, 1, 1, 'look at one zero')],
    compute({n, a, k}) {
      const r = a ** (1 / n);
      const j = k % n;
      const z = range(n).map((i) => pol(r, (TAU * i) / n));
      const phi = range(n).filter((i) => gcd(i, n) === 1).length || 1;
      const whole = Math.abs(Math.round(r) - r) < 1e-9;
      return {
        panels: [PO('The complex plane', 3.4, [CIR(O, 1, {c: 'muted', w: 1, dash: 1}), CIR(O, r, {c: 'a', w: 1}), L(z, {closed: true, c: 'a', w: 1.4}), z.map((w, i) => D(w, undefined, {c: i === j ? 'b' : 'a', r: i === j ? 7 : 5})), range(n).map((i) => D(pol(1, (TAU * i) / n), undefined, {c: 'zeta', r: 3})), A(O, z[j], {c: 'b', w: 1.6})], {imaginary: true})],
        stats: [['this zero', cpx(z[j])], ['real zeros', String(n % 2 ? 1 : 2)], ['field of the roots of 1', `degree φ(${n}) = ${n <= 2 ? 1 : phi}`], ...(isPrime(n) && !whole ? [['splitting field', `degree ${n} · ${n - 1} = ${n * (n - 1)}`]] : [])],
        note: 'The zeros differ by factors ζᵏ, the small dots on the unit circle. So the splitting field is made by two things: one n-th root of a, and the n-th roots of 1.',
      };
    },
  },
  frobenius: {
    title: 'The triangle of Pascal modulo p',
    subtitle: 'Black cells are 0. Look at row p',
    formula: '$(a+b)^p=a^p+b^p\\quad\\text{in characteristic }p$',
    params: [{key: 'p', label: 'p', default: 3, options: [2, 3, 5, 7].map((value) => ({value, label: String(value)}))}, S('n', 'n', 0, 27, 1, 9, 'look at row n')],
    compute({p, n}) {
      const N = 28;
      const rows = [];
      range(N).forEach((i) => rows.push(range(i + 1).map((j) => (j === 0 || j === i ? 1 : (rows[i - 1][j - 1] + rows[i - 1][j]) % p))));
      const left = rows[n].map((x, j) => [x, j]).filter(([x]) => x);
      const term = (j) => `${n - j ? `a${n - j > 1 ? sup(n - j) : ''}` : ''}${j ? `b${j > 1 ? sup(j) : ''}` : ''}` || '1';
      return {
        panels: [blank('Binomial coefficients modulo p', [-N / 2 - 0.5, N / 2 + 0.5], [-N - 0.3, 0.6], rows.map((r, i) => r.map((x, j) => cell(j - i / 2 - 0.5, -i - 1, 1, 1, x ? tone(x - 1) : 'ink', x ? (i === n ? 0.95 : 0.4) : i === n ? 0.9 : 0.62))))],
        stats: [['row n', String(n)], ['terms that are not 0', String(left.length)], ['(a + b)ⁿ', left.length <= 4 ? sumText(left.map(([x, j]) => [x, term(j) === '1' ? '' : term(j)])) : `${left.length} terms`]],
        note: 'In the rows p, p², … only the two ends survive. So x ↦ xᵖ respects sums as well as products. This map is the Frobenius homomorphism.',
      };
    },
  },
  cyclotomic: {
    title: 'Roots of 1, sorted by order',
    subtitle: 'Each n-th root of 1 is a primitive d-th root for exactly one divisor d of n',
    formula: '$x^n-1=\\prod_{d\\mid n}\\Phi_d(x)$',
    params: [S('n', 'n', 1, 30, 1, 12), S('i', 'divisor', 1, 8, 1, 6, 'show the polygon for one d', {color: 'd'})],
    compute({n, i}) {
      const ds = divisors(n);
      const d = ds[(i - 1) % ds.length];
      const ord = (k) => n / gcd(k, n);
      const z = circle(n, 1, 0);
      const phi = (m) => range(m).filter((k) => gcd(k, m) === 1).length;
      return {
        panels: [PO('The unit circle', 1.35, [CIR(O, 1, {c: 'muted', w: 1}), d > 1 ? L(circle(d, 1, 0), {closed: true, c: tone(ds.indexOf(d)), w: 1.4}) : [], z.map((w, k) => [D(w, undefined, {c: tone(ds.indexOf(ord(k))), r: ord(k) === d ? 7 : 4.5}), n <= 20 ? T(scale(w, 1.17), plain(String(ord(k))), {size: 13, c: tone(ds.indexOf(ord(k)))}) : []])], {axes: false})],
        stats: [['d', String(d)], ['primitive d-th roots of 1', `φ(${d}) = ${phi(d)}`], ['sum over all divisors', `${ds.map(phi).join(' + ')} = ${n}`]],
        note: 'The number beside a point is its order: the smallest power that gives 1. Points of one colour are the zeros of one cyclotomic polynomial Φ_d. It has whole-number coefficients and is irreducible over ℚ.',
      };
    },
  },
  automorphisms: {
    title: 'Four numbers that ℚ cannot tell apart',
    subtitle: 'Automorphisms of ℚ(√2, √3) change the signs of the roots',
    formula: '$\\theta=\\sqrt2+\\sqrt3,\\qquad\\theta^4-10\\theta^2+1=0$',
    params: [{key: 's', label: 'σ: √2 ↦', default: 1, options: [{value: 1, label: '√2'}, {value: -1, label: '−√2'}]}, {key: 't', label: 'τ: √3 ↦', default: -1, options: [{value: 1, label: '√3'}, {value: -1, label: '−√3'}]}],
    compute({s, t}) {
      const [p, q] = [Math.SQRT2, Math.sqrt(3)];
      const all = [[1, 1], [1, -1], [-1, 1], [-1, -1]];
      const val = ([a, b]) => a * p + b * q;
      const f = (x) => x ** 4 - 10 * x * x + 1;
      const name = ([a, b]) => `${a > 0 ? '' : '−'}√2 ${b > 0 ? '+' : '−'} √3`;
      const id = s === 1 && t === 1;
      return {
        panels: [P('x⁴ − 10x² + 1 and what the map does to its zeros', [-3.9, 3.9], [-28, 24], [graph(f, -3.9, 3.9, {c: 'a', w: 2}), id ? [] : all.map((a) => { const [x, y] = [val(a), val([a[0] * s, a[1] * t])]; return x < y ? L(range(25).map((i) => [x + ((y - x) * i) / 24, Math.sin((i * Math.PI) / 24) * (5 + 3.2 * Math.abs(y - x))]), {c: 'b', w: 2}) : []; }), all.map((a, i) => [D([val(a), 0], undefined, {c: 'd', r: 6}), T([val(a), i % 2 ? (val(a) > 0 ? -3.2 : -6.4) : val(a) > 0 ? -6.4 : -3.2], plain(name(a)), {size: 12, c: 'd'})])], {ratio: 1.6})],
        stats: [['θ ↦', name([s, t])], ['order of this map', id ? '1' : '2'], ['size of the group', '4 = degree of the field']],
        note: id ? 'Nothing moves: this is the identity.' : 'The orange arcs join numbers that change places. A map that respects sums and products must send zeros of a rational polynomial to zeros of the same polynomial. Here each zero can go to each other one.',
      };
    },
  },
  galois: {
    title: 'Two lattices, one upside down',
    subtitle: 'Larger fields belong to smaller groups',
    formula: '$E=K^H\\;\\longleftrightarrow\\;H=\\operatorname{Gal}(K/E),\\qquad[K:E]=|H|$',
    params: [{key: 'k', label: 'K', default: 1, options: GALOIS.map((g, value) => ({value, label: g.name}))}, S('i', 'pair', 1, 6, 1, 3, 'a field and its group', {color: 'd'})],
    compute({k, i}) {
      const X = GALOIS[k];
      const j = (i - 1) % X.n.length;
      const top = Math.max(...X.n.map((z) => z[1]));
      const draw = (t, c) => [X.e.map(([a, b]) => L([X.n[a].slice(0, 2), X.n[b].slice(0, 2)], {c: a === j || b === j ? 'd' : 'muted', w: a === j || b === j ? 2.2 : 1.1})), X.n.map((z, m) => [D(z.slice(0, 2), undefined, {c: m === j ? 'd' : z[4] ? c : 'b', r: m === j ? 8 : 5}), z[0] === 0 && z[1] > 0 && z[1] < top ? T([0.14, z[1]], plain(z[t]), {size: 14, c: m === j ? 'd' : 'ink', anchor: 'start'}) : T([z[0], z[1] + (z[1] === 0 ? -0.22 : 0.2)], plain(z[t]), {size: 14, c: m === j ? 'd' : 'ink'})])];
      const view = [[-2.9, 2.9], [-0.5, top + 0.45]];
      const z = X.n[j];
      return {
        panels: [{...blank('Fields: up means larger', ...view, draw(2, 'a')), ratio: 1.15}, {...blank('Groups: up means smaller', ...view, draw(3, 'a')), ratio: 1.15}],
        stats: [['field', z[2]], ['group that fixes it', z[3]], ['Galois over ℚ', yes(z[4])], ['normal subgroup', yes(z[4])]],
        note: `${X.say} Orange marks the fields that are not Galois over ℚ, and their groups, which are not normal.`.replace(/ Orange.*$/, k === 1 ? ' Orange marks these fields and groups.' : ' All intermediate fields are Galois, because the group is abelian.'),
      };
    },
  },
  frobeniusOrbits: {
    title: 'Frobenius on a finite field',
    subtitle: 'Write each element except 0 as a power gᵏ. The map x ↦ xᵖ sends k to pk',
    formula: '$\\operatorname{Gal}(\\mathbb F_{p^n}/\\mathbb F_p)=\\langle\\,x\\mapsto x^p\\,\\rangle\\cong Z_n$',
    params: [{key: 'k', label: 'field', default: 1, options: [{value: 0, label: '𝔽₈'}, {value: 1, label: '𝔽₁₆'}, {value: 2, label: '𝔽₉'}, {value: 3, label: '𝔽₂₇'}, {value: 4, label: '𝔽₂₅'}]}, S('i', 'orbit', 1, 12, 1, 2, 'look at one orbit', {color: 'ink'})],
    compute({k, i}) {
      const [p, n] = [[2, 3], [2, 4], [3, 2], [3, 3], [5, 2]][k];
      const m = p ** n - 1;
      const seen = new Set();
      const orb = [];
      range(m).forEach((a) => { if (seen.has(a)) return; const o = []; let x = a; while (!seen.has(x)) { seen.add(x); o.push(x); x = (x * p) % m; } orb.push(o); });
      const j = (i - 1) % orb.length;
      const z = circle(m, 1, Math.PI / 2, -1);
      const count = divisors(n).map((d) => [d, orb.filter((o) => o.length === d).length + (d === 1 ? 1 : 0)]);
      return {
        panels: [blank(`The ${m} powers of g`, [-1.28, 1.28], [-1.28, 1.28], [CIR(O, 1, {c: 'muted', w: 0.8}), orb.map((o, a) => (o.length > 1 ? o.map((x, s) => link(z[x], z[o[(s + 1) % o.length]], {c: tone(a), w: a === j ? 2.6 : 1, o: a === j ? 1 : 0.3, bend: o.length === 2 ? 0.08 : 0})) : [])), orb.map((o, a) => o.map((x) => [D(z[x], undefined, {c: tone(a), r: a === j ? 6.5 : 4}), T(scale(z[x], 1.14), plain(x), {size: m > 20 ? 11 : 13, c: tone(a)})]))])],
        stats: [['this orbit', orb[j].map((x) => `g${x === 1 ? '' : sup(x)}`).join(' → ')], ['degree of these elements over 𝔽ₚ', String(orb[j].length)], ...count.map(([d, c]) => [`irreducible polynomials of degree ${d}`, String(c)])],
        note: 'Each orbit contains the zeros of one irreducible polynomial over 𝔽ₚ. An orbit of length d belongs to a subfield with pᵈ elements, so d divides n. (The element 0 gives the polynomial x.)',
      };
    },
  },
  primitiveElement: {
    title: 'One number instead of two',
    subtitle: 'Is ℚ(√2, √3) generated by the single number √2 + t√3?',
    formula: '$\\mathbb Q(\\alpha,\\beta)=\\mathbb Q(\\alpha+t\\beta)\\quad\\text{for almost every }t$',
    params: [S('t', 't', -2, 2, 0.1, 1)],
    compute({t}) {
      const [p, q] = [Math.SQRT2, Math.sqrt(3)];
      const v = [[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([a, b]) => a * p + b * t * q);
      const n = new Set(v.map((x) => x.toFixed(6))).size;
      return {
        panels: [P('The four images of √2 + t√3', [-2.1, 2.1], [-5.4, 5.4], [[[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([a, b], i) => L([[-2.1, a * p - b * 2.1 * q], [2.1, a * p + b * 2.1 * q]], {c: tone(i), w: 1.4})), L([[t, -9], [t, 9]], {c: 't', w: 1.4, dash: 1}), v.map((x, i) => D([t, x], undefined, {c: tone(i), r: 6}))], {ratio: 1.15})],
        stats: [['different images', String(n)], ['degree of √2 + t√3', String(n)], ['generates the whole field', yes(n === 4)]],
        note: n === 4 ? 'The four automorphisms move this number to four different places. So no subfield smaller than ℚ(√2, √3) contains it.' : 'With t = 0 two images fall together. The number √2 generates only ℚ(√2). For rational t this is the only bad choice, although the lines also cross at t = ±√2/√3.',
      };
    },
  },
  periods: {
    title: 'Why the regular 17-gon can be constructed',
    subtitle: 'Split the 16 roots into halves, again and again. Each step is a quadratic equation',
    formula: '$\\operatorname{Gal}(\\mathbb Q(\\zeta_{17})/\\mathbb Q)\\cong Z_{16}$',
    params: [S('s', 'step', 0, 4, 1, 1, 'sums of 16, 8, 4, 2, 1 roots', {color: 'ink'}), S('i', 'part', 1, 16, 1, 1, 'look at one part', {color: 'b'})],
    compute({s, i}) {
      const parts = 2 ** s;
      const size = 16 / parts;
      const j = (i - 1) % parts;
      const exps = (a) => range(size).map((m) => pw(GEN17, a + parts * m, 17));
      const z = range(17).map((k) => pol(1, (TAU * k) / 17));
      const sum = (a) => exps(a).reduce((x, e) => add(x, z[e]), O);
      const e = exps(j);
      const v = sum(j);
      return {
        panels: [PO('Roots ζᵏ of x¹⁷ = 1', 1.35, [CIR(O, 1, {c: 'muted', w: 1}), e.length > 2 ? [] : L(e.map((k) => z[k]), {c: 'b', w: 1.6}), z.map((w, k) => { const a = k ? range(parts).find((b) => exps(b).includes(k)) : -1; return [D(w, undefined, {c: a === j ? 'b' : a < 0 ? 'ink' : 'muted', r: a === j ? 7 : 4}), T(scale(w, 1.16), plain(k), {size: 12, c: a === j ? 'b' : 'muted'})]; })], {axes: false})],
        stats: [['roots in this part', e.join(', ')], ['their sum', cpx(v.map((x) => Math.round(x * 1e4) / 1e4))], ['degree of the sum over ℚ', String(parts)], ['parts', String(parts)]],
        note: ['All 16 roots together have the sum −1.', 'The two sums of 8 roots are the zeros of x² + x − 4.', 'Four sums of 4 roots. Each comes from a quadratic equation over the last field.', 'Pairs ζᵏ + ζ⁻ᵏ = 2cos(360°k/17). Each is a real number that you can construct.', 'Single roots: the corners of the 17-gon.'][s],
      };
    },
  },
  cubic: {
    title: 'The discriminant of a cubic',
    subtitle: 'Move the two sliders and watch the three zeros',
    formula: '$x^3+px+q,\\qquad D=-4p^3-27q^2=\\big((\\alpha-\\beta)(\\alpha-\\gamma)(\\beta-\\gamma)\\big)^2$',
    params: [S('p', 'p', -7, 4, 1, -3), S('q', 'q', -7, 7, 1, 1)],
    compute({p, q}) {
      const Dd = -4 * p ** 3 - 27 * q * q;
      const z = Dd === 0 && p === 0 ? [O, O, O] : rootsOf([[1, 0], O, [p, 0], [q, 0]]);
      const rat = range(15).map((i) => i - 7).filter((x) => x ** 3 + p * x + q === 0);
      const sq = Dd > 0 && Number.isInteger(Math.sqrt(Dd));
      const group = rat.length >= 2 || (rat.length === 1 && Dd > 0 && sq) ? '1' : rat.length === 1 ? (Dd === 0 ? '1' : 'Z₂') : sq ? 'A₃' : 'S₃';
      return {
        panels: [P('The graph', [-3.6, 3.6], [-12, 12], [graph((x) => x ** 3 + p * x + q, -3.6, 3.6, {c: 'a', w: 2.4}), z.filter((w) => Math.abs(w[1]) < 1e-5).map((w) => D([w[0], 0], undefined, {c: 'd', r: 5}))], {ratio: 1}), PO('The zeros in the complex plane', 3.6, [L([...z, z[0]], {c: 'muted', w: 1.2}), z.map((w) => D(w, undefined, {c: 'd', r: 6}))], {imaginary: true})],
        stats: [['D', num(Dd)], ['D is a square in ℚ', yes(sq || Dd === 0)], ['rational zeros', rat.length ? rat.map((x) => num(x)).join(', ') : 'none'], ['Galois group', group]],
        note: Dd === 0 ? 'D = 0: two zeros are equal.' : rat.length ? 'There is a rational zero, so the cubic can be factored. At most the other two zeros can change places.' : sq ? `D is the square of ${Math.sqrt(Dd)}. So √D does not move, and only even permutations of the zeros are possible: the group is A₃.` : 'D is not a square. So √D changes its sign under some automorphism, and odd permutations occur: the group is S₃.',
      };
    },
  },
  quintic: {
    title: 'An equation that radicals cannot solve',
    subtitle: 'x⁵ − 6x + 3 has three real zeros and one complex pair',
    params: [{key: 'k', label: 'show', default: 0, options: opts('zeros', 'conjugation', 'a 5-cycle')}],
    compute({k}) {
      const f = (x) => x ** 5 - 6 * x + 3;
      const z = rootsOf([[1, 0], O, O, O, [-6, 0], [3, 0]]).sort((a, b) => (Math.abs(a[1]) < 1e-6 ? 0 : 1) - (Math.abs(b[1]) < 1e-6 ? 0 : 1) || a[0] - b[0] || a[1] - b[1]);
      const pts = z.map((w) => (Math.abs(w[1]) < 1e-6 ? [w[0], 0] : w));
      const arrows = k === 1 ? [link(pts[3], pts[4], {c: 'b', w: 2.4, both: true})] : k === 2 ? range(5).map((i) => link(pts[[0, 3, 2, 1, 4][i]], pts[[0, 3, 2, 1, 4][(i + 1) % 5]], {c: 'c', w: 2, bend: 0.12})) : [];
      return {
        panels: [P('The graph', [-2.2, 2.2], [-14, 18], [graph(f, -2.2, 2.2, {c: 'a', w: 2.4}), pts.slice(0, 3).map((w) => D(w, undefined, {c: 'd', r: 5}))], {ratio: 1}), PO('The five zeros', 2.2, [arrows, pts.map((w, i) => D(w, plain(i + 1), {c: 'd', r: 6, at: [0.6, w[1] > 0.1 ? -1 : 1]}))], {imaginary: true})],
        stats: [['zeros', pts.map((w) => cpx(w)).join(';  ')], ['irreducible', 'yes, by Eisenstein with 3'], ['Galois group', 'S₅']],
        note: ['The graph crosses the axis three times. The other two zeros are a pair a ± bi.', 'Complex conjugation keeps the three real zeros and swaps the other two. So the group contains a swap of two zeros.', 'The polynomial is irreducible of degree 5, so 5 divides the order of the group. So the group contains a 5-cycle. A 5-cycle and a swap generate all of S₅, and S₅ is not solvable.'][k],
      };
    },
  },
  chebotarev: {
    title: 'Reading a Galois group from prime numbers',
    subtitle: 'Factor the polynomial modulo many primes and count the patterns',
    params: [{key: 'k', label: 'polynomial', default: 0, options: CHEB.map((c, value) => ({value, label: c.name}))}, S('n', 'primes', 1, 78, 1, 40, 'how many primes are used')],
    compute({k, n}) {
      const X = CHEB[k];
      const got = typesOf(k).slice(0, n);
      const keys = Object.keys(X.want).sort((a, b) => a.split('+').length - b.split('+').length || a.localeCompare(b));
      const good = got.filter(([, t]) => t);
      const share = (t) => (good.length ? good.filter(([, s]) => s === t).length / good.length : 0);
      const last = got[got.length - 1];
      const w = keys.length;
      return {
        panels: [blank('Counted (full) and predicted (outline)', [-0.2, w + 0.2], [-0.16, 0.85], keys.map((t, i) => [F([[i + 0.12, 0], [i + 0.88, 0], [i + 0.88, share(t)], [i + 0.12, share(t)]], TONES[i], {fo: 0.5}), L([[i + 0.06, 0], [i + 0.06, X.want[t]], [i + 0.94, X.want[t]], [i + 0.94, 0]], {w: 2}), T([i + 0.5, -0.08], plain(t), {size: w > 5 ? 10 : 15})]), {ratio: 1.5})],
        stats: [['last prime', String(last[0])], ['degrees of its factors', last[1] ?? 'a repeated factor: not counted'], ['Galois group', X.G], ['primes counted', String(good.length)]],
        note: 'A label such as 2+1 means: one factor of degree 2 and one of degree 1. It is also a cycle type: a swap that keeps one zero. Among all primes, each type appears as often as in the Galois group.',
      };
    },
  },
  circlePoints: {
    title: 'Two names for one field',
    subtitle: 'Draw a line of slope t through (−1, 0). It meets the circle once more',
    formula: '$x=\\frac{1-t^2}{1+t^2},\\qquad y=\\frac{2t}{1+t^2}$',
    params: [S('m', 'numerator of t', -8, 8, 1, 1, '', {color: 't'}), S('n', 'denominator of t', 1, 8, 1, 2, '', {color: 't'})],
    compute({m, n}) {
      const t = m / n;
      const z = [(1 - t * t) / (1 + t * t), (2 * t) / (1 + t * t)];
      const [a, b, c] = [n * n - m * m, 2 * m * n, n * n + m * m];
      const g = gcd(gcd(Math.abs(a), Math.abs(b)), c);
      return {
        panels: [PO('The unit circle', 1.7, [CIR(O, 1, {c: 'a', w: 2}), L([add([-1, 0], scale(sub(z, [-1, 0]), -3)), add([-1, 0], scale(sub(z, [-1, 0]), 4))], {c: 't', w: 1.6}), D([0, t], 't', {c: 't', r: 4.5, at: [1, -0.3]}), D([-1, 0], undefined, {c: 'ink', r: 4.5}), D(z, undefined, {c: 'b', r: 6})])],
        stats: [['t', num(t)], ['x', `${num(a / g)}/${c / g}`], ['y', `${num(b / g)}/${c / g}`], ['right-angled triangle', b && a ? `${Math.abs(a / g)}² + ${Math.abs(b / g)}² = ${c / g}²` : '–']],
        note: 'x and y are fractions in t, and t = y/(x + 1). So the functions on the circle form the field ℚ(t), with one free variable. Rational t give all rational points of the circle except (−1, 0).',
      };
    },
  },
};

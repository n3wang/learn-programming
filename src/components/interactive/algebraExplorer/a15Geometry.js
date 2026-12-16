/** Chapters 15–19: varieties, localization, Dedekind domains, homology, representations, characters. */
import {add, sub, mul, scale, range, pol, abs, TAU, O} from '../complexExplorer/cx';
import {L, D, T, F, P, PO, S, CIR, DEG, graph} from '../complexExplorer/draw';
import {memo, mod, gcd, classes, cyclic, symmetric, alternating, orderOf, isPrime, low} from '../groupExplorer/groups';
import {tone, plain, yes, cell, link, circle} from '../groupExplorer/shapes';
import {blank, opts, num, rank, cam3, arrow3, sumText} from '../linearExplorer/lin';
import {factor, factorText, node} from './a1Groups';

const PRIMES = range(40).filter(isPrime);
const B = 2.2;
const param = (f, a, b, o) => L(range(121).map((i) => f(a + ((b - a) * i) / 120)), {c: 'a', w: 2.4, ...o});
const halves = (y2, a, b, o) => [1, -1].map((s) => param((x) => [x, s * Math.sqrt(Math.max(y2(x), 0))], a, b, o));
const CURVES = [
  {name: 'y = x²', draw: () => graph((x) => x * x, -B, B, {c: 'a', w: 2.4}), ys: (x) => [x * x], parts: 1, sing: 'none', say: 'The parabola is one piece. It looks like a line, and its coordinate ring is the polynomial ring in x.'},
  {name: 'xy = 0', draw: () => [L([[-B, 0], [B, 0]], {c: 'a', w: 2.4}), L([[0, -B], [0, B]], {c: 'b', w: 2.4})], ys: (x) => (x ? [0] : null), parts: 2, sing: '(0, 0)', say: 'Two lines. In the coordinate ring x and y are not 0, but their product is 0. Zero divisors mean: more than one piece.'},
  {name: 'y² = x³', draw: () => halves((x) => x ** 3, 0, B), ys: (x) => (x >= 0 ? [x ** 1.5, -(x ** 1.5)] : []), parts: 1, sing: '(0, 0)', say: 'One piece with a sharp point, a cusp.'},
  {name: 'y² = x³ + x²', draw: () => halves((x) => x ** 3 + x * x, -1, B), ys: (x) => (x >= -1 ? [x * Math.sqrt(x + 1), -x * Math.sqrt(x + 1)] : []), parts: 1, sing: '(0, 0)', say: 'The curve crosses itself, but it is still one piece: the polynomial cannot be factored.'},
  {name: 'y² = x³ − x', draw: () => [halves((x) => x ** 3 - x, -1, 0), halves((x) => x ** 3 - x, 1, B)], ys: (x) => (x ** 3 - x >= 0 ? [Math.sqrt(x ** 3 - x), -Math.sqrt(x ** 3 - x)] : []), parts: 1, sing: 'none', say: 'Over ℝ you see two parts. But the polynomial cannot be factored, so algebra counts one piece. Over ℂ the two parts are connected.'},
  {name: '(x² + y² − 1)(y − x) = 0', draw: () => [CIR(O, 1, {c: 'a', w: 2.4}), L([[-B, -B], [B, B]], {c: 'b', w: 2.4})], ys: (x) => [x, ...(Math.abs(x) <= 1 ? [Math.sqrt(1 - x * x), -Math.sqrt(1 - x * x)] : [])], parts: 2, sing: 'the two crossings', say: 'A product of two polynomials gives the union of two curves.'},
];

const SHAPES = [
  {name: 'empty triangle', v: [[0, 1.2], [-1.2, -0.9], [1.2, -0.9]], f: [], e: [[0, 1], [0, 2], [1, 2]], say: 'The three edges form a loop. Nothing fills it, so there is one hole.'},
  {name: 'full triangle', v: [[0, 1.2], [-1.2, -0.9], [1.2, -0.9]], f: [[0, 1, 2]], e: [[0, 1], [0, 2], [1, 2]], say: 'The loop is now the boundary of the triangle. So it does not count any more.'},
  {name: 'two triangles at a corner', v: [[0, 0], [-1.5, 0.9], [-1.5, -0.9], [1.5, 0.9], [1.5, -0.9]], f: [[0, 1, 2]], e: [[0, 1], [0, 2], [1, 2], [0, 3], [0, 4], [3, 4]], say: 'One triangle is full and the other is empty. One hole is left.'},
  {name: 'two pieces', v: [[-0.6, 1], [-1.6, -0.7], [-0.4, -0.7], [0.7, 0.8], [1.5, -0.6]], f: [], e: [[0, 1], [0, 2], [1, 2], [3, 4]], say: 'H₀ counts the pieces. Here there are two.'},
  {name: 'six edges of a tetrahedron', v: [[0, 1.4], [-1.4, -1], [1.4, -1], [0, -0.2]], f: [], e: [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]], say: 'There are four triangles, but only three of these loops are independent: the fourth is a sum of the others.'},
  {name: 'surface of a tetrahedron', v: [[0, 1.4], [-1.4, -1], [1.4, -1], [0, -0.2]], f: [[0, 1, 2], [0, 1, 3], [0, 2, 3], [1, 2, 3]], e: [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]], say: 'All four triangles are full (the fourth one is behind). Together they close up around an empty room. H₂ counts it.'},
];

/* Character tables: classes as [name, size, order], entries as complex numbers. */
const r3 = Math.sqrt(3) / 2;
const [w1, w2] = [[-0.5, r3], [-0.5, -r3]];
const [g1, g2] = [(1 + Math.sqrt(5)) / 2, (1 - Math.sqrt(5)) / 2];
const table = (name, n, cls, rows, make) => ({name, n, cls, make, rows: rows.map((r) => r.map((x) => (Array.isArray(x) ? x : [x, 0])))});
const FOUR = [[1, 1, 1, 1, 1], [1, 1, 1, -1, -1], [1, 1, -1, 1, -1], [1, 1, -1, -1, 1], [2, -2, 0, 0, 0]];
const CHARS = [
  table('S₃', 6, [['1', 1, 1], ['(1 2)', 3, 2], ['(1 2 3)', 2, 3]], [[1, 1, 1], [1, -1, 1], [2, 0, -1]], () => symmetric(3)),
  table('A₄', 12, [['1', 1, 1], ['(1 2)(3 4)', 3, 2], ['(1 2 3)', 4, 3], ['(1 3 2)', 4, 3]], [[1, 1, 1, 1], [1, 1, w1, w2], [1, 1, w2, w1], [3, -1, 0, 0]], () => alternating(4)),
  table('S₄', 24, [['1', 1, 1], ['(1 2)(3 4)', 3, 2], ['(1 2)', 6, 2], ['(1 2 3 4)', 6, 4], ['(1 2 3)', 8, 3]], [[1, 1, 1, 1, 1], [1, 1, -1, -1, 1], [2, 2, 0, 0, -1], [3, -1, 1, -1, 0], [3, -1, -1, 1, 0]], () => symmetric(4)),
  table('A₅', 60, [['1', 1, 1], ['(1 2)(3 4)', 15, 2], ['(1 2 3)', 20, 3], ['(1 2 3 4 5)', 12, 5], ['(1 3 5 2 4)', 12, 5]], [[1, 1, 1, 1, 1], [3, -1, 0, g1, g2], [3, -1, 0, g2, g1], [4, 0, 1, -1, -1], [5, 1, -1, 0, 0]], () => alternating(5)),
  table('D₄', 8, [['1', 1, 1], ['d²', 1, 2], ['d', 2, 4], ['s', 2, 2], ['ds', 2, 2]], FOUR),
  table('Q', 8, [['1', 1, 1], ['−1', 1, 2], ['i', 2, 4], ['j', 2, 4], ['k', 2, 4]], FOUR),
  table('Z₄', 4, [['0', 1, 1], ['1', 1, 4], ['2', 1, 2], ['3', 1, 4]], range(4).map((i) => range(4).map((j) => [[1, 0], [0, 1], [-1, 0], [0, -1]][(i * j) % 4])), () => cyclic(4)),
];
const CNAMES = CHARS.map((c, value) => ({value, label: c.name}));
const near = (a, b) => abs(sub(a, b)) < 1e-6;
const ct = (z) => (near(z, w1) ? 'ω' : near(z, w2) ? 'ω²' : near(z, scale(w1, 4)) ? '4ω' : near(z, scale(w2, 4)) ? '4ω²' : near(z, [g1, 0]) ? 'φ' : near(z, [g2, 0]) ? 'φ′' : Math.abs(z[1]) < 1e-6 ? num(z[0]) : Math.abs(z[0]) < 1e-6 ? (Math.abs(Math.abs(z[1]) - 1) < 1e-6 ? (z[1] > 0 ? 'i' : '−i') : `${num(z[1])}i`) : `${num(z[0], 1)} ${z[1] < 0 ? '−' : '+'} ${num(Math.abs(z[1]), 1)}i`);
const bar = ([a, b]) => [a, -b];
const total = (zs) => zs.reduce((a, b) => add(a, b), O);
const inner = (X, f, g) => scale(X.cls.reduce((s, c, k) => add(s, scale(mul(f[k], bar(g[k])), c[1])), O), 1 / X.n);
const dims = (X) => X.rows.map((r) => r[0][0]);
const combo = (m) => sumText(m.map((k, i) => [k, `χ${low(i + 1)}`]));
/** Columns of tiles: how often each irreducible character occurs. */
const tiles = (X, m, title = 'How often each irreducible character occurs') => {
  const top = Math.max(3, ...m);
  return blank(title, [-0.2, m.length + 0.2], [-1, top + 0.2], m.map((k, i) => [L([[i + 0.06, 0], [i + 0.94, 0]], {w: 1.6}), range(k).map((j) => cell(i + 0.1, j + 0.05, 0.8, 0.9, tone(i), 0.5)), T([i + 0.5, -0.3], plain(`χ${low(i + 1)}`), {size: 16, c: tone(i)}), T([i + 0.5, -0.72], plain(`dim ${dims(X)[i]}`), {size: 11, c: 'muted'})]));
};
const strip = (X, lines, title) => {
  const n = X.cls.length;
  const h = lines.length;
  const s = n > 4 ? 13 : 15;
  return blank(title, [-1.15, n + 0.05], [-h - 0.05, 1.3], [X.cls.map(([name, size], j) => [T([j + 0.5, 0.85], plain(name), {size: n > 4 ? 11 : 13}), T([j + 0.5, 0.35], plain(`size ${size}`), {size: 11, c: 'muted'})]), lines.map(([name, row, c, o = 0.2], i) => [T([-0.55, -i - 0.5], plain(name), {size: s, c}), row.map((z, j) => [cell(j + 0.03, -i - 0.95, 0.94, 0.9, c, typeof o === 'function' ? o(j) : o), T([j + 0.5, -i - 0.5], plain(typeof z === 'string' ? z : ct(z)), {size: s + 2})])])]);
};
/** Classes of the real group, matched with the columns of the table by size and order. */
const columns = memo((k) => {
  const X = CHARS[k];
  const G = X.make();
  const free = classes(G);
  const at = X.cls.map(([, size, order]) => free.splice(free.findIndex((c) => c.length === size && orderOf(G, c[0]) === order), 1)[0]);
  return {G, at, col: (g) => at.findIndex((c) => c.includes(g))};
});

export const A15 = {
  variety: {
    title: 'Zeros of polynomials',
    subtitle: 'One equation gives a curve. A second equation cuts points out of it',
    formula: '$V(I)=\\{(x,y):f(x,y)=0\\text{ for all }f\\in I\\}$',
    params: [{key: 'k', label: 'first equation', default: 1, options: CURVES.map((c, value) => ({value, label: c.name}))}, {key: 'm', label: 'second equation', default: 0, options: opts('none', 'x = c')}, S('c', 'c', -2, 2, 0.1, 0.5)],
    compute({k, m, c}) {
      const X = CURVES[k];
      const ys = X.ys(c);
      const pts = ys ? [...new Set(ys.map((y) => (Math.abs(y) < 1e-9 ? 0 : y)))] : [];
      return {
        panels: [PO('The plane', B, [X.draw(), m ? [L([[c, -B], [c, B]], {c: 'c', w: 1.8, dash: ys ? 1 : undefined}), pts.map((y) => D([c, y], undefined, {c: 'd', r: 6}))] : []])],
        stats: [['irreducible pieces', String(X.parts)], ['coordinate ring has zero divisors', yes(X.parts > 1)], ['singular points', X.sing], ...(m ? [['common real zeros', ys ? String(pts.length) : 'the whole line']] : [])],
        note: m ? 'More equations, fewer points. The ideal becomes larger and the set of zeros becomes smaller. If no real point is left, there are still complex ones.' : X.say,
      };
    },
  },
  intersection: {
    title: 'When two points become one',
    subtitle: 'A line meets a parabola. What does the ring still know?',
    formula: '$\\mathbb R[x,y]/(y-x^2,\\;y-mx-c)\\;\\cong\\;\\mathbb R[x]/(x^2-mx-c)$',
    params: [S('m', 'm', -2, 2, 0.5, 1), S('c', 'c', -2, 2, 0.25, 0.75)],
    compute({m, c}) {
      const disc = m * m + 4 * c;
      const xs = disc < 0 ? [] : disc === 0 ? [m / 2] : [(m - Math.sqrt(disc)) / 2, (m + Math.sqrt(disc)) / 2];
      return {
        panels: [P('y = x² and y = mx + c', [-2.8, 2.8], [-2, 4.2], [graph((x) => x * x, -2.8, 2.8, {c: 'a', w: 2.4}), graph((x) => m * x + c, -2.8, 2.8, {c: 'b', w: 2}), xs.map((x) => D([x, x * x], undefined, {c: 'd', r: 6.5}))])],
        stats: [['m² + 4c', num(disc)], ['real points', String(xs.length)], ['dimension of the ring', '2'], ['the ring is', disc > 0 ? 'ℝ × ℝ' : disc === 0 ? 'ℝ[t]/(t²)' : 'ℂ'], ['radical ideal', yes(disc !== 0)]],
        note: disc > 0 ? 'Two points. A function on them is a pair of numbers.' : disc === 0 ? 'The line touches the parabola. There is one point, but the ring still has dimension 2. The element t = x − m/2 is not 0, although its square is 0. The radical forgets t.' : 'No real point. Over ℂ there are two, and the ring is a field: a maximal ideal that does not come from a real point.',
      };
    },
  },
  normalization: {
    title: 'Smoothing a curve',
    subtitle: 'A line with coordinate t is laid onto a singular curve',
    formula: '$t=\\frac yx$',
    params: [{key: 'k', label: 'curve', default: 1, options: opts('cusp y² = x³', 'loop y² = x³ + x²')}, S('t', 't', -1.5, 1.5, 0.05, -0.6)],
    compute({k, t}) {
      const f = k ? (s) => [s * s - 1, s * (s * s - 1)] : (s) => [s * s, s ** 3];
      const z = f(t);
      const twin = k && Math.abs(Math.abs(t) - 1) < 1e-9;
      return {
        panels: [P('The line of t', [-1.8, 1.8], [-1.8, 1.8], [L([[-1.8, 0], [1.8, 0]], {c: 'a', w: 2.4}), k ? [-1, 1].map((x) => D([x, 0], plain(num(x)), {c: 'd', r: 5})) : D(O, plain('0'), {c: 'd', r: 5}), D([t, 0], 't', {c: 't', r: 7})], {axes: false}), P('The curve', [-1.8, 1.8], [-1.8, 1.8], [param(f, -1.6, 1.6), L([scale([1, t], -3), scale([1, t], 3)], {c: 't', w: 1.2, dash: 1}), D(O, undefined, {c: 'd', r: 5}), D(z, undefined, {c: 't', r: 7})])],
        stats: [['(x, y)', `(${num(z[0])}, ${num(z[1])})`], ['equation of t', k ? 't² = x + 1' : 't² = x'], ['t is integral', 'yes: the equation is monic'], ['t is a polynomial in x, y', 'no']],
        note: twin ? 'Both t = 1 and t = −1 land on the crossing point. On the line they are still two points.' : 'The number t = y/x is the slope of the dashed line. It satisfies a monic equation over the coordinate ring, but it is not in the ring. If you add it, the singular point disappears.',
      };
    },
  },
  noether: {
    title: 'Choosing a good direction of projection',
    subtitle: 'Project the curve xy = 1 along the lines x + cy = u',
    formula: '$cy^2-uy+1=0$',
    params: [S('c', 'c', -1, 1, 0.1, 0), S('u', 'u', -3, 3, 0.1, 1)],
    compute({c, u}) {
      const disc = u * u - 4 * c;
      const n = c === 0 ? (u ? 1 : 0) : disc === 0 ? 1 : 2;
      const ys = c === 0 ? (u ? [1 / u] : []) : disc < 0 ? [] : [(u + Math.sqrt(disc)) / (2 * c), (u - Math.sqrt(disc)) / (2 * c)];
      const R = 4;
      const ln = (s) => [add([s, 0], scale([-c, 1], -9)), add([s, 0], scale([-c, 1], 9))];
      return {
        panels: [PO('The hyperbola xy = 1', R, [range(9).map((i) => L(ln(i * 1.5 - 6), {c: 'muted', w: 0.8})), [1, -1].map((s) => param((x) => [s * x, s / x], 0.2, 5)), L(ln(u), {c: 'b', w: 2}), D([u, 0], 'u', {c: 'u', r: 5}), ys.filter((y) => Math.abs(y) < R).map((y) => D([u - c * y, y], undefined, {c: 'd', r: 6}))])],
        stats: [['complex points over u', String(n)], ['real points over u', String(new Set(ys.map((y) => y.toFixed(6))).size)], ['leading coefficient', num(c)], ['y is integral over ℂ[u]', yes(c !== 0)]],
        note: c === 0 ? 'With c = 0 the leading term is missing. Over u = 0 there is no point at all: it has run away to infinity. So y is not integral over ℂ[u].' : 'Now the equation for y has a constant leading coefficient. Every u has two points above it, counted over ℂ and with multiplicity. No point runs away.',
      };
    },
  },
  localize: {
    title: 'Which denominators are allowed?',
    subtitle: 'Fractions a/b in lowest terms at height 1/b',
    formula: '$D^{-1}\\mathbb Z=\\{a/d:d\\in D\\}$',
    params: [{key: 'p', label: 'p', default: 2, options: [2, 3, 5].map((value) => ({value, label: String(value)}))}, {key: 'm', label: 'ring', default: 0, options: opts('ℤ at the prime p', 'p made invertible')}],
    compute({p, m}) {
      const ok = (b) => { if (!m) return b % p !== 0; let x = b; while (x % p === 0) x /= p; return x === 1; };
      const all = range(16).flatMap((i) => range(i + 2).filter((a) => gcd(a, i + 1) === 1).map((a) => [a, i + 1]));
      return {
        panels: [blank('Fractions from 0 to 1 with denominators up to 16', [-0.06, 1.06], [-0.08, 1.12], [L([[-0.06, 0], [1.06, 0]], {c: 'muted', w: 1}), [...all].sort((x, y) => ok(x[1]) - ok(y[1])).map(([a, b]) => [ok(b) ? L([[a / b, 0], [a / b, 1 / b]], {c: 'c', w: 1.2}) : [], D([a / b, 1 / b], undefined, {c: ok(b) ? 'c' : 'muted', r: ok(b) ? 4.5 : 2.5}), b < 6 ? T([a / b, 1 / b + 0.055], plain(b === 1 ? a : `${a}/${b}`), {size: 12, c: ok(b) ? 'c' : 'muted'}) : []])], {ratio: 1.3})],
        stats: [['allowed denominators', m ? `1, ${p}, ${p * p}, ${p ** 3}, …` : `all numbers not divisible by ${p}`], ['units', m ? `±${p}ᵏ, with k in ℤ` : `a/b with ${p} dividing neither a nor b`], ['maximal ideals', m ? `one for each prime except ${p}` : `only (${p})`]],
        note: m ? `Now ${p} is a unit. The prime ${p} has disappeared, and all other primes stay.` : `Every number that ${p} does not divide is now a unit. Only one maximal ideal is left, so this is a local ring. You look at ℤ through a lens that shows only the prime ${p}.`,
      };
    },
  },
  spec: {
    title: 'A number as a function on the primes',
    subtitle: 'The value of n at the point (p) is the remainder of n modulo p',
    formula: '$\\operatorname{Spec}\\mathbb Z=\\{(0),(2),(3),(5),(7),\\dots\\}$',
    params: [S('n', 'n', 0, 240, 1, 60)],
    compute({n}) {
      const ps = PRIMES.slice(0, 7);
      const zero = ps.filter((p) => n % p === 0);
      return {
        panels: [blank('Values of n at the points (2), (3), (5), …', [-0.8, 7.6], [-2.2, 17.2], [ps.map((p, i) => [L([[i, 0], [i, p - 1]], {c: 'muted', w: 1}), range(p).map((y) => D([i, y], undefined, {c: 'muted', r: 2.2})), D([i, n % p], undefined, {c: n % p ? 'a' : 'b', r: 7}), T([i, -1.2], plain(`(${p})`), {size: 14, c: n % p ? 'ink' : 'b'})]), L([[-0.6, 0], [6.6, 0]], {w: 1.2}), T([7.1, -1.2], '(0)', {size: 14, c: 'd'}), T([7.1, 0], '…', {size: 16})], {ratio: 1.1})],
        stats: [['n', n ? `${n} = ${factorText(n)}` : '0'], ['zeros among these points', n ? zero.map((p) => `(${p})`).join(', ') || 'none' : 'all'], ['value at (0)', `${n} in ℚ`]],
        note: n ? 'Orange points are the zeros of the function n. They are the primes that divide n. Every number except 0 has only finitely many zeros, like a polynomial.' : 'The function 0 is zero at every point.',
      };
    },
  },
  padic: {
    title: 'Distances in the world of p',
    subtitle: 'Two numbers are close if a high power of p divides their difference',
    formula: '$|x-y|_p=p^{-v_p(x-y)}$',
    params: [{key: 'p', label: 'p', default: 3, options: [{value: 2, label: '2'}, {value: 3, label: '3'}]}, S('x', 'x', 0, 26, 1, 1), S('y', 'y', 0, 26, 1, 10)],
    compute({p, x, y}) {
      const depth = p === 2 ? 4 : 3;
      const N = p ** depth;
      const [a, b] = [x % N, y % N];
      const q = p === 2 ? 0.46 : 0.43;
      const R = range(depth + 1).map((k) => q ** k);
      const off = (k, d) => pol(R[k] * (1 - q) * 0.95, (p === 2 && k % 2 === 0 ? 0 : Math.PI / 2) + (TAU * d) / p);
      const at = (n, upto = depth) => range(upto).reduce((s, k) => add(s, off(k, Math.floor(n / p ** k) % p)), O);
      let v = 0;
      while (a !== b && (a - b) % p ** (v + 1) === 0) v += 1;
      return {
        panels: [blank(`The numbers 0 to ${N - 1}`, [-1.08, 1.08], [-1.08, 1.08], [range(depth).map((k) => range(p ** k).map((c) => { const on = a !== b && k === v && a % p ** k === c; return F(circle(48, R[k]).map((z) => add(z, at(c, k))), on ? 'd' : 'muted', {fo: on ? 0.18 : 0.07, w: on ? 2.2 : 0.9}); })), range(N).map((n) => n === a || n === b ? node(at(n), n, n === a ? 'x' : 'y', false, 13) : T(at(n), plain(n), {size: 13}))])],
        stats: [['x − y', num(a - b)], ['power of p in x − y', a === b ? 'infinite' : String(v)], ['distance', a === b ? '0' : v ? `1/${p ** v}` : '1']],
        note: a === b ? 'The two numbers are equal.' : 'The purple circle is the smallest one that contains both numbers. The farther in it lies, the closer they are. Of three distances the two largest are always equal.',
      };
    },
  },
  primeSplit: {
    title: 'What happens to a prime in a larger ring?',
    subtitle: 'Look for zeros of x² − d modulo p',
    formula: '$\\mathbb Z[\\sqrt d]/(p)\\;\\cong\\;\\mathbb F_p[x]/(x^2-d)$',
    params: [{key: 'd', label: 'd', default: -5, options: [-1, -2, -5, 2, 3].map((value) => ({value, label: num(value)}))}, S('k', 'prime', 1, 10, 1, 2, 'the first, second, third … prime', {color: 'p'})],
    compute({d, k}) {
      const p = PRIMES[k - 1];
      const z = range(p).filter((x) => mod(x * x - d, p) === 0);
      const root = `√${d < 0 ? `−${-d}` : d}`;
      const I = (a) => `(${p}, ${root}${a ? ` − ${a}` : ''})`;
      return {
        panels: [blank(`x² − d modulo ${p}`, [-0.12 * p - 0.5, p - 0.3], [-0.12 * p - 0.5, p - 0.3], [p < 14 ? range(p + 1).map((i) => [L([[i - 0.5, -0.5], [i - 0.5, p - 0.5]], {c: 'muted', w: 0.5}), L([[-0.5, i - 0.5], [p - 0.5, i - 0.5]], {c: 'muted', w: 0.5})]) : L([[-0.5, -0.5], [p - 0.5, -0.5], [p - 0.5, p - 0.5], [-0.5, p - 0.5]], {closed: true, c: 'muted', w: 0.6}), cell(-0.5, -0.5, p, 1, 'b', 0.12), range(p).map((x) => D([x, mod(x * x - d, p)], undefined, {c: z.includes(x) ? 'b' : 'a', r: z.includes(x) ? 7 : Math.max(3, 7 - p / 6)})), p < 14 ? range(p).map((x) => T([x, -0.85], plain(x), {size: 12, c: z.includes(x) ? 'b' : 'muted'})) : z.map((x) => T([x, -0.1 * p], plain(x), {size: 13, c: 'b'}))])],
        stats: [['p', String(p)], ['zeros', z.length ? z.join(', ') : 'none'], ['p', ['stays prime', 'is the square of an ideal', 'splits into two ideals'][z.length]], ['(p) =', [`(${p})`, `${I(z[0])}²`, `${I(z[0])} · ${I(z[1])}`][z.length]]],
        note: ['No zero: x² − d is irreducible modulo p. The quotient is a field with p² elements, so (p) is a prime ideal.', 'One double zero. This happens only for finitely many primes: 2 and the divisors of d.', 'Two zeros: the quotient is a product of two fields with p elements. So (p) is a product of two different prime ideals.'][z.length],
      };
    },
  },
  idealFactors: {
    title: 'Two factorizations, one set of ideals',
    subtitle: 'The number 6 in the ring ℤ[√−5]',
    formula: '$6=2\\cdot3=(1+\\sqrt{-5})(1-\\sqrt{-5})$',
    params: [{key: 'k', label: 'group them as', default: 0, options: opts('2 · 3', '(1 + √−5)(1 − √−5)', 'single ideals')}],
    compute({k}) {
      const tilesOf = [['P', 'a'], ['P', 'a'], ['Q', 'b'], ['Q′', 'c']];
      const at = [[0, 1.1, 3.2, 4.3], [0, 3.2, 1.1, 4.3], [0, 1.45, 2.9, 4.35]][k];
      const boxes = k === 2 ? [] : [[0, k ? '(1 + √−5)' : '(2)'], [3.2, k ? '(1 − √−5)' : '(3)']];
      return {
        panels: [blank('(6) = P · P · Q · Q′', [-0.5, 5.8], [-1.6, 2.1], [boxes.map(([x, t]) => [F([[x - 0.18, -0.2], [x + 2.18, -0.2], [x + 2.18, 1.2], [x - 0.18, 1.2]], 'd', {fo: 0.1, w: 1.8}), T([x + 1, -0.65], plain(t), {size: 18, c: 'd'})]), tilesOf.map(([t, c], i) => [cell(at[i], 0, 0.9, 1, c, 0.45), T([at[i] + 0.45, 0.5], plain(t), {size: 22})])])],
        stats: [['P', '(2, 1 + √−5), 2 classes'], ['Q', '(3, 1 + √−5), 3 classes'], ['Q′', '(3, 1 − √−5), 3 classes'], ['product', '2 · 2 · 3 · 3 = 36 = N(6)']],
        note: k === 2 ? 'These four prime ideals are the true atoms. None of them is generated by one number, so you cannot see them among the numbers.' : 'Each purple box is an ideal with one generator. The other way to pair the same four ideals gives the other factorization. For ideals there is only one factorization.',
      };
    },
  },
  homology: {
    title: 'Counting holes with matrices',
    subtitle: 'Triangles → edges → corners. Two boundaries in a row give 0',
    formula: '$H_n=\\ker\\partial_n/\\operatorname{im}\\partial_{n+1}$',
    params: [{key: 'k', label: 'shape', default: 0, options: SHAPES.map((s, value) => ({value, label: s.name}))}],
    compute({k}) {
      const X = SHAPES[k];
      const [v, e, f] = [X.v.length, X.e.length, X.f.length];
      const d1 = range(v).map((i) => X.e.map(([a, b]) => (i === a ? -1 : i === b ? 1 : 0)));
      const d2 = X.e.map(([a, b]) => X.f.map(([p, q, r]) => { const t = `${a}${b}`; return t === `${p}${q}` || t === `${q}${r}` ? 1 : t === `${p}${r}` ? -1 : 0; }));
      const r1 = rank(d1);
      const r2 = f ? rank(d2) : 0;
      const h = [v - r1, e - r1 - r2, f - r2];
      return {
        panels: [blank('The shape', [-2, 2], [-1.5, 1.8], [(f === 4 ? X.f.slice(1) : X.f).map((t, i) => F(t.map((a) => X.v[a]), f > 1 ? tone(i) : 'a', {fo: 0.3, w: 0})), X.e.map(([a, b]) => link(X.v[a], X.v[b], {c: 'ink', w: 2})), X.v.map((z, i) => [D(z, undefined, {c: 'b', r: 6}), T(add(z, [0.16, 0.16]), plain(i + 1), {size: 14})])])],
        stats: [['corners, edges, triangles', `${v}, ${e}, ${f}`], ['ranks of ∂₁, ∂₂', `${r1}, ${r2}`], ['pieces: dim H₀', String(h[0])], ['holes: dim H₁', String(h[1])], ['rooms: dim H₂', String(h[2])], ['v − e + f', `${v - e + f} = ${h[0]} − ${h[1]} + ${h[2]}`]],
        note: X.say,
      };
    },
  },
  torExt: {
    title: 'What multiplication by n loses',
    subtitle: 'The map x ↦ nx on ℤ/m: some elements die, and some are never hit',
    formula: '$0\\to\\operatorname{Tor}_1(\\mathbb Z/n,A)\\to A\\xrightarrow{\\ n\\ }A\\to\\mathbb Z/n\\otimes A\\to0$',
    params: [S('m', 'm', 2, 12, 1, 6, 'A = ℤ/m'), S('n', 'n', 1, 12, 1, 4)],
    compute({m, n}) {
      const g = gcd(m, n);
      const y = (i) => -i;
      const im = new Set(range(m).map((x) => (x * n) % m));
      const W = m * 0.55 + 1.5;
      return {
        panels: [blank(`Multiplication by ${n} on ℤ/${m}`, [-W, W], [-m + 0.3, 1.5], [range(m).map((x) => link([-W * 0.45, y(x)], [W * 0.45, y((x * n) % m)], {c: (x * n) % m ? 'muted' : 'd', w: 1.7})), range(m).map((x) => [D([-W * 0.45, y(x)], undefined, {c: (x * n) % m ? 'a' : 'd', r: 6}), T([-W * 0.6, y(x)], plain(x), {size: 14}), D([W * 0.45, y(x)], undefined, {c: im.has(x) ? 'c' : 'b', r: 6, open: !im.has(x)}), T([W * 0.6, y(x)], plain(x), {size: 14})]), T([-W * 0.45, 0.9], 'A', {size: 16}), T([W * 0.45, 0.9], 'A', {size: 16})])],
        stats: [['kernel (purple)', `${g} elements`], ['Tor₁(ℤ/n, A) ≅ Hom(ℤ/n, A)', g === 1 ? '0' : `ℤ/${g}`], ['A/nA', `${g} classes`], ['Ext¹(ℤ/n, A) ≅ ℤ/n ⊗ A', g === 1 ? '0' : `ℤ/${g}`]],
        note: g === 1 ? 'm and n have no common divisor. The map is a bijection, so nothing is lost: Tor and Ext are 0.' : 'The purple elements go to 0, and the open orange ones are never reached. Tor measures the first loss and Ext the second. For a finite group both have the same size.',
      };
    },
  },
  carry: {
    title: 'The carry is a cocycle',
    subtitle: 'Build a group from two copies of ℤ/n: the second digit and the first digit',
    formula: '$(u,a)+(v,b)=(u+v+k\\,f(a,b),\\;a+b)$',
    params: [S('n', 'n', 2, 10, 1, 10), S('k', 'k', 0, 9, 1, 1, 'how much is carried'), S('a', 'a', 0, 9, 1, 7, '', {color: 'a'}), S('b', 'b', 0, 9, 1, 5, '', {color: 'b'})],
    compute({n, k, a, b}) {
      const [x, y, c] = [a % n, b % n, k % n];
      const g = gcd(c, n);
      const f = (i, j) => (i + j >= n ? c : 0);
      return {
        panels: [blank('k·f(a, b): what is carried', [-1.1, n + 0.05], [-n - 0.05, 1.1], [range(n).map((i) => [T([-0.5, -i - 0.5], plain(i), {c: 'a', size: 14}), T([i + 0.5, 0.5], plain(i), {c: 'b', size: 14})]), range(n).map((i) => range(n).map((j) => [cell(j, -i - 1, 1, 1, i === x && j === y ? 'd' : i + j >= n ? 'c' : 'ink', i === x && j === y ? 0.6 : i + j >= n ? 0.35 : 0.03), T([j + 0.5, -i - 0.5], plain(f(i, j)), {size: 14})]))])],
        stats: [['this sum', `(0,${x}) + (0,${y}) = (${f(x, y)},${(x + y) % n})`], ['the group', g === 1 ? `ℤ/${n * n}` : `ℤ/${(n * n) / g} × ℤ/${g}`], ['classes in H²(ℤ/n, ℤ/n)', String(n)]],
        note: c === 0 ? 'Nothing is carried. The digits are added separately, and the group is the direct product.' : g === 1 ? `This is addition with two digits${c === 1 && n === 10 ? ' as in school: 7 + 5 = 12' : ''}. The group is cyclic with ${n * n} elements.` : 'The carry is not strong enough for a cyclic group, but the group is also not the direct product of the two digits.',
      };
    },
  },
  permRep: {
    title: 'S₃ permutes the coordinates of space',
    subtitle: 'The six images of one vector, seen together with a fixed line and a fixed plane',
    formula: '$\\mathbb R^3=\\langle(1,1,1)\\rangle\\oplus\\{x+y+z=0\\}$',
    params: [S('x', 'x', -2, 2, 0.1, 1.8), S('y', 'y', -2, 2, 0.1, 0.6), S('z', 'z', -2, 2, 0.1, -0.4), S('view', 'view', 0, 360, 2, 20, 'walk around it', DEG)],
    compute({x, y, z, view}) {
      const cam = cam3(view, 22);
      const s = (x + y + z) / 3;
      const orb = [[x, y, z], [y, x, z], [y, z, x], [z, y, x], [z, x, y], [x, z, y]];
      const n = new Set(orb.map((o) => o.map((c) => c.toFixed(3)).join())).size;
      const disc = (h, r) => circle(60, r).map(([a, b]) => cam.at(h + a / Math.SQRT2 + b / Math.sqrt(6), h - a / Math.SQRT2 + b / Math.sqrt(6), h - (2 * b) / Math.sqrt(6)));
      const r = Math.hypot(x - s, y - s, z - s);
      return {
        panels: [blank('All vectors (x, y, z) with the same three numbers', [-3.4, 3.4], [-3.1, 3.3], [F(disc(0, 2.7), 'a', {fo: 0.1, w: 1}), L([cam.at(-1.9, -1.9, -1.9), cam.at(1.9, 1.9, 1.9)], {c: 'd', w: 2}), F(disc(s, r), 'c', {fo: 0.14, w: 1}), L(orb.map((o) => cam.at(...o)), {closed: true, c: 'c', w: 1.6}), orb.map((o, i) => (i ? D(cam.at(...o), undefined, {c: 'c', r: 5}) : [])), arrow3(cam, [s, s, s], '', 'd'), arrow3(cam, [x, y, z], 'v', 'v')])],
        stats: [['part on the line', `${num(s)}·(1, 1, 1)`], ['part in the plane', `(${[x, y, z].map((c) => num(c - s)).join(', ')})`], ['different images', String(n)]],
        note: 'All six images lie in one plane, parallel to the blue plane through 0. The purple line does not move at all. So the representation of dimension 3 splits into one of dimension 1 and one of dimension 2. The second one is the symmetry of a triangle.',
      };
    },
  },
  wedderburn: {
    title: 'The group ring falls into blocks',
    subtitle: 'One square block for each irreducible representation',
    formula: '$\\mathbb CG\\cong M_{n_1}(\\mathbb C)\\times\\cdots\\times M_{n_r}(\\mathbb C),\\qquad|G|=n_1^2+\\cdots+n_r^2$',
    params: [{key: 'k', label: 'group', default: 2, options: CNAMES}],
    compute({k}) {
      const X = CHARS[k];
      const d = dims(X);
      const N = d.reduce((a, b) => a + b, 0);
      let x = 0;
      return {
        panels: [blank('Block sizes', [-0.3, N + 0.3], [-N - 0.3, 0.3], [L([[0, 0], [N, 0], [N, -N], [0, -N]], {closed: true, c: 'muted', w: 1}), d.map((n, i) => { const a = x; x += n; return [range(n * n).map((j) => cell(a + (j % n), -a - 1 - Math.floor(j / n), 1, 1, tone(i), 0.4)), T([a + n / 2, -a - n / 2], plain(n), {size: n > 1 ? 20 : 14})]; })])],
        stats: [['sizes', d.join(', ')], ['sum of squares', `${d.map((n) => (n > 1 ? n + '²' : '1')).join(' + ')} = ${X.n} = |G|`], ['number of blocks', `${d.length} = number of classes`], ['blocks of size 1', `${d.filter((n) => n === 1).length} = |G/G′|`]],
        note: d.every((n) => n === 1) ? 'An abelian group has only blocks of size 1. Each element is its own class.' : 'The number of coloured cells is the order of the group. So the block sizes are strongly limited.',
      };
    },
  },
  orthogonality: {
    title: 'Characters are perpendicular',
    subtitle: 'Multiply two rows, weight with the class sizes, add and divide by |G|',
    formula: '$\\langle\\chi,\\psi\\rangle=\\frac1{|G|}\\sum_{g\\in G}\\chi(g)\\overline{\\psi(g)}$',
    params: [{key: 'k', label: 'group', default: 2, options: CNAMES}, S('i', 'first character', 1, 5, 1, 3, '', {color: 'a'}), S('j', 'second character', 1, 5, 1, 4, '', {color: 'b'})],
    compute({k, i, j}) {
      const X = CHARS[k];
      const n = X.rows.length;
      const [a, b] = [(i - 1) % n, (j - 1) % n];
      const prod = X.cls.map((c, t) => scale(mul(X.rows[a][t], bar(X.rows[b][t])), c[1]));
      const v = inner(X, X.rows[a], X.rows[b]);
      return {
        panels: [strip(X, [[`χ${low(a + 1)}`, X.rows[a], 'a'], [`χ${low(b + 1)}`, X.rows[b], 'b'], ['product', prod, 'd', 0.3]], `Two rows of the table of ${X.name}`)],
        stats: [['sum of the last row', ct(total(prod))], ['divided by |G|', `${ct(total(prod))}/${X.n} = ${num(v[0])}`], ['irreducible and equal', yes(a === b)]],
        note: a === b ? 'A character with ⟨χ, χ⟩ = 1 is irreducible. This is a quick test.' : 'Different irreducible characters always give 0. The last row contains class size · first value · conjugate of the second value.',
      };
    },
  },
  characterTable: {
    title: 'Character tables',
    subtitle: 'One row for each irreducible representation, one column for each class',
    formula: '$\\ker\\chi=\\{g:\\chi(g)=\\chi(1)\\}$',
    params: [{key: 'k', label: 'group', default: 2, options: CNAMES}, S('i', 'row', 1, 5, 1, 3, 'show its kernel', {color: 'ink'})],
    compute({k, i}) {
      const X = CHARS[k];
      const a = (i - 1) % X.rows.length;
      const ker = X.cls.map((_, j) => near(X.rows[a][j], X.rows[a][0]));
      const size = X.cls.reduce((s, c, j) => s + (ker[j] ? c[1] : 0), 0);
      return {
        panels: [strip(X, X.rows.map((r, t) => [`χ${low(t + 1)}`, r, t === a ? 'd' : 'ink', t === a ? (j) => (ker[j] ? 0.5 : 0.1) : 0.04]), `The table of ${X.name}`)],
        stats: [['dimension', num(X.rows[a][0][0])], ['classes in the kernel', X.cls.filter((_, j) => ker[j]).map((c) => c[0]).join(', ')], ['order of the kernel', String(size)], ['faithful', yes(size === 1)]],
        note: `${k === 1 ? 'ω is a third root of 1. ' : k === 3 ? 'φ = (1 + √5)/2 and φ′ = (1 − √5)/2. ' : ''}Dark cells have the same value as the first column. These classes together form a normal subgroup. ${k === 3 ? 'For A₅ only the first row has a kernel that is not trivial, so A₅ is simple.' : k === 4 || k === 5 ? 'D₄ and Q have the same table, although they are different groups.' : 'All normal subgroups can be read from the table.'}`,
      };
    },
  },
  tensorChar: {
    title: 'Multiplying characters',
    subtitle: 'The product of two characters is again a character. Split it',
    formula: '$\\chi_i\\chi_j=\\sum_k m_k\\chi_k,\\qquad m_k=\\langle\\chi_i\\chi_j,\\chi_k\\rangle$',
    params: [{key: 'k', label: 'group', default: 2, options: CNAMES.slice(0, 6)}, S('i', 'first character', 1, 5, 1, 4, '', {color: 'a'}), S('j', 'second character', 1, 5, 1, 4, '', {color: 'b'})],
    compute({k, i, j}) {
      const X = CHARS[k];
      const n = X.rows.length;
      const [a, b] = [(i - 1) % n, (j - 1) % n];
      const f = X.rows[a].map((z, t) => mul(z, X.rows[b][t]));
      const m = X.rows.map((r) => Math.round(inner(X, f, r)[0]));
      return {
        panels: [tiles(X, m)],
        stats: [['product', `χ${low(a + 1)} · χ${low(b + 1)} = ${combo(m)}`], ['values', f.map((z) => ct(z)).join(', ')], ['dimensions', `${dims(X)[a]} · ${dims(X)[b]} = ${m.map((c, t) => [c, dims(X)[t]]).filter(([c]) => c).map(([c, d]) => (c > 1 ? `${c}·${d}` : d)).join(' + ')}`]],
        note: 'The product belongs to the tensor product of the two representations. The multiplicities come from the inner product, without any matrices.',
      };
    },
  },
  burnside: {
    title: 'Orders of groups and solvability',
    subtitle: 'What the prime factors of n say about every group with n elements',
    formula: '$|G|=p^aq^b\\;\\Rightarrow\\;G\\text{ is solvable}$',
    params: [S('n', 'n', 1, 180, 1, 60)],
    compute({n}) {
      const kind = (x) => { const f = factor(x).length; return f < 2 ? 'a' : f === 2 ? 'c' : x % 2 ? 'd' : 'b'; };
      const W = 15;
      const c = kind(n);
      const simple = [60, 168];
      return {
        panels: [blank('Orders 1 to 180', [0, W], [-12, 0], [range(180).map((i) => { const x = i + 1; const [p, q] = [i % W, -Math.floor(i / W) - 1]; return [cell(p, q, 1, 1, kind(x), x === n ? 0.95 : simple.includes(x) ? 0.75 : 0.28), T([p + 0.5, q + 0.5], plain(x), {size: 10.5})]; })], {ratio: 1.25})],
        stats: [['n', `${n} = ${factorText(n)}`], ['every group of this order', {a: 'is nilpotent', c: 'is solvable (Burnside)', d: 'is solvable (odd order)', b: n === 60 || n === 120 || n === 168 || n === 180 ? 'no: some are not solvable' : 'is solvable, by a closer look'}[c]]],
        note: simple.includes(n) ? `There is a simple group of order ${n} that is not abelian. ${n === 60 ? 'It is A₅, the smallest one.' : 'It is the group of invertible 3×3 matrices over 𝔽₂.'}` : 'Blue: a prime power. Green: exactly two primes. Purple: odd numbers with three primes; here the theorem of Feit and Thompson helps. Only the orange orders can hide a group that is not solvable.',
      };
    },
  },
  induced: {
    title: 'From a small group to a large one',
    subtitle: 'Induce a character of a cyclic subgroup H and split the result',
    formula: '$\\langle\\operatorname{Ind}\\psi,\\chi\\rangle_G=\\langle\\psi,\\operatorname{Res}\\chi\\rangle_H$',
    params: [{key: 'k', label: 'group', default: 2, options: CNAMES.slice(0, 4)}, S('c', 'generator of H', 1, 5, 1, 4, 'choose a class', {color: 'h'}), S('j', 'character ψ of H', 0, 4, 1, 1, 'the generator goes to a root of 1', {color: 'psi'})],
    compute({k, c, j}) {
      const X = CHARS[k];
      const {G, at, col} = columns(k);
      const s = (c - 1) % X.cls.length;
      const h = at[s][0];
      const m = X.cls[s][2];
      const H = range(m - 1).reduce((a) => [...a, G.table[a[a.length - 1]][h]], [at[0][0]]);
      const J = j % m;
      const psi = (t) => pol(1, (TAU * J * t) / m);
      const ind = X.cls.map((cl, q) => scale(H.reduce((a, g, t) => (col(g) === q ? add(a, psi(t)) : a), O), X.n / cl[1] / m));
      const mult = X.rows.map((r) => Math.round(H.reduce((a, g, t) => a + mul(bar(psi(t)), r[col(g)])[0], 0) / m));
      return {
        panels: [tiles(X, mult, `Ind ψ = ${combo(mult)}`)],
        stats: [['H', `generated by ${X.cls[s][0]}, order ${m}`], ['ψ(generator)', ct(psi(1))], ['dimension', `${X.n}/${m} = ${X.n / m}`], ['values on the classes', ind.map((z) => ct(z)).join(', ')]],
        note: J === 0 ? 'ψ = 1: the group permutes the cosets of H, and the value at g counts the cosets that g fixes.' : 'Each tile counts how often ψ occurs when you restrict χ to H. This is Frobenius reciprocity: you can calculate in the small group.',
      };
    },
  },
};

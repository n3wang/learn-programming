/** Chapters 7–9: rings, ideals, fractions, remainders, Gaussian integers, polynomials. */
import {add, sub, mul, scale, range, div, abs, O} from '../complexExplorer/cx';
import {L, A, D, T, F, P, PO, S} from '../complexExplorer/draw';
import {clamp, contour} from '../complexExplorer/geom';
import {gcd, mod, divisors, isPrime, low, sup} from '../groupExplorer/groups';
import {tone, plain, yes, cell, tablePanel} from '../groupExplorer/shapes';
import {blank, opts, sumText, num} from '../linearExplorer/lin';
import {factor, factorText, node} from './a1Groups';

export const gi = ([a, b]) => (b === 0 ? num(a) : a === 0 ? `${b === 1 ? '' : b === -1 ? '−' : num(b)}i` : `${num(a)} ${b < 0 ? '−' : '+'} ${Math.abs(b) === 1 ? '' : Math.abs(b)}i`);
const PRIMES = range(60).filter(isPrime);
export const polyText = (c, x = 'x') => sumText(c.map((a, k) => [a, k === 0 ? '' : k === 1 ? x : x + sup(k)]).reverse());
/** Long division of coefficient lists (lowest power first) modulo a prime; keeps every step. */
export const divideMod = (a, b, p) => {
  const inv = range(p).find((x) => (x * b[b.length - 1]) % p === 1);
  const rows = [[...a]];
  const q = range(Math.max(a.length - b.length + 1, 0)).map(() => 0);
  let r = [...a];
  for (let k = a.length - b.length; k >= 0; k--) {
    const c = mod(r[k + b.length - 1] * inv, p);
    q[k] = c;
    r = r.map((x, i) => mod(x - c * (b[i - k] ?? 0), p));
    rows.push([...r]);
  }
  return {q, r: r.slice(0, b.length - 1), rows};
};
const trim = (c) => { const x = [...c]; while (x.length && !x[x.length - 1]) x.pop(); return x; };
export const modText = (c, x = 'x') => polyText(trim(c), x);
const SQ5 = Math.sqrt(5);
const CURVES = [
  {name: 'circle and parabola', f: ([x, y]) => x * x + y * y - 4, g: ([x, y]) => y - x * x + 1, lead: [[2, 0], [0, 2]], basis: 'x² − y − 1, y² + y − 3', say: 'Both steps fit: first solve y² + y − 3 = 0, and then x² = y + 1 for each y. Two of the four solutions are not real.'},
  {name: 'line and circle', f: ([x, y]) => x * x + y * y - 4, g: ([x, y]) => x - y - 1, lead: [[1, 0], [0, 2]], basis: 'x − y − 1, 2y² + 2y − 3', say: 'The second polynomial contains only y. Solve it first, and then x = y + 1.'},
  {name: 'two hyperbolas', f: ([x, y]) => x * y - 1, g: ([x, y]) => x * x - y * y - 1, lead: [[1, 0], [0, 4]], basis: 'x − y³ − y, y⁴ + y² − 1', say: 'The last polynomial contains only y. Each of its four zeros gives one x. Two of the four solutions are real.'},
];

export const A7 = {
  zeroDivisors: {
    title: 'Units and zero divisors',
    subtitle: 'Multiplication modulo n. Where does 1 appear, and where does 0?',
    formula: '$ab\\equiv0\\pmod n\\quad\\text{with }a,b\\not\\equiv0$',
    params: [S('n', 'n', 2, 16, 1, 12), S('a', 'a', 0, 15, 1, 8, 'look at one row')],
    compute({n, a}) {
      const k = a % n;
      const G = {n, names: range(n).map(String), table: range(n).map((i) => range(n).map((j) => (i * j) % n))};
      const row = G.table[k];
      const z = range(n).filter((j) => j && row[j] === 0);
      const u = row.indexOf(1 % n);
      const kind = k === 0 ? 'zero' : u >= 0 ? 'a unit' : 'a zero divisor';
      return {
        panels: [tablePanel(`Products modulo ${n}`, G, {op: '·', row: k, paint: (i, j, x) => (x === 0 ? ['b', i && j ? 0.6 : 0.12] : x === 1 ? ['c', 0.6] : ['ink', i === k ? 0.12 : 0.02])})],
        stats: [['a', String(k)], ['a is', n === 1 ? 'zero' : kind], ['partner', k === 0 ? '–' : u >= 0 ? `${k} · ${u} = 1` : `${k} · ${z[0]} = 0`], ['field', yes(isPrime(n))]],
        note: isPrime(n) ? `${n} is a prime number. There is no strong orange outside the first row and column, and every row has a green 1. So this ring is a field.` : 'A row with a green 1 belongs to a unit. A row with a strong orange 0 belongs to a zero divisor. No row has both, and in a finite ring every element except 0 is one or the other.',
      };
    },
  },
  polyMultiply: {
    title: 'Multiplying polynomials in a table',
    subtitle: 'Each diagonal collects one power of x',
    formula: '$(pq)_k=\\sum_{i+j=k}a_ib_j$',
    params: [S('a', 'a₁', -3, 3, 1, 2, 'p = 1 + a₁x + x²', {color: 'a'}), S('b', 'b₁', -3, 3, 1, -1, 'q = 2 + b₁x + 3x²', {color: 'b'}), S('k', 'k', 0, 4, 1, 2, 'look at one power'), {key: 'm', label: 'coefficients', default: 0, options: [{value: 0, label: 'whole numbers'}, {value: 2, label: 'modulo 2'}, {value: 3, label: 'modulo 3'}, {value: 6, label: 'modulo 6'}]}],
    compute({a, b, k, m}) {
      const f = (x) => (m ? mod(x, m) : x);
      const [p, q] = [[1, a, 1].map(f), [2, b, 3].map(f)];
      const c = range(5).map((s) => f(p.reduce((t, x, i) => t + (q[s - i] ?? 0) * x, 0)));
      const pw = ['1', 'x', 'x²'];
      return {
        panels: [blank('p down the side, q along the top', [-1.5, 3.2], [-3.3, 1.3], [p.map((x, i) => T([-0.65, -i - 0.5], plain(`${num(x)}·${pw[i]}`), {c: 'a', size: 16})), q.map((y, j) => T([j + 0.5, 0.5], plain(`${num(y)}·${pw[j]}`), {c: 'b', size: 16})), p.map((x, i) => q.map((y, j) => [cell(j, -i - 1, 1, 1, i + j === k ? 'd' : tone(4 + i + j), i + j === k ? 0.5 : 0.1), T([j + 0.5, -i - 0.5], plain(num(f(x * y))), {size: 18})]))])],
        stats: [['p', modText(p)], ['q', modText(q)], ['pq', modText(c)], [`coefficient of x${k === 1 ? '' : sup(k)}`, num(c[k])], ['degree of pq', trim(c).length ? String(trim(c).length - 1) : 'none: pq = 0']],
        note: m === 2 || m === 3 || m === 6 ? `Everything is reduced modulo ${m}.${m === 6 ? ' Modulo 6 there are zero divisors, so the degree of a product can be smaller than the sum of the degrees, for example if both leading numbers were 2 and 3.' : ' Some coefficients become 0.'}` : 'All cells on one diagonal have the same power of x. Their sum is one coefficient of pq.',
      };
    },
  },
  gaussianMod: {
    title: 'Gaussian integers modulo a + bi',
    subtitle: 'Points with the same colour differ by a multiple of a + bi',
    formula: '$\\mathbb Z[i]/(a+bi)\\text{ has }a^2+b^2\\text{ elements}$',
    params: [S('a', 'a', 0, 4, 1, 2), S('b', 'b', 0, 4, 1, 1)],
    compute({a, b}) {
      const g = [a, b];
      const n = a * a + b * b;
      const R = 5;
      const cls = (z) => { if (!n) return z.join(); const q = div(z, g).map((x) => Math.floor(x + 1e-9)); return sub(z, mul(q, g)).map(Math.round).join(); };
      const seen = new Map();
      const order = range(2 * R + 1).flatMap((x) => range(2 * R + 1).map((y) => [x - R, y - R])).sort((p, q) => abs(p) - abs(q));
      order.forEach((z) => { const k = cls(z); if (!seen.has(k)) seen.set(k, seen.size); });
      const sides = n ? range(13).flatMap((i) => [[mul([i - 6, -9], g), mul([i - 6, 9], g)], [mul([-9, i - 6], g), mul([9, i - 6], g)]]) : [];
      return {
        panels: [PO('The Gaussian integers', 4.6, [sides.map((s) => L(s, {c: 'muted', w: 1, o: 0.7})), n ? F([O, g, add(g, mul(g, [0, 1])), mul(g, [0, 1])], 'ink', {fo: 0.08, w: 1.6}) : [], order.map((z) => { const k = seen.get(cls(z)); return D(z, undefined, {c: n > 1 ? tone(k) : 'a', r: k === 0 ? 6 : 4.5, open: n > 12 && k >= 12}); })], {axes: false})],
        stats: [['a² + b²', String(n)], ['residue classes', n ? String(n) : 'infinitely many'], ['quotient is a field', n ? yes(isPrime(n) || (a * b === 0 && isPrime(a + b) && (a + b) % 4 === 3)) : 'no']],
        note: n === 0 ? 'Nothing is identified, because the only multiple of 0 is 0.' : n === 1 ? 'a + bi is a unit, so every number is a multiple of it. Only one class is left.' : `The large dots are the multiples of a + bi: the ideal. They form a square grid. Each square holds one point of each of the ${n} classes.${n > 12 ? ' The colours start to repeat here, so some are drawn as rings.' : ''}`,
      };
    },
  },
  idealsOfZ: {
    title: 'Ideals of the integers',
    subtitle: 'Contained in means: is a multiple of',
    formula: '$(a)+(b)=(\\gcd(a,b)),\\qquad(a)\\cap(b)=(\\operatorname{lcm}(a,b))$',
    params: [{key: 'n', label: 'all ideals that contain', default: 60, options: [12, 30, 36, 60].map((n) => ({value: n, label: `(${n})`}))}, S('a', 'first', 1, 12, 1, 5, '', {color: 'a'}), S('b', 'second', 1, 12, 1, 6, '', {color: 'b'})],
    compute({n, a, b}) {
      const ds = divisors(n);
      const f = factor(n);
      const dir = f.length === 2 ? [[-1, -1], [1, -1]] : [[-1.25, -1], [0, -1], [1.25, -1]];
      const vec = (d) => f.map(([p]) => { let k = 0; while (d % p === 0) { d /= p; k += 1; } return k; });
      const at = (d) => vec(d).reduce((s, k, i) => add(s, scale(dir[i], k)), [0, 0]);
      const H = f.reduce((s, [, k]) => s + k, 0);
      const mx = at(f.reduce((s, [p, k], i) => (dir[i][0] < 0 ? s * p ** k : s), 1))[0];
      const px = at(f.reduce((s, [p, k], i) => (dir[i][0] > 0 ? s * p ** k : s), 1))[0];
      const [x, y] = [ds[(a - 1) % ds.length], ds[(b - 1) % ds.length]];
      const g = gcd(x, y);
      const l = (x * y) / g;
      const col = (d) => (d === x ? 'a' : d === y ? 'b' : d === g || d === l ? 'd' : 'muted');
      return {
        panels: [blank('Larger ideals are higher', [mx - 0.8, px + 0.8], [-H - 0.6, 0.6], [ds.flatMap((d) => f.filter(([p]) => n % (d * p) === 0).map(([p]) => L([at(d), at(d * p)], {c: 'muted', w: 1.2}))), ds.map((d) => node(at(d), d, col(d), [x, y, g, l].includes(d), 13))])],
        stats: [[`(${x}) + (${y})`, `(${g})`], [`(${x}) ∩ (${y})`, `(${l})`], ['maximal ones', f.map(([p]) => `(${p})`).join(', ')]],
        note: 'The sum is the first ideal above both, and the intersection is the first one below both. Directly under (1) stand the maximal ideals. They belong to the prime numbers.',
      };
    },
  },
  fractions: {
    title: 'A fraction is a ray',
    subtitle: 'Pairs (b, a) with b ≠ 0. Two pairs on one line through 0 are the same fraction',
    formula: '$\\frac ab=\\frac cd\\iff ad=bc$',
    params: [S('a', 'a', -5, 5, 1, 2, 'numerator', {color: 'a'}), S('b', 'b', 1, 6, 1, 4, 'denominator', {color: 'b'}), S('c', 'c', -5, 5, 1, 1, 'second numerator'), S('d', 'd', 1, 6, 1, 3, 'second denominator')],
    compute({a, b, c, d}) {
      const same = a * d === b * c;
      const g = gcd(Math.abs(a), b) || 1;
      const s = [a * d + c * b, b * d];
      const h = gcd(Math.abs(s[0]), s[1]);
      const ray = (p, q, col) => [L([O, [9, (9 * p) / q]], {c: col, w: 2}), D([1, p / q], undefined, {c: col, r: 5, open: true})];
      return {
        panels: [P('Pairs of whole numbers', [-0.7, 7.3], [-4.6, 4.6], [L([[1, -9], [1, 9]], {c: 'muted', w: 1.4, dash: 1}), range(7).flatMap((x) => range(9).map((y) => D([x + 1, y - 4], undefined, {c: a * (x + 1) === b * (y - 4) ? 'a' : c * (x + 1) === d * (y - 4) ? 'c' : 'muted', r: a * (x + 1) === b * (y - 4) || c * (x + 1) === d * (y - 4) ? 5.5 : 2.2}))), ray(a, b, 'a'), same ? [] : ray(c, d, 'c')])],
        stats: [['a/b in lowest terms', `${num(a / g)}/${b / g}`], ['equal', yes(same)], ['sum', `${num(s[0])}/${s[1]} = ${num(s[0] / h)}/${s[1] / h}`]],
        note: 'All pairs on one ray name the same fraction. The ray crosses the dashed line at the height a/b. The same construction makes fractions of polynomials, or of any ring without zero divisors.',
      };
    },
  },
  crt: {
    title: 'The Chinese remainder theorem',
    subtitle: 'Count 0, 1, 2, … and write each number into the cell of its two remainders',
    formula: '$\\mathbb Z/mn\\;\\cong\\;\\mathbb Z/m\\times\\mathbb Z/n\\quad\\text{if }\\gcd(m,n)=1$',
    params: [S('m', 'm', 2, 8, 1, 4, 'rows'), S('n', 'n', 2, 9, 1, 5, 'columns'), S('x', 'x', 0, 71, 1, 13, 'count up to here')],
    compute({m, n, x}) {
      const k = Math.min(x, m * n - 1);
      const g = gcd(m, n);
      const at = new Map();
      range(k + 1).forEach((i) => at.set(`${i % m},${i % n}`, i));
      const size = Math.min(17, 150 / m);
      return {
        panels: [blank(`Remainders modulo ${m} (down) and ${n} (across)`, [-0.8, n + 0.1], [-m - 0.1, 0.8], [range(m).map((i) => T([-0.4, -i - 0.5], plain(i), {c: 'a', size: 14})), range(n).map((j) => T([j + 0.5, 0.4], plain(j), {c: 'b', size: 14})), range(m).map((i) => range(n).map((j) => { const v = at.get(`${i},${j}`); return [cell(j, -i - 1, 1, 1, v === k ? 'd' : v === undefined ? 'ink' : 'c', v === k ? 0.7 : v === undefined ? 0.02 : 0.15), v === undefined ? [] : T([j + 0.5, -i - 0.5], plain(v), {size})]; }))])],
        stats: [['x', String(k)], ['remainders', `${k % m} and ${k % n}`], ['gcd(m, n)', String(g)], ['cells that can be reached', `${(m * n) / g} of ${m * n}`]],
        note: g === 1 ? 'm and n have no common divisor. The walk visits every cell exactly once before it returns to the start. So each pair of remainders belongs to exactly one number below mn.' : 'm and n have a common divisor. The walk comes back too early and visits old cells again. Some pairs of remainders are impossible.',
      };
    },
  },
  gaussDivision: {
    title: 'Division in the Gaussian integers',
    subtitle: 'The multiples of b form a square grid. Take the corner nearest to a',
    formula: '$a=qb+r,\\qquad|r|<|b|$',
    params: [S('x', 'a: real part', -8, 8, 1, 7, '', {color: 'a'}), S('y', 'a: imaginary part', -8, 8, 1, 3, '', {color: 'a'}), S('u', 'b: real part', -4, 4, 1, 2, '', {color: 'b'}), S('v', 'b: imaginary part', -4, 4, 1, 1, '', {color: 'b'})],
    compute({x, y, u, v}) {
      const [a, b] = [[x, y], [u, v]];
      const n = u * u + v * v;
      const q = n ? div(a, b).map(Math.round) : O;
      const qb = mul(q, b);
      const r = sub(a, qb);
      return {
        panels: [PO('The Gaussian integers', 9.5, [n ? range(31).flatMap((i) => range(31).map((j) => D(mul([i - 15, j - 15], b), undefined, {c: 'b', r: 2.6}))).filter((d) => Math.max(...d.z.map(Math.abs)) < 9.5) : [], n ? F(range(48).map((i) => add(qb, scale([Math.cos((i * Math.PI) / 24), Math.sin((i * Math.PI) / 24)], Math.sqrt(n)))), 'c', {fo: 0.1, w: 1}) : [], A(O, b, {c: 'b', w: 2}), A(qb, a, {c: 'c', w: 2.4}), D(qb, 'qb', {c: 'b', r: 5}), D(a, 'a', {c: 'a', r: 5.5})], {imaginary: true})],
        stats: [['a', gi(a)], ['b', gi(b)], ['q', n ? gi(q) : '–'], ['r', n ? gi(r) : '–'], ['N(r) < N(b)', n ? `${r[0] ** 2 + r[1] ** 2} < ${n}` : '–']],
        note: n ? 'a is never farther from a corner than half a diagonal of a square, and this is less than |b|. So the remainder is smaller than b, and the Euclidean algorithm works here too.' : 'Division by 0 is not possible. Change b.',
      };
    },
  },
  idealShape: {
    title: 'An ideal that is not principal',
    subtitle: 'In ℤ[√−5], compare the multiples of one number with the ideal (2, 1 + √−5)',
    params: [{key: 'k', label: 'ideal', default: 0, options: opts('(2, 1 + √−5)', '(2)', '(1 + √−5)', '(1)')}],
    compute({k}) {
      const pts = range(21).flatMap((x) => range(11).map((y) => [x - 10, y - 5]));
      const has = [([x, y]) => mod(x + y, 2) === 0, ([x, y]) => mod(x, 2) === 0 && mod(y, 2) === 0, ([x, y]) => mod(x - y, 6) === 0, () => true][k];
      const z = ([x, y]) => [x, y * SQ5];
      const cellPts = [[[0, 0], [2, 0], [3, 1], [1, 1]], [[0, 0], [2, 0], [2, 2], [0, 2]], [[0, 0], [1, 1], [-4, 2], [-5, 1]], [[0, 0], [1, 0], [1, 1], [0, 1]]][k].map(z);
      return {
        panels: [PO('The ring ℤ[√−5] in the complex plane', 6.2, [F(cellPts, k ? 'a' : 'b', {fo: 0.2, w: 1.8}), pts.map((p) => D(z(p), undefined, {c: has(p) ? (k ? 'a' : 'b') : 'muted', r: has(p) ? 5 : 2}))], {imaginary: true})],
        stats: [['classes in the quotient', ['2', '4', '6', '1'][k]], ['sides of the smallest cell', ['2 and √6', '2 and 2√5', '√6 and √30', '1 and √5'][k]], ['principal', yes(k > 0)]],
        note: k ? 'Multiplying by one number turns and stretches the whole ring. So the cell of a principal ideal is always a copy of the 1 by √5 rectangle, turned and enlarged.' : 'The cell of this ideal is no rectangle of the shape 1 by √5, and no other choice of cell makes it one. So no single number generates this ideal.',
      };
    },
  },
  gaussPrimes: {
    title: 'Primes among the Gaussian integers',
    subtitle: 'Some prime numbers split into two factors, others stay prime',
    formula: '$p=a^2+b^2=(a+bi)(a-bi)\\iff p=2\\text{ or }p\\equiv1\\pmod4$',
    params: [S('k', 'prime number', 1, 17, 1, 6, 'the first, second, third … prime', {color: 'p'})],
    compute({k}) {
      const p = PRIMES[k - 1];
      const a = range(8).find((x) => x && Number.isInteger(Math.sqrt(p - x * x)) && p - x * x > 0);
      const b = a ? Math.sqrt(p - a * a) : 0;
      const prime = ([x, y]) => (x && y ? isPrime(x * x + y * y) : isPrime(Math.abs(x + y)) && Math.abs(x + y) % 4 === 3);
      const R = 9;
      const hit = a ? [[a, b], [b, a]].flatMap(([x, y]) => [[x, y], [-x, y], [x, -y], [-x, -y]]) : p <= R ? [[p, 0], [-p, 0], [0, p], [0, -p]] : [];
      return {
        panels: [PO('Gaussian primes', R + 0.6, [range(2 * R + 1).flatMap((x) => range(2 * R + 1).map((y) => [x - R, y - R])).filter(prime).map((z) => F([[-0.45, -0.45], [0.45, -0.45], [0.45, 0.45], [-0.45, 0.45]].map((d) => add(z, d)), 'a', {fo: 0.35, w: 0.6})), L(range(73).map((i) => scale([Math.cos((i * Math.PI) / 36), Math.sin((i * Math.PI) / 36)], Math.sqrt(p))), {c: 'p', w: 1.4, dash: 1}), hit.map((z) => D(z, undefined, {c: 'b', r: 5}))], {imaginary: true})],
        stats: [['p', String(p)], ['p modulo 4', String(p % 4)], ['factors', a ? `${p} = (${gi([Math.max(a, b), Math.min(a, b)])})(${gi([Math.max(a, b), -Math.min(a, b)])})` : 'stays prime'], ['sum of two squares', a ? `${Math.min(a, b) ** 2} + ${Math.max(a, b) ** 2}` : 'impossible']],
        note: a ? 'The dashed circle of radius √p passes through Gaussian integers. Each of them is a factor of p.' : 'The circle of radius √p misses all Gaussian integers. So p cannot be split, and it is not a sum of two squares.',
      };
    },
  },
  polyDivide: {
    title: 'Long division modulo p',
    subtitle: 'Divide by x² + bx + c. Each row removes the highest power',
    formula: '$f=qg+r,\\qquad\\deg r<\\deg g$',
    params: [{key: 'p', label: 'p', default: 5, options: [2, 3, 5, 7].map((value) => ({value, label: String(value)}))}, S('b', 'b', 0, 6, 1, 1), S('c', 'c', 0, 6, 1, 2), S('s', 'step', 0, 3, 1, 3, 'one row after the other', {color: 'ink'})],
    compute({p, b, c, s}) {
      const f = [1, 3, 0, 2, 1].map((x) => x % p);
      const g = [c % p, b % p, 1];
      const {q, r, rows} = divideMod(f, g, p);
      const pw = ['x⁴', 'x³', 'x²', 'x', '1'];
      return {
        panels: [blank('Coefficients, highest power first', [-1.6, 5.2], [-4.3, 1.1], [pw.map((t, j) => T([j + 0.5, 0.55], plain(t), {size: 15, c: 'muted'})), rows.slice(0, s + 1).map((row, i) => [T([-0.8, -i - 0.5], plain(i ? `−${q[3 - i]}·${['', 'x²', 'x', '1'][i]}·g` : 'f'), {size: 14, c: i ? 'b' : 'a'}), [...row].reverse().map((v, j) => [cell(j, -i - 1, 1, 1, i === 3 ? 'c' : j < i ? 'ink' : 'a', j < i ? 0.02 : 0.2), T([j + 0.5, -i - 0.5], plain(v), {size: 18, o: j < i ? 0.35 : 1})])])])],
        stats: [['f', modText(f)], ['g', modText(g)], ['q', modText(q)], ['r', modText(r)]],
        note: 'It works as in school, but all numbers are reduced modulo p. Every number except 0 has an inverse, because p is prime. So you can always remove the leading term.',
      };
    },
  },
  eisenstein: {
    title: 'Two tests for “cannot be factored”',
    subtitle: 'The polynomial x⁴ + a₃x³ + a₂x² + a₁x + a₀',
    params: [S('a3', 'a₃', -12, 12, 1, 6, '', {color: 'a'}), S('a2', 'a₂', -12, 12, 1, 0, '', {color: 'a'}), S('a1', 'a₁', -12, 12, 1, -4, '', {color: 'a'}), S('a0', 'a₀', -12, 12, 1, 10, '', {color: 'a'}), {key: 'p', label: 'p', default: 2, options: [2, 3, 5, 7].map((value) => ({value, label: String(value)}))}],
    compute({a3, a2, a1, a0, p}) {
      const c = [a0, a1, a2, a3, 1];
      const div1 = c.slice(0, 4).every((x) => x % p === 0);
      const eis = div1 && a0 % (p * p) !== 0;
      const f = c.map((x) => mod(x, p));
      const hit = range(p).flatMap((x) => [[0, 0, 0]].map(() => x)).filter((x) => mod(f.reduce((s, a, k) => s + a * x ** k, 0), p) === 0);
      const quad = range(p * p).map((i) => [i % p, Math.floor(i / p), 1]).find((g) => divideMod(f, g, p).r.every((x) => x === 0));
      const irr = !hit.length && !quad;
      const rational = divisors(Math.abs(a0) || 1).flatMap((d) => [d, -d]).filter((x) => a0 === 0 || c.reduce((s, a, k) => s + a * x ** k, 0) === 0);
      return {
        panels: [blank('Coefficients: divisible by p in green', [-0.3, 5.3], [-2.6, 1.6], [...c].reverse().map((x, i) => { const good = i && x % p === 0; const last = i === 4 && x % (p * p) === 0; return [cell(i + 0.05, -1, 0.9, 1, i === 0 ? 'ink' : last ? 'b' : good ? 'c' : 'b', i === 0 ? 0.06 : good && !last ? 0.45 : 0.4), T([i + 0.5, -0.5], plain(num(x)), {size: 20}), T([i + 0.5, 0.5], plain(['x⁴', 'x³', 'x²', 'x', '1'][i]), {size: 15, c: 'muted'}), T([i + 0.5, -1.7], plain(`≡ ${mod(x, p)}`), {size: 15, c: 'muted'})]; }))],
        stats: [['Eisenstein test for p', eis ? 'passed: irreducible' : 'says nothing'], ['factors modulo p', irr ? 'none: irreducible' : hit.length ? `has the zero ${hit[0]}` : `x² + ${quad[1]}x + ${quad[0]}`.replace(' + 0x', '').replace(/ \+ 0$/, '').replace('1x', 'x')], ['whole-number zeros', rational.length ? (a0 === 0 ? '0' : rational.map((x) => num(x)).join(', ')) : 'none']],
        note: eis ? `All lower coefficients are divisible by ${p}, and the last one is not divisible by ${p * p}. So the polynomial cannot be factored over ℚ.` : irr ? 'Modulo p it has no factors. A factorization over ℤ would give one modulo p. So the polynomial is irreducible over ℚ.' : 'Neither test decides with this p. Another prime may still do it. A failed test never proves that the polynomial can be factored.',
      };
    },
  },
  groebner: {
    title: 'Solving equations with a Gröbner basis',
    subtitle: 'Two curves, and the monomials that remain after reduction',
    params: [{key: 'k', label: 'system', default: 0, options: CURVES.map((c, value) => ({value, label: c.name}))}],
    compute({k}) {
      const X = CURVES[k];
      const under = ([i, j]) => !X.lead.some(([a, b]) => i >= a && j >= b);
      const left = range(36).map((n) => [n % 6, Math.floor(n / 6)]).filter(under);
      return {
        panels: [PO('The two curves', 3.4, [contour(X.f, [-3.4, 3.4], [-3.4, 3.4], [0], 60, {c: 'a', w: 2.4}), contour(X.g, [-3.4, 3.4], [-3.4, 3.4], [0], 60, {c: 'b', w: 2.4})]), P('Monomials xⁱyʲ', [-0.6, 5.2], [-0.6, 5.2], [X.lead.map(([a, b]) => F([[a, b], [9, b], [9, 9], [a, 9]].map(([x, y]) => [x - 0.5, y - 0.5]), 'muted', {fo: 0.22, w: 0})), range(36).map((n) => D([n % 6, Math.floor(n / 6)], undefined, {c: under([n % 6, Math.floor(n / 6)]) ? 'c' : 'muted', r: under([n % 6, Math.floor(n / 6)]) ? 6 : 2.5})), X.lead.map((z) => D(z, undefined, {c: 'b', r: 6}))])],
        stats: [['Gröbner basis', X.basis], ['leading terms (orange)', X.lead.map(([a, b]) => `${a ? `x${a > 1 ? sup(a) : ''}` : ''}${b ? `y${b > 1 ? sup(b) : ''}` : ''}`).join(', ')], ['monomials left (green)', String(left.length)], ['solutions over ℂ', String(left.length)]],
        note: X.say,
      };
    },
  },
};
export {clamp, low, PRIMES, trim, factorText};

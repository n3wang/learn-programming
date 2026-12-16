/** Chapters 10–12: modules, tensor products, exact sequences, vector spaces over 𝔽ₚ, normal forms. */
import {add, mul, scale, range, pol, rad, O} from '../complexExplorer/cx';
import {L, A, D, T, F, P, PO, S, DEG} from '../complexExplorer/draw';
import {v3} from '../complexExplorer/geom';
import {gcd, mod, low, sup} from '../groupExplorer/groups';
import {tone, plain, yes, cell, link} from '../groupExplorer/shapes';
import {blank, opts, matrixAt, num, cols, mv, mm, rot, arrow, cam3, arrow3, det2, vt, sumText} from '../linearExplorer/lin';

/** Smith normal form of a 2×2 whole-number matrix: d₁ | d₂ (0 allowed). */
const smith = (M) => {
  const g = M.flat().reduce((a, b) => gcd(Math.abs(a), Math.abs(b)), 0);
  return g ? [g, Math.abs(det2(M)) / g] : [0, 0];
};
const groupName = (ds) => {
  const t = ds.filter((d) => d !== 1);
  return t.length ? t.map((d) => (d ? `ℤ/${d}` : 'ℤ')).join(' × ') : '0';
};
const XMAPS = [
  {name: 'a quarter turn', M: rot(Math.PI / 2), p: 'x² + 1', sub: 'none except 0 and V'},
  {name: 'a third of a turn', M: rot((2 * Math.PI) / 3), p: 'x² + x + 1', sub: 'none except 0 and V'},
  {name: 'a shear', M: [[1, 1], [0, 1]], p: '(x − 1)²', sub: 'one line'},
  {name: 'a stretch', M: [[1.5, 0], [0, 0.6]], p: '(x − 1.5)(x − 0.6)', sub: 'two lines'},
];
const SEQ = [
  {name: '0 → ℤ/2 → ℤ/4 → ℤ/2 → 0', mid: [0, 1, 2, 3], f: [0, 2], g: [0, 1, 0, 1], split: 0, say: 'The middle group ℤ/4 has only one element of order 2. So no copy of the right-hand ℤ/2 sits inside it, and the sequence does not split.'},
  {name: '0 → ℤ/2 → ℤ/2 × ℤ/2 → ℤ/2 → 0', mid: ['(0,0)', '(1,0)', '(0,1)', '(1,1)'], f: [0, 1], g: [0, 0, 1, 1], split: 1, say: 'Send 1 back to (0,1). This map is a homomorphism, so the sequence splits. The middle is the direct sum of the two ends.'},
];
const mat = (c) => c.map((_, i) => c.map((__, j) => (j === c.length - 1 ? -c[i] : i === j + 1 ? 1 : 0)));
const FORMS = [
  {name: '(x − 1)(x² + 1)', parts: [[1, -1, 1]], say: 'One block. The polynomial x³ − x² + x − 1 is both the minimal and the characteristic polynomial.'},
  {name: 'x² + 1, twice', parts: [[1, 0], [1, 0]], say: 'Two equal blocks. The minimal polynomial is x² + 1, and the characteristic polynomial is its square. Over ℚ there are no eigenvalues, but the form exists without them.'},
  {name: 'x − 2, then (x − 2)²', parts: [[-2], [4, -4]], say: 'The smaller polynomial divides the larger one. Over ℚ this operator also has a Jordan form, with blocks of size 1 and 2.'},
  {name: 'x⁴ − 1', parts: [[-1, 0, 0, 0]], say: 'One block of size 4. It moves four basis vectors round in a circle.'},
];
const cpoly = (c) => sumText([[1, `x${c.length > 1 ? sup(c.length) : ''}`], ...c.map((a, k) => [a, k ? `x${k > 1 ? sup(k) : ''}` : '']).reverse()]);

export const A10 = {
  xModule: {
    title: 'A polynomial acts on arrows',
    subtitle: 'Let x stand for a linear map T. Then each polynomial can be multiplied with a vector',
    formula: '$(a+bx+cx^2)\\cdot v=av+b\\,Tv+c\\,T^2v$',
    params: [{key: 'k', label: 'x acts as', default: 0, options: XMAPS.map((m, value) => ({value, label: m.name}))}, S('a', 'a', -2, 2, 0.1, 1, '', {color: 'a'}), S('b', 'b', -2, 2, 0.1, 1.5, '', {color: 'b'}), S('c', 'c', -2, 2, 0.1, 0.5, '', {color: 'c'})],
    compute({k, a, b, c}) {
      const X = XMAPS[k];
      const v = [1.3, 0.5];
      const w = mv(X.M, v);
      const u = mv(X.M, w);
      const [p, q] = [scale(v, a), add(scale(v, a), scale(w, b))];
      const r = add(q, scale(u, c));
      return {
        panels: [PO('V = the plane', 5, [arrow(v, 'v', 'v', {o: 0.5}), arrow(w, 'xv', 'b', {o: 0.4}), arrow(u, 'x²v', 'c', {o: 0.4}), A(O, p, {c: 'a', w: 2}), A(p, q, {c: 'b', w: 2}), A(q, r, {c: 'c', w: 2}), D(r, undefined, {c: 'd', r: 5.5})], {axes: false})],
        stats: [['(a + bx + cx²)·v', vt(r)], ['this polynomial kills everything', X.p], ['submodules', X.sub]],
        note: 'A vector space with a chosen linear map T is the same thing as a module over the polynomials. A submodule is a subspace that T keeps.',
      };
    },
  },
  latticeHom: {
    title: 'A homomorphism from ℤ² to ℤ/n',
    subtitle: 'Colour each point (x, y) by ax + by modulo n',
    formula: '$\\mathbb Z^2/\\ker f\\;\\cong\\;\\operatorname{im}f$',
    params: [S('n', 'n', 2, 12, 1, 6), S('a', 'a', 0, 11, 1, 1), S('b', 'b', 0, 11, 1, 2)],
    compute({n, a, b}) {
      const f = ([x, y]) => mod(a * x + b * y, n);
      const g = gcd(gcd(a, b), n);
      const pts = range(81).map((i) => [(i % 9) - 4, Math.floor(i / 9) - 4]);
      return {
        panels: [PO('The module ℤ²', 4.6, [pts.map((z) => D(z, undefined, {c: f(z) ? tone(f(z)) : 'ink', r: f(z) ? 9 : 10, open: f(z) !== 0})), pts.map((z) => (f(z) ? T(z, plain(f(z)), {size: 12}) : []))], {axes: false})],
        stats: [['f(1, 0), f(0, 1)', `${a % n}, ${b % n}`], ['image', n / g === 1 ? '0' : `${n / g} elements`], ['index of the kernel', String(n / g)], ['onto', yes(g === 1)]],
        note: 'The two values f(1,0) and f(0,1) decide everything, and they can be chosen freely: ℤ² is a free module. The black dots are the kernel. They form a lattice, and its index is the number of elements of the image.',
      };
    },
  },
  tensorCyclic: {
    title: 'ℤ/m ⊗ ℤ/n',
    subtitle: 'The only products that survive are counted by the greatest common divisor',
    formula: '$\\mathbb Z/m\\otimes_{\\mathbb Z}\\mathbb Z/n\\;\\cong\\;\\mathbb Z/\\gcd(m,n)$',
    params: [S('m', 'm', 2, 9, 1, 4), S('n', 'n', 2, 9, 1, 6)],
    compute({m, n}) {
      const g = gcd(m, n);
      return {
        panels: [blank('a ⊗ b = ab·(1 ⊗ 1)', [-1.1, n + 0.1], [-m - 0.1, 1.1], [range(m).map((i) => T([-0.5, -i - 0.5], plain(i), {c: 'a', size: 15})), range(n).map((j) => T([j + 0.5, 0.5], plain(j), {c: 'b', size: 15})), range(m).map((i) => range(n).map((j) => { const v = (i * j) % g; return [cell(j, -i - 1, 1, 1, v ? tone(v - 1) : 'ink', v ? 0.45 : 0.03), T([j + 0.5, -i - 0.5], plain(v), {size: 15})]; }))])],
        stats: [['gcd(m, n)', String(g)], ['elements of the tensor product', String(g)], ['m·(1 ⊗ 1)', '(m·1) ⊗ 1 = 0'], ['n·(1 ⊗ 1)', '1 ⊗ (n·1) = 0']],
        note: g === 1 ? 'Both m and n kill 1 ⊗ 1. Because m and n have no common divisor, 1 kills it too. So the tensor product of two modules that are not 0 can be 0.' : `Both m and n kill 1 ⊗ 1, so ${g} kills it. Nothing smaller does. Each entry of the table is ab modulo ${g}.`,
      };
    },
  },
  exactSequence: {
    title: 'A short exact sequence',
    subtitle: 'What comes in from the left is exactly what dies on the right',
    formula: '$0\\to A\\xrightarrow{\\ \\psi\\ }B\\xrightarrow{\\ \\varphi\\ }C\\to0,\\qquad\\operatorname{im}\\psi=\\ker\\varphi$',
    params: [{key: 'k', label: 'sequence', default: 0, options: SEQ.map((s, value) => ({value, label: value ? 'B = ℤ/2 × ℤ/2' : 'B = ℤ/4'}))}, {key: 'm', label: 'show', default: 0, options: opts('the maps', 'try to go back')}],
    compute({k, m}) {
      const X = SEQ[k];
      const yb = (i) => 2.4 - 1.6 * i;
      const ya = (i) => 0.8 - 1.6 * i;
      const col = (x, c, n, y, names, title) => [F([[x - 0.75, 3.2], [x + 0.75, 3.2], [x + 0.75, -3.2], [x - 0.75, -3.2]], c, {fo: 0.07, w: 1}), T([x, 3.6], title, {size: 17, c}), range(n).map((i) => D([x, y(i)], undefined, {c, r: 5})), range(n).map((i) => T([x, y(i) + 0.42], plain(names[i]), {size: 14}))];
      const back = k ? [0, 2] : [0, 1];
      return {
        panels: [blank(X.name, [-4.4, 4.4], [-3.5, 4], [m ? [] : X.f.map((b, i) => link([-3.1, ya(i)], [0, yb(b)], {c: 'a', w: 2})), X.mid.map((_, i) => link([0, yb(i)], [3.1, ya(X.g[i])], {c: X.g[i] ? 'muted' : 'd', w: 2, o: m ? 0.3 : 1})), m ? back.map((b, i) => link([3.1, ya(i)], [0, yb(b)], {c: k ? 'c' : 'b', w: 2.6, dash: 1})) : [], col(-3.1, 'a', 2, ya, [0, 1], 'A'), col(0, 'ink', 4, yb, X.mid, 'B'), col(3.1, 'c', 2, ya, [0, 1], 'C')])],
        stats: [['|B| = |A| · |C|', '4 = 2 · 2'], ['exact at B', 'yes'], ['splits', yes(X.split)]],
        note: m ? X.say + (k ? '' : ' The dashed try sends 1 to 1. But 1 + 1 = 0 on the right, and 1 + 1 = 2 in the middle.') : 'The blue arrows hit exactly the elements whose purple arrows go to 0. The first map is injective, and the second one is surjective.',
      };
    },
  },
  finitePlane: {
    title: 'A plane with finitely many points',
    subtitle: 'Vectors with entries in 𝔽ₚ. All multiples of v form a line',
    formula: '$|\\mathbb F_p^2|=p^2,\\qquad\\text{number of lines through }0=p+1$',
    params: [{key: 'p', label: 'p', default: 5, options: [2, 3, 5, 7].map((value) => ({value, label: String(value)}))}, S('x', 'v: first entry', 0, 6, 1, 1, '', {color: 'v'}), S('y', 'v: second entry', 0, 6, 1, 2, '', {color: 'v'}), {key: 'm', label: 'apply', default: 0, options: opts('nothing', 'the shear (x + y, y)')}],
    compute({p, x, y, m}) {
      const v = [x % p, y % p];
      const M = m ? [[1, 1], [0, 1]] : [[1, 0], [0, 1]];
      const w = mv(M, v).map((c) => c % p);
      const zero = w.every((c) => c === 0);
      const on = new Set(range(p).map((k) => w.map((c) => (c * k) % p).join()));
      const lines = range(p + 1).map((i) => (i < p ? [1, i] : [0, 1]));
      const idx = (z) => (z[0] || z[1] ? lines.findIndex((l) => mod(l[0] * z[1] - l[1] * z[0], p) === 0) : -1);
      return {
        panels: [blank(`The ${p * p} points of 𝔽ₚ²`, [-0.8, p - 0.2], [-0.8, p - 0.2], range(p * p).map((i) => { const z = [i % p, Math.floor(i / p)]; const k = idx(z); return [cell(z[0] - 0.46, z[1] - 0.46, 0.92, 0.92, k < 0 ? 'ink' : tone(k), k < 0 ? 0.25 : on.has(z.join()) ? 0.6 : 0.12), on.has(z.join()) && !zero ? D(z, undefined, {c: 'v', r: 5}) : [], T([z[0], z[1] - 0.28], plain(`${z[0]}${z[1]}`), {size: p > 5 ? 10 : 12, c: 'muted'})]; }))],
        stats: [['v', `(${w.join(', ')})`], ['points on its line', zero ? '1 (v = 0)' : String(p)], ['lines through 0', String(p + 1)], ['invertible 2×2 matrices', `(${p * p} − 1)(${p * p} − ${p}) = ${(p * p - 1) * (p * p - p)}`]],
        note: 'Every line through 0 has p points, and two lines share only the point 0. Each colour is one line. For the first column of an invertible matrix you can take any vector except 0, and for the second any vector outside the line of the first.',
      };
    },
  },
  wedge: {
    title: 'u ∧ v is an area with three shadows',
    subtitle: 'The coordinates of u ∧ v are the signed areas of the shadows on the walls',
    formula: '$u\\wedge v=a\\,e_1\\wedge e_2+b\\,e_1\\wedge e_3+c\\,e_2\\wedge e_3$',
    params: [S('h', 'height of u', 0, 2, 0.1, 0.8, '', {color: 'u'}), S('t', 'turn v', 0, 360, 5, 80, '', {...DEG, color: 'v'}), S('k', 'k', -1.5, 1.5, 0.1, 0, 'adds k·u to v'), S('view', 'view', 0, 360, 2, 40, 'walk around it', DEG)],
    compute({h, t, k, view}) {
      const cam = cam3(view, 24);
      const u = [1.4, 0.3, h];
      const g = pol(1.2, rad(t));
      const v = v3.add([g[0], g[1], 0.6], v3.scale(u, k));
      const B = -1.9;
      const quad = (f, c, o) => F([[0, 0, 0], u, v3.add(u, v), v].map((z) => cam.at(...f(z))), c, o);
      const wall = [(z) => [z[0], z[1], B], (z) => [z[0], B, z[2]], (z) => [B, z[1], z[2]]];
      const a = [u[0] * v[1] - u[1] * v[0], u[0] * v[2] - u[2] * v[0], u[1] * v[2] - u[2] * v[1]];
      const room = [[[-1.9, -1.9, B], [2.4, -1.9, B], [2.4, 2.4, B], [-1.9, 2.4, B]], [[-1.9, B, -1.9], [2.4, B, -1.9], [2.4, B, 2.4], [-1.9, B, 2.4]], [[B, -1.9, -1.9], [B, 2.4, -1.9], [B, 2.4, 2.4], [B, -1.9, 2.4]]];
      return {
        panels: [blank('A parallelogram in a room', [-3.5, 3.5], [-3.3, 3.5], [room.map((r) => F(r.map((z) => cam.at(...z)), 'muted', {fo: 0.06, w: 0.8})), wall.map((f, i) => quad(f, tone(i), {fo: 0.3, w: 1})), quad((z) => z, 'd', {fo: 0.35, w: 1.8}), arrow3(cam, u, 'u', 'u'), arrow3(cam, v, k ? 'v + ku' : 'v', 'v')])],
        stats: [['e₁ ∧ e₂ (blue)', num(a[0])], ['e₁ ∧ e₃ (orange)', num(a[1])], ['e₂ ∧ e₃ (green)', num(a[2])], ['area', num(Math.hypot(...a))]],
        note: 'Change k: the parallelogram changes its shape, but the three numbers stay. So u ∧ (v + ku) = u ∧ v, because u ∧ u = 0. The squares of the three shadow areas add up to the square of the area.',
      };
    },
  },
  smith: {
    title: 'A lattice and what is left of ℤ²',
    subtitle: 'Relations u = 0 and v = 0. Points of one colour become equal',
    formula: '$\\mathbb Z^2/\\langle u,v\\rangle\\;\\cong\\;\\mathbb Z/d_1\\times\\mathbb Z/d_2,\\qquad d_1\\mid d_2$',
    params: [S('a', 'u: first entry', -4, 4, 1, 2, '', {color: 'u'}), S('b', 'u: second entry', -4, 4, 1, 0, '', {color: 'u'}), S('c', 'v: first entry', -4, 4, 1, 1, '', {color: 'v'}), S('d', 'v: second entry', -4, 4, 1, 3, '', {color: 'v'})],
    compute({a, b, c, d}) {
      const [u, v] = [[a, b], [c, d]];
      const M = cols(u, v);
      const n = Math.abs(det2(M));
      const [p, q] = smith(M);
      const R = 5;
      const pts = range((2 * R + 1) ** 2).map((i) => [(i % (2 * R + 1)) - R, Math.floor(i / (2 * R + 1)) - R]);
      const key = (z) => {
        if (!n) return null;
        // z = s·u + t·v; drop the whole parts
        const s = mod(z[0] * d - z[1] * c, n);
        const t = mod(z[1] * a - z[0] * b, n);
        return det2(M) > 0 ? `${s},${t}` : `${mod(-s, n)},${mod(-t, n)}`;
      };
      const seen = new Map();
      [...pts].sort((x, y) => Math.hypot(...x) - Math.hypot(...y)).forEach((z) => { const k = key(z); if (!seen.has(k)) seen.set(k, seen.size); });
      const inLat = (z) => (n ? seen.get(key(z)) === 0 : range(21).some((i) => range(21).some((j) => (i - 10) * a + (j - 10) * c === z[0] && (i - 10) * b + (j - 10) * d === z[1])));
      return {
        panels: [PO('ℤ² and the lattice of relations', R + 0.6, [n ? F([O, u, add(u, v), v], 'd', {fo: 0.12, w: 1}) : [], pts.map((z) => D(z, undefined, inLat(z) ? {c: 'ink', r: 6} : {c: n ? tone(seen.get(key(z)) - 1) : 'muted', r: 3.6})), arrow(u, 'u', 'u'), arrow(v, 'v', 'v')], {axes: false})],
        stats: [['area of the cell', String(n)], ['d₁ = gcd of all entries', String(p)], ['d₂ = area / d₁', String(q)], ['quotient', groupName([p, q])]],
        note: n === 0 ? 'The relations do not fill the plane. A free part ℤ is left.' : p === 1 ? (n === 1 ? 'The two relations generate all of ℤ². Nothing is left.' : `The quotient is cyclic with ${n} elements, because the entries have no common divisor.`) : `The quotient has ${n} elements, but it is not cyclic: ${p} divides everything.`,
      };
    },
  },
  companion: {
    title: 'Blocks that need no eigenvalues',
    subtitle: 'Each block belongs to one polynomial and moves its basis vectors along',
    params: [{key: 'k', label: 'invariant factors', default: 0, options: FORMS.map((f, value) => ({value, label: f.name}))}],
    compute({k}) {
      const X = FORMS[k];
      const n = X.parts.reduce((s, c) => s + c.length, 0);
      const M = range(n).map(() => range(n).map(() => 0));
      const which = [];
      X.parts.forEach((c, b) => { const s = which.length; mat(c).forEach((r, i) => r.forEach((x, j) => { M[s + i][s + j] = x; })); c.forEach(() => which.push(b)); });
      let top = 0;
      const chains = X.parts.map((c, b) => { const y = -0.9 - 1.7 * b; const s = top; top += c.length; return c.map((_, i) => [D([i * 1.2, y], undefined, {c: tone(b), r: 7}), T([i * 1.2, y + 0.45], plain(`e${low(s + i + 1)}`), {size: 14}), i ? link([i * 1.2 - 1.1, y], [i * 1.2 - 0.1, y], {c: tone(b), w: 2}) : [], i === c.length - 1 ? T([i * 1.2 + 0.35, y], '↩', {size: 18, c: tone(b)}) : []]); });
      return {
        panels: [blank('Rational canonical form', [-0.4, n + 0.4], [-n - 0.4, 0.4], [matrixAt(M, 0, 0, {size: 20, paint: (i, j) => (which[i] === which[j] ? [tone(which[i]), 0.28] : ['ink', 0.02])})]), blank('What T does', [-0.8, 4.4], [-4, 0.6], chains)],
        stats: [...X.parts.map((c, i) => [`block ${i + 1}`, cpoly(c)]), ['minimal polynomial', cpoly(X.parts[X.parts.length - 1])]],
        note: `T sends each basis vector to the next one, and the last one to a mix given by the polynomial. ${X.say}`,
      };
    },
  },
};
export {mm, mul, L, P};

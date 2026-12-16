/** Chapters 8 and 9: generalized eigenvectors, Jordan form, trace, forms, determinants, tensors. */
import {add, scale, range, rad, pol, O} from '../complexExplorer/cx';
import {L, D, T, F, PO, S, CIR, DEG} from '../complexExplorer/draw';
import {v3, clamp, field} from '../complexExplorer/geom';
import {allPerms, parity} from '../groupExplorer/groups';
import {yes, cell, tone, plain} from '../groupExplorer/shapes';
import {num, vt, sumText, opts, arrow, net, cols, det2, mv, mm, mpow, eye, tileOf, through, dashTo, matrixAt, blank, cam3, axes3, arrow3, plane3, line3, box3, rank, ring, SQUARE} from './lin';

const SHAPES = [[4], [3, 1], [2, 2], [2, 1, 1], [1, 1, 1, 1]];
const block = (sizes, l) => {
  const n = sizes.reduce((a, b) => a + b, 0);
  const ends = new Set(sizes.reduce((s, x) => [...s, s[s.length - 1] + x], [0]));
  return range(n).map((i) => range(n).map((j) => (i === j ? l : j === i + 1 && !ends.has(j) ? 1 : 0)));
};
const SUBS = '₁₂₃₄';
const PERMS = allPerms(3).sort((a, b) => parity(a) - parity(b));
/** e^{tM} for a 2×2 matrix by a long power series with halving. */
const expm = (M, t) => {
  const X = M.map((r) => r.map((x) => (x * t) / 64));
  let term = eye(2);
  let sum = eye(2);
  for (let k = 1; k < 10; k++) {
    term = mm(term, X).map((r) => r.map((x) => x / k));
    sum = sum.map((r, i) => r.map((x, j) => x + term[i][j]));
  }
  return range(6).reduce((A) => mm(A, A), sum);
};

export const L8 = {
  nilpotent: {
    title: 'Vectors that die step by step',
    subtitle: 'Each application of N pushes the list one place to the left',
    formula: '$N e_1=0,\\quad N e_2=e_1,\\quad N e_3=e_2,\\quad N e_4=e_3$',
    params: [S('k', 'k', 0, 4, 1, 1, 'how often N is applied')],
    compute({k}) {
      const M = mpow(block([4], 0), k);
      return {
        panels: [
          blank('Where each basis vector is now', [-0.8, 4.6], [-0.3, 4.6], range(4).map((i) => {
            const y = 3.6 - i;
            const x = i + 1 - k;
            return [range(5).map((j) => [cell(j - 0.42, y - 0.36, 0.84, 0.72, j ? 'ink' : 'muted', j ? 0.03 : 0.25), i ? [] : T([j, 4.35], j ? `e${SUBS[j - 1]}` : plain('0'), {size: 16, c: 'muted'})]), D([Math.max(x, 0), y], undefined, {c: tone(i), r: 8}), T([4.4, y - 0.36], '', {})];
          })),
          blank(`The matrix of N${'⁰¹²³⁴'[k]}`, [-0.5, 4.5], [-4.4, 0.6], [matrixAt(M, 0, 0, {size: 20, paint: (i, j, v) => (v ? [tone(j), 0.4] : ['ink', 0.02])})]),
        ],
        stats: [['dim null Nᵏ', String(Math.min(k, 4))], ['dim range Nᵏ', String(4 - Math.min(k, 4))], ['Nᵏ = 0', yes(k >= 4)]],
        note: k >= 4 ? 'After 4 steps everything is 0. In a space of dimension n a nilpotent operator is gone after at most n steps.' : 'The null space grows by one dimension each time. Its only eigenvalue is 0, and only e₁ is an eigenvector. The others need more steps.',
      };
    },
  },
  splitting: {
    title: 'Space splits into quiet rooms',
    subtitle: 'T keeps the plane G(λ) and the line G(μ). Each part of v stays in its own room',
    formula: '$V=G(\\lambda,T)\\oplus G(\\mu,T)$',
    params: [S('n', 'n', 0, 6, 1, 1, 'how often T is applied'), S('c', 'c', 0, 1, 0.1, 0.5, 'slide inside the plane'), S('view', 'view', 0, 360, 2, 120, 'walk around it', DEG)],
    compute({n, c, view}) {
      const cam = cam3(view, 24);
      const [p, q, r] = [[1, 0.2, 0], [0, 1, 0.1], [-0.35, 0.2, 1]];
      const [l, m] = [0.8, 1.15];
      const at = (k) => {
        const [x, y] = mv(mpow([[l, c], [0, l]], k), [0.3, 1.5]);
        return {u: v3.add(v3.scale(p, x), v3.scale(q, y)), w: v3.scale(r, 0.9 * m ** k)};
      };
      const {u, w} = at(n);
      const trail = (f) => L(range(n + 1).map((k) => cam.at(...f(at(k)))), {c: 'muted', w: 1.2});
      return {
        panels: [blank('Space', [-2.8, 2.8], [-2.1, 2.9], [plane3(cam, p, q, 'lambda', {r: 2}), line3(cam, r, 'b', 2.5, {w: 3, o: 0.5}), trail((x) => x.u), trail((x) => v3.add(x.u, x.w)), dashTo(cam.at(...u), cam.at(...v3.add(u, w)), {c: 'b'}), dashTo(cam.at(...w), cam.at(...v3.add(u, w)), {c: 'lambda'}), arrow3(cam, u, '', 'lambda'), arrow3(cam, w, '', 'b'), arrow3(cam, v3.add(u, w), n ? 'Tⁿv' : 'v', 'v')])],
        stats: [['λ (plane)', num(l)], ['μ (line)', num(m)], ['ordinary eigenvectors in the plane', c === 0 ? 'all of them' : 'only one line'], ['dim G(λ) + dim G(μ)', '2 + 1 = 3']],
        note: 'In the plane T stretches by λ and also slides when c is not 0. Then the plane has only one line of eigenvectors, but the two rooms together still fill the space. Generalized eigenvectors are always enough.',
      };
    },
  },
  jordanBlocks: {
    title: 'Five operators with the same eigenvalues',
    subtitle: 'All have λ four times on the diagonal. The ones above it tell them apart',
    params: [{key: 'k', label: 'block sizes', default: 1, options: SHAPES.map((s, value) => ({label: s.join(' + '), value}))}, S('j', 'power', 1, 4, 1, 1, 'look at the null space of (T − λI) to this power', {color: 'd'})],
    compute({k, j}) {
      const sz = SHAPES[k];
      const X = block(sz, 'λ');
      const starts = sz.reduce((s, x) => [...s, s[s.length - 1] + x], [0]);
      const which = (i) => starts.findIndex((s, b) => i >= s && i < starts[b + 1]);
      const N0 = block(sz, 0);
      const nul = (p) => 4 - rank(mpow(N0, p));
      return {
        panels: [
          blank('Jordan form', [-0.4, 4.4], [-4.4, 0.4], [matrixAt(X, 0, 0, {size: 20, fmt: (v) => String(v), paint: (a, b) => (which(a) === which(b) ? [tone(which(a)), 0.3] : ['ink', 0.02])})]),
          blank('Chains: T − λI moves one dot to the left', [-0.6, 4.6], [-0.6, 4.4], sz.map((s, b) => range(s).map((i) => [i ? L([[i - 0.2, 3.6 - b], [i - 0.75, 3.6 - b]], {c: tone(b), head: true}) : L([[-0.2, 3.6 - b], [-0.5, 3.6 - b]], {c: 'muted', head: true}), D([i, 3.6 - b], undefined, {c: tone(b), r: 8, open: i >= j})]))),
        ],
        stats: [['dimension of this null space', String(nul(j))], ['eigenvectors: independent ones', String(nul(1))], ['longest chain', String(sz[0])], ['minimal polynomial', `(z − λ)${sz[0] === 1 ? '' : '⁰¹²³⁴'[sz[0]]}`]],
        note: 'Full dots are sent to 0 by the chosen power. The first column of dots counts the blocks, and each block has exactly one line of eigenvectors. No change of basis turns one of these five forms into another.',
      };
    },
  },
  jordanPowers: {
    title: 'A block grows in a special way',
    subtitle: 'The powers of one Jordan block of size 2',
    formula: '$\\begin{pmatrix}\\lambda&1\\\\0&\\lambda\\end{pmatrix}^{n}=\\begin{pmatrix}\\lambda^n&n\\lambda^{n-1}\\\\0&\\lambda^n\\end{pmatrix}$',
    params: [S('l', 'λ', 0.5, 1.1, 0.01, 0.9, 'the eigenvalue', {color: 'lambda'}), S('n', 'n', 0, 40, 1, 12, 'steps')],
    compute({l, n}) {
      const at = (k) => [k ? k * l ** (k - 1) : 0, l ** k];
      const pts = range(n + 1).map(at);
      const far = Math.max(2, ...pts.flat());
      return {
        panels: [PO('The orbit of e₂', far * 1.12, [through([1, 0], {c: 'lambda', w: 3, o: 0.35}, O, 4 * far), L(pts, {c: 'muted', w: 1}), pts.map((p) => D(p, undefined, {c: 'd', r: 3.5})), arrow(pts[n], '', 'b')])],
        stats: [['λⁿ', num(l ** n, 3)], ['n·λⁿ⁻¹', num(at(n)[0], 3)], ['length', num(Math.hypot(...pts[n]), 3)]],
        note: l < 1 ? 'First the slide wins and the vector gets longer, although the only eigenvalue is below 1. Later the power λⁿ wins and everything goes to 0.' : l === 1 ? 'With λ = 1 the length grows steadily, by one step each time. A matrix that can be diagonalized never does this.' : 'Both parts grow, and the sliding part grows faster.',
      };
    },
  },
  traceFlow: {
    title: 'The trace is the growth of area',
    subtitle: 'Let every point x move with velocity Tx, and watch a patch of colour',
    formula: '$\\text{area at time }t=e^{t\\,\\operatorname{tr}T}\\cdot\\text{area at the start}$',
    params: [S('t', 't', 0, 1.5, 0.01, 0.8, 'time'), S('a', 'a', -1, 1, 0.1, 0.5), S('b', 'b', -2, 2, 0.1, -1.2), S('c', 'c', -2, 2, 0.1, 1.2), S('d', 'd', -1, 1, 0.1, -0.5)],
    compute({t, a, b, c, d}) {
      const M = [[a, b], [c, d]];
      const E = expm(M, t);
      const blob = CIR([1.3, 0.4], 0.6, {}).pts ?? ring([[0.6, 0], [0, 0.6]]).map((z) => add(z, [1.3, 0.4]));
      const k = a + d;
      return {
        panels: [PO('Flow of the field x ↦ Tx', 4, [field((z) => mv(M, z), [-4, 4], [-4, 4], 12), F(blob, 'muted', {fo: 0.12, w: 1}), F(blob.map((z) => mv(E, z)), 'd', {fo: 0.4, w: 1.8})])],
        stats: [['trace a + d', num(k)], ['area factor', num(det2(E), 3)], ['e^(t · trace)', num(Math.exp(t * k), 3)]],
        note: Math.abs(k) < 0.01 ? 'The trace is 0. The patch is turned and squeezed, but its area stays the same.' : `The trace is ${k > 0 ? 'positive, so every patch grows' : 'negative, so every patch shrinks'}, no matter where it is. b and c change the shape of the motion, but not the area.`,
      };
    },
  },
  formParts: {
    title: 'A bilinear form has two halves',
    subtitle: 'One half does not care about the order. The other half changes its sign',
    formula: '$\\beta(u,v)=\\tfrac12\\big(\\beta(u,v)+\\beta(v,u)\\big)+\\tfrac12\\big(\\beta(u,v)-\\beta(v,u)\\big)$',
    params: [S('b', 'b', -2, 2, 0.1, 1.5, 'β(e₁, e₂)'), S('c', 'c', -2, 2, 0.1, 0.5, 'β(e₂, e₁)'), S('t', 'direction of u', 0, 360, 5, 20, '', {...DEG, color: 'u'}), S('g', 'direction of v', 0, 360, 5, 95, '', {...DEG, color: 'v'})],
    compute({b, c, t, g}) {
      const M = [[1, b], [c, 1]];
      const [u, v] = [pol(1.6, rad(t)), pol(1.4, rad(g))];
      const f = (x, y) => x[0] * mv(M, y)[0] + x[1] * mv(M, y)[1];
      const [p, q] = [f(u, v), f(v, u)];
      const area = det2(cols(u, v));
      return {
        panels: [PO('u and v', 2.6, [F([O, u, add(u, v), v], area > 0 ? 'c' : 'b', {fo: 0.15, w: 0}), arrow(u, 'u', 'u'), arrow(v, 'v', 'v')]), blank('Matrix = symmetric + alternating', [-0.4, 9.2], [-2.6, 1.9], [matrixAt(M, 0.1, 0.8, {size: 18, label: 'β'}), T([2.7, -0.2], '=', {size: 18}), matrixAt([[1, (b + c) / 2], [(b + c) / 2, 1]], 3.4, 0.8, {size: 18, paint: () => ['a', 0.15], label: 'sym'}), T([5.95, -0.2], '+', {size: 18}), matrixAt([[0, (b - c) / 2], [(c - b) / 2, 0]], 6.6, 0.8, {size: 18, paint: () => ['d', 0.2], label: 'alt'})])],
        stats: [['β(u, v)', num(p)], ['β(v, u)', num(q)], ['symmetric half', num((p + q) / 2)], ['alternating half', `${num((b - c) / 2)} × area ${num(area)} = ${num((p - q) / 2)}`]],
        note: 'In the plane there is only one alternating form, up to a factor: the area of the parallelogram, with a sign. Swapping u and v changes the sign.',
      };
    },
  },
  signedArea: {
    title: 'Area with a sign',
    subtitle: 'Slide v along u: the shape changes, the area does not',
    formula: '$\\det\\begin{pmatrix}u_1&v_1\\\\u_2&v_2\\end{pmatrix}=u_1v_2-u_2v_1$',
    params: [S('t', 'direction of u', 0, 360, 5, 15, '', {...DEG, color: 'u'}), S('g', 'direction of v', 0, 360, 5, 80, '', {...DEG, color: 'v'}), S('k', 'k', -2, 2, 0.1, 0, 'adds k·u to v')],
    compute({t, g, k}) {
      const u = pol(1.8, rad(t));
      const v0 = pol(1.6, rad(g));
      const v = add(v0, scale(u, k));
      const a = det2(cols(u, v));
      const c = a >= 0 ? 'c' : 'b';
      return {
        panels: [PO('The parallelogram on u and v', 4.4, [L([add(v0, scale(u, -9)), add(v0, scale(u, 9))], {c: 'muted', w: 1, dash: 1}), k ? F([O, u, add(u, v0), v0], 'muted', {fo: 0.1, w: 1}) : [], F([O, u, add(u, v), v], c, {fo: 0.25, w: 1.4}), arrow(u, 'u', 'u'), arrow(v, k ? 'v + ku' : 'v', 'v')])],
        stats: [['determinant', num(a)], ['without the slide', num(det2(cols(u, v0)))], ['turning from u to v', Math.abs(a) < 0.01 ? 'on one line' : a > 0 ? 'anticlockwise: plus' : 'clockwise: minus']],
        note: 'The base u and the height stay the same during the slide, so the area stays too. If v passes over the line of u, the sign flips, and exactly on the line the determinant is 0.',
      };
    },
  },
  leibniz: {
    title: 'Six ways to place three rooks',
    subtitle: 'Take one entry from each row and each column, multiply, and add with signs',
    formula: '$\\det A=\\sum_{\\sigma}\\operatorname{sign}(\\sigma)\\,A_{\\sigma(1),1}A_{\\sigma(2),2}A_{\\sigma(3),3}$',
    params: [S('i', 'term', 1, 6, 1, 1, 'the six permutations σ', {color: 'sigma'}), S('a', 'a', -3, 3, 1, 2, 'corner entry'), S('b', 'b', -3, 3, 1, 1, 'middle entry')],
    compute({i, a, b}) {
      const X = [[a, 1, 3], [0, b, 2], [1, -1, 2]];
      const term = (p) => (parity(p) ? -1 : 1) * p.reduce((s, r, j) => s * X[r][j], 1);
      const p = PERMS[i - 1];
      const total = PERMS.reduce((s, q) => s + term(q), 0);
      const c = parity(p) ? 'b' : 'c';
      return {
        panels: [blank('One term', [-0.4, 3.4], [-3.4, 0.4], [matrixAt(X, 0, 0, {size: 26, paint: (r, j) => (p[j] === r ? [c, 0.5] : ['ink', 0.03])})]), blank('All six', [-0.3, 3.7], [-0.2, 6.2], PERMS.map((q, n) => [cell(0, 5.1 - n, 1.4, 0.8, parity(q) ? 'b' : 'c', n === i - 1 ? 0.5 : 0.12), T([0.7, 5.5 - n], plain(parity(q) ? '−' : '+'), {size: 17}), T([1.8, 5.5 - n], plain(num(term(q))), {size: 17, anchor: 'start'})]), {ratio: 0.7})],
        stats: [['this term', `${parity(p) ? '−' : '+'}(${p.map((r, j) => num(X[r][j])).join(' · ')}) = ${num(term(p))}`], ['sum of all six', num(total)], ['invertible', yes(total !== 0)]],
        note: 'Green terms come from even permutations and count plus. Orange terms come from odd ones and count minus. For a 10 × 10 matrix there are 3 628 800 terms, so computers use row operations instead.',
      };
    },
  },
  volumeBox: {
    title: 'The determinant is a volume',
    subtitle: 'Three columns span a slanted box',
    formula: '$|\\det(u\\ v\\ w)|=\\text{volume of the box}$',
    params: [S('h', 'h', -1.6, 1.6, 0.1, 1.2, 'height of w above the plane of u and v', {color: 'w'}), S('k', 'slide', -1, 1, 0.1, 0.4, 'moves the tip of w sideways', {color: 'w'}), S('view', 'view', 0, 360, 2, 30, 'walk around it', DEG)],
    compute({h, k, view}) {
      const cam = cam3(view, 24);
      const [u, v, w] = [[1.5, 0.2, 0], [0.3, 1.3, 0], [k, 0.3, h]];
      const d = v3.dot(u, v3.cross(v, w));
      return {
        panels: [blank('Space', [-2.6, 2.6], [-2.2, 2.6], [axes3(cam, 1.9), box3(cam, u, v, w, d >= 0 ? 'c' : 'b'), arrow3(cam, u, 'u', 'u'), arrow3(cam, v, 'v', 'v'), arrow3(cam, w, 'w', 'w')])],
        stats: [['area of the base', num(det2([[1.5, 0.3], [0.2, 1.3]]))], ['height', num(h)], ['determinant', num(d)]],
        note: h === 0 ? 'The three vectors lie in one plane. The box is flat, and the determinant is 0.' : 'Sliding w sideways keeps the base and the height, so the volume does not change. If w goes below the plane, the sign changes.',
      };
    },
  },
  tensorTable: {
    title: 'v ⊗ w is a table of products',
    subtitle: 'Each entry of v times each entry of w',
    formula: '$(v\\otimes w)_{j,k}=v_j\\,w_k$',
    params: [{key: 'k', label: 'tensor', default: 0, options: opts('v ⊗ w', 'v ⊗ w + v′ ⊗ w′')}, S('a', 'v₁', -2, 2, 0.5, 2, '', {color: 'v'}), S('b', 'v₂', -2, 2, 0.5, -1, '', {color: 'v'}), S('c', 'w₁', -2, 2, 0.5, 1, '', {color: 'w'}), S('d', 'w₂', -2, 2, 0.5, 1.5, '', {color: 'w'})],
    compute({k, a, b, c, d}) {
      const [v, w] = [[a, b, 1], [c, d, -1, 2]];
      const [p, q] = [[0, 1, 1], [1, 0, 2, 1]];
      const X = v.map((x, i) => w.map((y, j) => x * y + (k ? p[i] * q[j] : 0)));
      const tint = (x) => [x >= 0 ? 'a' : 'b', Math.min(Math.abs(x) / 5, 0.8)];
      return {
        panels: [blank('The table', [-1.9, 4.6], [-3.5, 1.9], [matrixAt(X, 0, 0, {size: 18, paint: (i, j, x) => tint(x)}), v.map((x, i) => T([-0.8, -i - 0.5], plain(num(x)), {c: 'v', size: 18})), w.map((y, j) => T([j + 0.5, 0.7], plain(num(y)), {c: 'w', size: 18})), T([-0.8, 0.7], '⊗', {size: 18}), T([-1.6, -1.5], 'v', {size: 18}), T([2, 1.5], 'w', {size: 18})])],
        stats: [['size', '3 · 4 = 12 numbers'], ['rank of the table', String(rank(X))], ['one single v ⊗ w', yes(rank(X) < 2)]],
        note: k ? 'A sum of two products usually has rank 2, so it is not one product v ⊗ w any more. Most tensors are such sums.' : 'All rows are multiples of w, and all columns are multiples of v. So the rank is 1 (or 0). The numbers (2v) ⊗ w and v ⊗ (2w) give the same table.',
      };
    },
  },
};
export {net, tileOf, clamp, vt, sumText, SQUARE};

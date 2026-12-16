/** Chapters 6 and 7: inner products, projections, special operators, singular values. */
import {add, sub, scale, range, rad, deg, pol, lerp, O} from '../complexExplorer/cx';
import {L, D, T, F, P, PO, S, CIR, graph, right, surface, DEG} from '../complexExplorer/draw';
import {v3, clamp, contour} from '../complexExplorer/geom';
import {memo} from '../groupExplorer/groups';
import {yes, cell, tone} from '../groupExplorer/shapes';
import {num, vt, sumText, opts, arrow, net, cols, det2, mv, mm, tr, rot, morph, tileOf, through, dashTo, matrixAt, blank, eig2, jacobi, svd, gramSchmidt, diag, dotN, norm, ring, eye, cam3, axes3, arrow3, plane3, ma} from './lin';

const VEC = (k, x, y, r = 3) => [S(`${k}x`, `${k}: first entry`, -r, r, 0.1, x, '', {color: k}), S(`${k}y`, `${k}: second entry`, -r, r, 0.1, y, '', {color: k})];
const GS = [[1.3, 0.7, 0.4], [-0.2, 1.5, 0.3], [0.6, 0.5, 1.6]];
const FUNS = [
  {name: 'sin x', f: Math.sin}, {name: '|x| − 1', f: (x) => Math.abs(x) - 1}, {name: 'a step', f: (x) => (x < 0 ? -1 : 1)},
];
const N = 241;
const XS = range(N).map((i) => -Math.PI + (2 * Math.PI * i) / (N - 1));
const W = XS.map((_, i) => ((i === 0 || i === N - 1 ? 1 : i % 2 ? 4 : 2) * 2 * Math.PI) / (3 * (N - 1)));
const integral = (u, v) => u.reduce((s, x, i) => s + W[i] * x * v[i], 0);
const BASIS = memo(() => gramSchmidt(range(8).map((k) => XS.map((x) => (x / Math.PI) ** k)), integral));
const TAYLOR = (n) => (x) => range(n + 1).filter((k) => k % 2).reduce((s, k) => s + ((k % 4 === 1 ? 1 : -1) * x ** k) / range(k).reduce((p, j) => p * (j + 1), 1), 0);
const DATA = [[-3, -1.4], [-2, -1.6], [-0.8, 0.3], [0.4, -0.2], [1.6, 1.5], [2.8, 1.1], [3.4, 2.3]];
const NORMAL = [
  {name: 'symmetric', M: [[1.5, 0.7], [0.7, 0.3]], say: 'Equal to its adjoint, so also normal. The eigenvectors are perpendicular.'},
  {name: 'turn and stretch', M: [[1, -0.8], [0.8, 1]], say: 'Not symmetric, but still normal: T*T and TT* are the same stretch. The two arrows always have the same length.'},
  {name: 'shear', M: [[1, 1.2], [0, 1]], say: 'Not normal. For most v the two arrows have different lengths.'},
];
/** A small picture: a smiling face of 14 × 14 grey values. */
const FACE = memo(() => range(14).map((i) => range(14).map((j) => {
  const [x, y] = [j - 6.5, 6.5 - i];
  const r = Math.hypot(x, y);
  if (r > 6.6) return 0.05;
  if (Math.hypot(Math.abs(x) - 2.4, y - 1.8) < 1.1) return 0.95;
  if (r > 3 && r < 4.7 && y < -1) return 0.9;
  return 0.35 + 0.02 * y;
})));
const FACE_SVD = memo(() => svd(FACE()));
const bars = (title, v, on, c = 'a') => blank(title, [-0.2, v.length + 0.2], [-0.12, 1.12], v.map((x, i) => F([[i + 0.1, 0], [i + 0.9, 0], [i + 0.9, x / v[0]], [i + 0.1, x / v[0]]], i < on ? c : 'muted', {fo: i < on ? 0.6 : 0.25})), {ratio: 0.8});

export const L6 = {
  shadow: {
    title: 'The inner product is a shadow',
    subtitle: 'Split u into a part along v and a part across v',
    formula: '$\\langle u,v\\rangle=\\|u\\|\\,\\|v\\|\\cos\\theta,\\qquad|\\langle u,v\\rangle|\\le\\|u\\|\\,\\|v\\|$',
    params: [...VEC('u', 0.8, 2.4), S('t', 'direction of v', 0, 360, 5, 20, '', {...DEG, color: 'v'}), S('r', 'length of v', 0.5, 3, 0.1, 2.4, '', {color: 'v'})],
    compute({ux, uy, t, r}) {
      const u = [ux, uy];
      const v = pol(r, rad(t));
      const ip = dotN(u, v);
      const c = scale(v, ip / (r * r));
      const n = norm(u);
      return {
        panels: [PO('The plane', 3.8, [through(v, {c: 'muted', dash: 1, w: 1}), dashTo(u, c, {c: 'w', w: 2}), right(c, u, v, 0.2), L([O, c], {c: 'c', w: 7, o: 0.45}), arrow(v, 'v', 'v'), arrow(u, 'u', 'u')])],
        stats: [['⟨u, v⟩', num(ip)], ['‖u‖ ‖v‖', num(n * r)], ['angle', n > 0.04 ? `${num(deg(Math.acos(clamp(ip / (n * r), -1, 1))), 0)}°` : '–'], ['shadow', vt(c)]],
        note: Math.abs(ip) < 0.06 ? 'The shadow has (almost) no length: u and v are perpendicular.' : `The green shadow of u on the line of v, times the length of v, gives ⟨u, v⟩. The shadow is never longer than u, and that is the Cauchy–Schwarz inequality.${ip < 0 ? ' Here the shadow points against v, so the number is negative.' : ''}`,
      };
    },
  },
  otherProduct: {
    title: 'Another way to measure',
    subtitle: 'A different inner product has its own circle and its own right angles',
    formula: '$\\langle x,y\\rangle=a\\,x_1y_1+c\\,x_2y_2$',
    params: [S('a', 'a', 0.2, 3, 0.1, 0.5, 'weight of the first entry'), S('c', 'c', 0.2, 3, 0.1, 2, 'weight of the second entry'), S('t', 'direction of v', 0, 360, 5, 40, '', {...DEG, color: 'v'})],
    compute({a, c, t}) {
      const ip = (x, y) => a * x[0] * y[0] + c * x[1] * y[1];
      const unit = (z) => scale(z, 1 / Math.sqrt(ip(z, z)));
      const v = unit(pol(1, rad(t)));
      const w = unit([-c * v[1], a * v[0]]);
      const ang = deg(Math.acos(clamp(dotN(v, w) / (norm(v) * norm(w)), -1, 1)));
      return {
        panels: [PO('All v with ‖v‖ = 1', 2.8, [F(ring(diag([1 / Math.sqrt(a), 1 / Math.sqrt(c)])), 'a', {fo: 0.08, w: 2}), CIR(O, 1, {c: 'muted', w: 1, dash: 1}), arrow(v, 'v', 'v'), arrow(w, 'w', 'w')])],
        stats: [['⟨v, v⟩', '1'], ['⟨v, w⟩', num(ip(v, w))], ['angle seen on paper', `${num(ang, 0)}°`]],
        note: a === c ? 'Equal weights: the circle is round and right angles look right.' : 'For this inner product the blue ellipse is “the unit circle”, and v and w are perpendicular, even if they do not look so. All theorems of this chapter hold for it too.',
      };
    },
  },
  gramSchmidt: {
    title: 'Straightening a basis',
    subtitle: 'From each vector, subtract its shadows on the earlier ones. Then give it length 1',
    formula: '$f_k=v_k-\\sum_{j<k}\\langle v_k,e_j\\rangle e_j,\\qquad e_k=\\frac{f_k}{\\|f_k\\|}$',
    params: [S('s', 'step', 0, 3, 0.02, 3, 'one vector after the other', {color: 'ink'}), S('view', 'view', 0, 360, 2, 130, 'walk around it', DEG)],
    compute({s, view}) {
      const cam = cam3(view, 26);
      const e = gramSchmidt(GS);
      const cur = GS.map((v, k) => {
        const t = clamp(s - k, 0, 1);
        const f = v3.scale(e[k], dotN(v, e[k]));
        const a = clamp(2 * t, 0, 1);
        const b = clamp(2 * t - 1, 0, 1);
        const x = v.map((q, i) => q + a * (f[i] - q));
        return x.map((q, i) => q + b * (e[k][i] - q));
      });
      const n = Math.floor(s + 1e-9);
      return {
        panels: [blank('Space', [-2.2, 2.2], [-1.9, 2.1], [axes3(cam, 1.7, null), n >= 1 && s > 1 ? plane3(cam, e[0], e[1], 'a', {r: 1.2, fo: 0.07}) : [], GS.map((v, k) => (s > k ? arrow3(cam, v, '', tone(k), {o: 0.3, w: 1.6}) : [])), cur.map((v, k) => arrow3(cam, v, s >= k + 1 ? `e${'₁₂₃'[k]}` : `v${'₁₂₃'[k]}`, tone(k)))])],
        stats: [['lengths', cur.map((v) => num(norm(v))).join(', ')], ['⟨1st, 2nd⟩', num(dotN(cur[0], cur[1]))], ['⟨1st, 3rd⟩', num(dotN(cur[0], cur[2]))], ['⟨2nd, 3rd⟩', num(dotN(cur[1], cur[2]))]],
        note: s >= 3 ? 'All lengths are 1 and all inner products are 0: an orthonormal basis. The first k new vectors span the same space as the first k old ones.' : 'The vector that moves first loses its shadow on the finished ones. After that it is perpendicular to them. Then it is stretched to length 1.',
      };
    },
  },
  bestPoly: {
    title: 'The closest polynomial',
    subtitle: 'Project a function onto the polynomials of degree at most n',
    formula: '$\\langle f,g\\rangle=\\int_{-\\pi}^{\\pi}f(x)\\,g(x)\\,dx$',
    params: [{key: 'k', label: 'f', default: 0, options: FUNS.map((f, value) => ({label: f.name, value}))}, S('n', 'n', 0, 7, 1, 3, 'highest degree allowed')],
    compute({k, n}) {
      const f = FUNS[k].f;
      const v = XS.map(f);
      const u = BASIS().slice(0, n + 1).reduce((s, e) => { const c = integral(v, e); return s.map((x, i) => x + c * e[i]); }, XS.map(() => 0));
      const t = TAYLOR(n);
      const dist = (a) => { const d = v.map((x, i) => x - a[i]); return Math.sqrt(integral(d, d)); };
      return {
        panels: [P('f thick, projection in orange', [-Math.PI, Math.PI], [-2.4, 2.4], [graph(f, -Math.PI, Math.PI, {c: 'a', w: 6, o: 0.3}), k ? [] : graph((x) => clamp(t(x), -9, 9), -Math.PI, Math.PI, {c: 'muted', w: 1.5, dash: 1}), L(XS.map((x, i) => [x, u[i]]), {c: 'b', w: 2.4})], {ratio: 1.4})],
        stats: [['distance of f and projection', num(dist(u), 4)], ...(k ? [] : [['distance of f and Taylor (dashed)', num(dist(XS.map(t)), 4)]])],
        note: k ? 'The distance never grows when n grows, because the projection has more room.' : 'The Taylor polynomial is excellent near 0 and bad near the ends. The projection spreads its small error over the whole interval. With n = 5 you cannot see the difference any more.',
      };
    },
  },
  projection: {
    title: 'The closest point is straight below',
    subtitle: 'Move u around in the plane U and watch its distance to v',
    formula: '$\\|v-P_Uv\\|\\le\\|v-u\\|\\quad\\text{for all }u\\in U$',
    params: [S('a', 'u: forwards', -1.5, 1.5, 0.05, -0.6, '', {color: 'u'}), S('b', 'u: sideways', -1.5, 1.5, 0.05, 0.8, '', {color: 'u'}), S('view', 'view', 0, 360, 2, 110, 'walk around it', DEG)],
    compute({a, b, view}) {
      const cam = cam3(view, 22);
      const [p, q] = gramSchmidt([[1, 0.1, 0.25], [0, 1, 0.2]]);
      const v = [0.7, 0.5, 1.8];
      const Pv = v3.add(v3.scale(p, dotN(v, p)), v3.scale(q, dotN(v, q)));
      const u = v3.add(v3.scale(p, a), v3.scale(q, b));
      const at = (x) => cam.at(...x);
      const [d, e] = [norm(v3.add(v, v3.scale(u, -1))), norm(v3.add(v, v3.scale(Pv, -1)))];
      return {
        panels: [blank('Space', [-2.5, 2.5], [-1.8, 2.6], [plane3(cam, p, q, 'u', {r: 1.8}), L([at(v), at(Pv)], {c: 'c', w: 2.4}), L([at(v), at(u)], {c: 'b', w: 1.6, dash: 1}), L([at(u), at(Pv)], {c: 'muted', w: 1.2, dash: 1}), arrow3(cam, Pv, 'P_{U}v', 'c'), arrow3(cam, v, 'v', 'v'), arrow3(cam, u, 'u', 'u')])],
        stats: [['‖v − u‖', num(d)], ['‖v − Pv‖', num(e)], ['‖Pv − u‖', num(norm(v3.add(Pv, v3.scale(u, -1))))], ['⟨v − Pv, u⟩', '0']],
        note: 'The green, grey and orange segments form a right-angled triangle, and orange is its longest side. So orange is never shorter than green. They are equal only when u sits on Pv.',
      };
    },
  },
  leastSquares: {
    title: 'The best line through seven points',
    subtitle: 'No line hits them all. Make the total area of the squares as small as you can',
    formula: '$\\min_{m,\\,c}\\ \\sum_k(mx_k+c-y_k)^2$',
    params: [S('m', 'm', -1, 2, 0.01, 0.2, 'slope'), S('c', 'c', -2, 2, 0.02, 0.8, 'height at 0')],
    compute({m, c}) {
      const n = DATA.length;
      const [sx, sy, sxx, sxy] = [DATA.reduce((s, p) => s + p[0], 0), DATA.reduce((s, p) => s + p[1], 0), DATA.reduce((s, p) => s + p[0] ** 2, 0), DATA.reduce((s, p) => s + p[0] * p[1], 0)];
      const M = (n * sxy - sx * sy) / (n * sxx - sx * sx);
      const B = (sy - M * sx) / n;
      const err = (p, q) => DATA.reduce((s, [x, y]) => s + (p * x + q - y) ** 2, 0);
      return {
        panels: [PO('Squares on the misses', 4.6, [DATA.map(([x, y]) => { const h = m * x + c - y; return F([[x, y], [x, y + h], [x + Math.abs(h), y + h], [x + Math.abs(h), y]], 'b', {fo: 0.16, w: 1}); }), graph((x) => M * x + B, -5, 5, {c: 'c', w: 5, o: 0.3}, 2), graph((x) => m * x + c, -5, 5, {c: 'a', w: 2.4}, 2), DATA.map((p) => D(p, undefined, {c: 'ink', r: 4.5}))])],
        stats: [['your total area', num(err(m, c))], ['smallest possible', num(err(M, B))], ['best slope', num(M)], ['best height at 0', num(B)]],
        note: err(m, c) < err(M, B) + 0.01 ? 'You found the best line. The list of heights on it is the projection of the list of y values onto a plane in ℝ⁷.' : 'The lists of heights (mx₁ + c, …, mx₇ + c) fill a plane in ℝ⁷. The best line belongs to the point of this plane that is closest to (y₁, …, y₇).',
      };
    },
  },
  adjoint: {
    title: 'Moving T to the other side',
    subtitle: 'Compare Tv with w, or v with T*w. The two shadows give the same number',
    formula: '$\\langle Tv,w\\rangle=\\langle v,T^*w\\rangle$',
    params: [S('k', 'k', -2, 2, 0.1, 1.2, 'how much T shears'), S('t', 'direction of v', 0, 360, 5, 20, '', {...DEG, color: 'v'}), S('g', 'direction of w', 0, 360, 5, 75, '', {...DEG, color: 'w'})],
    compute({k, t, g}) {
      const M = [[1.2, k], [0, 0.8]];
      const [v, w] = [pol(1.6, rad(t)), pol(1.4, rad(g))];
      const [Tv, Tw] = [mv(M, v), mv(tr(M), w)];
      const one = (title, a, b, n1, n2, c1, c2) => { const c = scale(b, dotN(a, b) / dotN(b, b)); return PO(title, 4, [through(b, {c: 'muted', w: 1, dash: 1}), dashTo(a, c), L([O, c], {c: 'c', w: 7, o: 0.45}), arrow(a, n1, c1), arrow(b, n2, c2)], {axes: false}); };
      return {
        panels: [one('Tv and w', Tv, w, 'Tv', 'w', 'v', 'w'), one('v and T*w', v, Tw, 'v', 'T*w', 'v', 'w')],
        stats: [['⟨Tv, w⟩', num(dotN(Tv, w))], ['⟨v, T*w⟩', num(dotN(v, Tw))], ['matrix of T', `1.2  ${num(k)} ; 0  0.8`], ['matrix of T*', `1.2  0 ; ${num(k)}  0.8`]],
        note: 'The pictures differ, but the numbers agree for all v and w. Over the real numbers the matrix of T* is the transpose. Over the complex numbers you also conjugate each entry.',
      };
    },
  },
  normalTest: {
    title: 'Normal operators',
    subtitle: 'Do Tv and T*v always have the same length?',
    formula: '$T\\text{ is normal}\\iff TT^*=T^*T\\iff\\|Tv\\|=\\|T^*v\\|\\text{ for all }v$',
    params: [{key: 'k', label: 'T', default: 2, options: NORMAL.map((m, value) => ({label: m.name, value}))}, S('t', 'direction of v', 0, 360, 5, 60, '', {...DEG, color: 'v'})],
    compute({k, t}) {
      const {M, say} = NORMAL[k];
      const v = pol(1, rad(t));
      const [p, q] = [mv(M, v), mv(tr(M), v)];
      const [X, Y] = [mm(M, tr(M)), mm(tr(M), M)];
      const same = norm(ma(X, Y, -1).flat()) < 1e-9;
      return {
        panels: [PO('Images of the unit circle', 2.6, [CIR(O, 1, {c: 'muted', w: 1, dash: 1}), L(ring(M), {closed: true, c: 'a', w: 1.4}), L(ring(tr(M)), {closed: true, c: 'b', w: 1.4, dash: 1}), CIR(O, norm(p), {c: 'a', w: 1, o: 0.35}), arrow(p, 'Tv', 'a'), arrow(q, 'T*v', 'b'), arrow(v, 'v', 'v')])],
        stats: [['‖Tv‖', num(norm(p))], ['‖T*v‖', num(norm(q))], ['TT* = T*T', yes(same)]],
        note: say,
      };
    },
  },
  spectral: {
    title: 'Symmetric means perpendicular eigenvectors',
    subtitle: 'Then switch on k to break the symmetry',
    formula: '$A=\\begin{pmatrix}a&b+k\\\\b-k&d\\end{pmatrix}$',
    params: [S('a', 'a', -2, 2, 0.1, 1.8), S('b', 'b', -2, 2, 0.1, 0.5), S('d', 'd', -2, 2, 0.1, 1.1), S('k', 'k', -1, 1, 0.05, 0, 'breaks the symmetry')],
    compute({a, b, d, k}) {
      const M = [[a, b + k], [b - k, d]];
      const e = eig2(M);
      const two = e.vectors.length === 2;
      const ang = two ? deg(Math.acos(clamp(Math.abs(dotN(...e.vectors)), 0, 1))) : 0;
      return {
        panels: [PO('Unit circle and its image', 3, [CIR(O, 1, {c: 'muted', w: 1.2, dash: 1}), F(ring(M), 'd', {fo: 0.1, w: 1.6}), e.vectors.map((u, i) => [through(u, {c: i ? 'b' : 'lambda', w: 4, o: 0.35}), arrow(scale(u, e.values[i]), '', i ? 'b' : 'lambda')])])],
        stats: [['eigenvalues', e.real ? e.values.map((x) => num(x)).join(' and ') : 'not real'], ['angle between the lines', e.scalar ? 'every line is kept' : two ? `${num(ang, 0)}°` : '–'], ['symmetric', yes(k === 0)]],
        note: k === 0 ? 'Whatever a, b and d are: the eigenvalues are real and the two lines meet at 90°. The image ellipse has its axes on these lines.' : e.real ? 'Without symmetry the lines can lean towards each other, and the axes of the ellipse are somewhere else.' : 'With enough k the plane is turned so much that no line is kept.',
      };
    },
  },
  bowl: {
    title: 'Bowl, valley or saddle',
    subtitle: 'The height ⟨Tv, v⟩ over each point v of the plane',
    formula: '$\\langle Tv,v\\rangle=\\lambda s^2+\\mu t^2$',
    params: [S('l', 'λ', -1.5, 1.5, 0.1, 1.2, 'first eigenvalue', {color: 'lambda'}), S('m', 'μ', -1.5, 1.5, 0.1, 0.5, 'second eigenvalue', {color: 'b'}), S('g', 'θ', 0, 180, 5, 25, 'direction of the first eigenvector', {...DEG, color: 'theta'}), S('view', 'view', 0, 360, 2, 60, 'walk around it', DEG)],
    compute({l, m, g, view}) {
      const R = rot(rad(g));
      const M = mm(R, mm(diag([l, m]), tr(R)));
      const q = (x, y) => M[0][0] * x * x + 2 * M[0][1] * x * y + M[1][1] * y * y;
      const cam = cam3(view, 28);
      const kind = l > 0 && m > 0 ? 'positive definite' : l >= 0 && m >= 0 ? 'positive' : l <= 0 && m <= 0 ? 'negative' : 'indefinite';
      return {
        panels: [
          blank('Height over the plane', [-2.5, 2.5], [-2.4, 2.8], [axes3(cam, 2, null), surface(cam, (r, t) => [r * Math.cos(t), r * Math.sin(t), q(r * Math.cos(t), r * Math.sin(t))], [0, 1.35, 7], [0, 2 * Math.PI, 28], (x, y, z) => clamp(0.35 + z / 5, 0, 1), 'a')]),
          PO('Curves of equal height', 2.2, [contour((z) => q(...z), [-2.2, 2.2], [-2.2, 2.2], [0.25, 0.5, 1, 1.5, 2, 3], 44, {c: 'a', w: 1.4}), contour((z) => q(...z), [-2.2, 2.2], [-2.2, 2.2], [-3, -2, -1.5, -1, -0.5, -0.25], 44, {c: 'b', w: 1.4}), arrow(mv(R, [1, 0]), '', 'lambda'), arrow(mv(R, [0, 1]), '', 'b')]),
        ],
        stats: [['kind', kind], ['smallest height on the unit circle', num(Math.min(l, m))], ['largest height on the unit circle', num(Math.max(l, m))]],
        note: {'positive definite': 'Every height except the one at 0 is positive. The curves are ellipses, and 0 is the lowest point.', positive: 'Positive, but flat in one direction: a valley.', negative: 'The surface never rises above 0.', indefinite: 'Up in one direction and down in the other: a saddle. The curves are hyperbolas.'}[kind],
      };
    },
  },
  qr: {
    title: 'QR: first stretch and shear, then turn',
    subtitle: 'Any two independent columns come from a triangular matrix and a turn (or flip)',
    formula: '$A=QR$',
    params: [...[['a', 1.2], ['c', 0.9], ['b', -0.4], ['d', 1.4]].map(([k, x], i) => S(k, `A, ${i < 2 ? 'first' : 'second'} column: ${i % 2 ? 'second' : 'first'} entry`, -2, 2, 0.1, x, '', {color: i < 2 ? 'a' : 'b'})), S('s', 'step', 0, 2, 0.02, 2, 'first R, then Q', {color: 'ink'})],
    compute({a, b, c, d, s}) {
      const A = [[a, b], [c, d]];
      const e = gramSchmidt(tr(A));
      const ok = e.length === 2;
      const Q = ok ? cols(...e) : eye(2);
      const R = mm(tr(Q), A);
      const t = clamp(s - 1, 0, 1);
      const flipQ = det2(Q) < 0;
      const g = Math.atan2(Q[1][0], Q[0][0]);
      const turnQ = mm(rot(g * t), [[1, 0], [0, flipQ ? 1 - 2 * t : 1]]);
      const X = mm(turnQ, morph(R, clamp(s, 0, 1)));
      const tx = (M) => M.map((r) => r.map((v) => num(v)).join('  ')).join(' ; ');
      return {
        panels: [PO('The unit square', 3, [net(X, {o: 0.25}), tileOf(X), arrow(mv(X, [1, 0]), s >= 2 ? 'a₁' : '', 'a'), arrow(mv(X, [0, 1]), s >= 2 ? 'a₂' : '', 'b')])],
        stats: [['R', ok ? tx(R) : '–'], ['Q', ok ? tx(Q) : '–'], ['Q is', !ok ? '–' : flipQ ? 'a flip' : 'a turn']],
        note: !ok ? 'The two columns lie on one line. Then Gram–Schmidt finds only one direction, and this recipe stops.' : s <= 1 ? 'R keeps the line of e₁. It stretches and shears.' : 'Q changes no length and no angle. It is the orthonormal basis that Gram–Schmidt makes from the columns of A.',
      };
    },
  },
  svdSteps: {
    title: 'Every matrix: turn, stretch, turn',
    subtitle: 'Follow the unit circle and its two special perpendicular arrows',
    formula: '$Tv=s_1\\langle v,e_1\\rangle f_1+s_2\\langle v,e_2\\rangle f_2$',
    params: [S('a', 'a', -2, 2, 0.1, 1.2), S('b', 'b', -2, 2, 0.1, 1.1), S('c', 'c', -2, 2, 0.1, -0.3), S('d', 'd', -2, 2, 0.1, 1), S('s', 'step', 0, 3, 0.02, 3, 'turn, stretch, turn', {color: 'ink'})],
    compute({a, b, c, d, s}) {
      const M = [[a, b], [c, d]];
      const [p, q] = svd(M);
      const e1 = p.e;
      const flipE = det2(cols(p.e, q.e)) < 0;
      const e2 = flipE ? scale(q.e, -1) : q.e;
      const f1 = p.f ?? [1, 0];
      const side = det2(M) < 0 ? -1 : 1;
      const [x, y, z] = [0, 1, 2].map((k) => clamp(s - k, 0, 1));
      const [g, h] = [Math.atan2(e1[1], e1[0]), Math.atan2(f1[1], f1[0])];
      const Sg = diag([1 + y * (p.s - 1), 1 + y * (side * q.s - 1)]);
      const X = mm(rot(h * z), mm(Sg, rot(-g * x)));
      const [u, v] = [mv(X, e1), mv(X, e2)];
      return {
        panels: [PO('Image of the unit circle', 3, [CIR(O, 1, {c: 'muted', w: 1, dash: 1}), F(ring(X), 'd', {fo: 0.12, w: 2}), F([[0.3, 0.1], [0.55, 0.1], [0.4, 0.45]].map((w) => mv(X, w)), 'd', {fo: 0.5, w: 0}), arrow(u, s >= 3 ? 'Te₁' : s === 0 ? 'e₁' : '', 'a'), arrow(v, s >= 3 ? 'Te₂' : s === 0 ? 'e₂' : '', 'b')])],
        stats: [['singular values', `${num(p.s)} and ${num(q.s)}`], ['now', ['ready', 'turn e₁, e₂ onto the axes', 'stretch by s₁ and s₂', 'turn onto f₁, f₂'][Math.ceil(s)]], ['s₁ · s₂', num(p.s * q.s)], ['|ad − bc|', num(Math.abs(det2(M)))]],
        note: 'The arrows e₁ and e₂ are perpendicular at the start and at the end. For every matrix there is such a pair. The half-axes of the ellipse are the singular values.',
      };
    },
  },
  lowRank: {
    title: 'A picture from a few pieces',
    subtitle: 'Keep only the k largest singular values of a 14 × 14 picture',
    formula: '$A_k=\\sum_{j=1}^{k}s_j\\,f_j\\,e_j^{*}$',
    params: [S('k', 'k', 1, 10, 1, 2, 'pieces kept')],
    compute({k}) {
      const X = FACE();
      const U = FACE_SVD();
      const Y = range(14).map((i) => range(14).map((j) => U.slice(0, k).reduce((s, t) => s + (t.f ? t.s * t.f[i] * t.e[j] : 0), 0)));
      const pic = (title, M) => blank(title, [0, 14], [0, 14], M.map((r, i) => r.map((x, j) => cell(j, 13 - i, 1.02, 1.02, 'a', clamp(x, 0, 1)))));
      const s = U.map((t) => t.s);
      const n = s.filter((x) => x > 1e-6).length;
      return {
        panels: [pic('Original', X), pic(`Rank ${Math.min(k, n)}`, Y), bars('Singular values', s.slice(0, 10), k)],
        stats: [['numbers stored', `${k} × (14 + 14 + 1) = ${29 * k}`], ['full picture', '14 × 14 = 196'], ['error (next singular value)', num(s[k] ?? 0)]],
        note: 'The first pieces carry the main shapes, and the last ones carry almost nothing. No matrix of rank k is closer to the original than this one. Large photos gain much more than this small one.',
      };
    },
  },
  polar: {
    title: 'Polar decomposition: stretch, then turn',
    subtitle: 'Like writing a complex number as length times direction',
    formula: '$T=S\\sqrt{T^*T}$',
    params: [S('a', 'a', -2, 2, 0.1, 0.9), S('b', 'b', -2, 2, 0.1, -0.9), S('c', 'c', -2, 2, 0.1, 1.3), S('d', 'd', -2, 2, 0.1, 0.6), S('s', 'step', 0, 2, 0.02, 1, 'first √(T*T), then S', {color: 'ink'})],
    compute({a, b, c, d, s}) {
      const M = [[a, b], [c, d]];
      const e = jacobi(mm(tr(M), M));
      const V = cols(...e.map((x) => x.vector));
      const R = mm(V, mm(diag(e.map((x) => Math.sqrt(Math.max(x.value, 0)))), tr(V)));
      const ok = Math.abs(det2(M)) > 0.02;
      const k = det2(R);
      const Q = ok ? mm(M, [[R[1][1] / k, -R[0][1] / k], [-R[1][0] / k, R[0][0] / k]]) : eye(2);
      const t = clamp(s - 1, 0, 1);
      const neg = ok && det2(Q) < 0;
      const g = Math.atan2(Q[1][0], Q[0][0]);
      const turnQ = mm(rot(g * t), [[1, 0], [0, neg ? 1 - 2 * t : 1]]);
      const X = mm(turnQ, morph(R, clamp(s, 0, 1)));
      const u = e.map((x) => mv(X, x.vector));
      return {
        panels: [PO('Unit circle and unit square', 3, [CIR(O, 1, {c: 'muted', w: 1, dash: 1}), F(ring(X), 'd', {fo: 0.08, w: 1.6}), tileOf(X, 'c'), e.map((x) => L([O, x.vector], {c: 'muted', w: 1.2, dash: 1})), arrow(u[0], '', 'a'), arrow(u[1], '', 'b')])],
        stats: [['stretch factors', e.map((x) => num(Math.sqrt(Math.max(x.value, 0)))).join(' and ')], ['S is', !ok ? 'not unique' : neg ? 'a flip' : `a turn by ${num(deg(g), 0)}°`]],
        note: s <= 1 ? 'The first factor is positive: it only stretches along two perpendicular lines. The arrows stay on their dashed lines.' : 'S is an isometry: the ellipse keeps its shape and is turned (or flipped) into place.',
      };
    },
  },
  ellipsoid: {
    title: 'What happens to volume',
    subtitle: 'A ball becomes an ellipsoid with half-axes s₁, s₂, s₃',
    formula: '$\\operatorname{volume}T(\\Omega)=s_1s_2s_3\\cdot\\operatorname{volume}\\Omega$',
    params: [S('a', 's₁', 0, 2, 0.05, 1.7, '', {color: 'a'}), S('b', 's₂', 0, 2, 0.05, 1.1, '', {color: 'b'}), S('c', 's₃', 0, 2, 0.05, 0.6, '', {color: 'c'}), S('view', 'view', 0, 360, 2, 40, 'walk around it', DEG)],
    compute({a, b, c, view}) {
      const cam = cam3(view, 24);
      const s = [a, b, c];
      const ball = (k) => surface(cam, (u, v) => [k[0] * Math.cos(v) * Math.cos(u), k[1] * Math.cos(v) * Math.sin(u), k[2] * Math.sin(v)], [0, 2 * Math.PI, 24], [-Math.PI / 2, Math.PI / 2, 12], (x, y, z) => 0.22 + 0.12 * (z / k[2]), 'd');
      return {
        panels: [blank('The ball', [-2.2, 2.2], [-2.2, 2.2], ball([1, 1, 1])), blank('Its image', [-2.2, 2.2], [-2.2, 2.2], [ball(s.map((x) => Math.max(x, 0.001))), range(3).map((i) => arrow3(cam, eye(3)[i].map((x) => x * s[i]), '', tone(i)))])],
        stats: [['s₁ · s₂ · s₃', num(a * b * c, 3)], ['volume of the ball', num((4 * Math.PI) / 3)], ['volume of its image', num((4 * Math.PI * a * b * c) / 3)]],
        note: a * b * c === 0 ? 'One singular value is 0, so the image is flat and has volume 0. The map is not invertible.' : 'Turns and flips change no volume, so only the three stretch factors count. Every shape is scaled by the same number, not only balls.',
      };
    },
  },
};
export {VEC, opts, sub, lerp, sumText, matrixAt, T};

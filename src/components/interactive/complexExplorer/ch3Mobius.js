import * as C from './cx';
import {L, A, D, T, F, CIR, ANG, P, PO, arc, S, DEG, camera, right} from './draw';
import {mob, inverse, invert, circ3, curves, patch, chevron, polygon, toSphere, onSphere, globe, spot, isFar, unit, swap, sdiv, ONE, neg, cross} from './geom';

const {add, sub, mul, scale, conj, abs, arg, pol, rad, f, fz, fdeg, TAU, O} = C;
const show = (z, d = 2) => (isFar(z) ? '∞' : fz(z, d));

const KINDS = ['Elliptic', 'Hyperbolic', 'Loxodromic'].map((label, value) => ({value, label}));
/** log of the multiplier 𝔪 = ρe^{iα} for each kind. */
const logM = (k, al, rho) => [k === 0 ? 0 : Math.log(rho), k === 1 ? 0 : rad(al)];

/** Chapter 3, sections 3.5–3.9 (Möbius transformations). */
export const CH3_MOBIUS = {
  mobiusCircle: {
    title: 'A Möbius map carries circles to circles',
    subtitle: 'Complex inversion z ↦ 1/z in two steps, with the shaded side tracked',
    fig: '3.24 and 3.25',
    formula: '$\\text{the region to the left of }C\\;\\longmapsto\\;\\text{the region to the left of }\\tilde C$',
    params: [
      S('d', 'distance of C from 0', 0, 2.6, 0.01, 1.9),
      S('t', 'direction of C', 0, 360, 1, 35, '', DEG),
      S('r', 'radius', 0.2, 1.2, 0.01, 0.7, 'When C surrounds 0, its inside goes to the outside.'),
    ],
    compute({d, t, r}) {
      const c = pol(d, rad(t));
      const path = arc(c, r, 0, TAU, 360);
      const gap = d - r;
      const h = 3;
      const frame = [[-9, -9], [9, -9], [9, 9], [-9, 9]];
      const draw = (g, col, dash) => {
        const im = path.map(g);
        const inside = gap > 0.04;
        const at = [0.15, 0.48, 0.8].map((q) => Math.round(q * 360));
        return [
          inside ? patch(im, col, {w: 0, fo: 0.25}, 60) : [],
          curves(im, {c: col, w: 2.4, dash}, 30),
          at.map((i) => chevron(im.slice(i - 1, i + 2), 1, col)),
        ];
      };
      const outer = gap <= 0.04 && gap >= -0.04 ? null : circ3(...[0.5, 2.5, 4.5].map((s) => conj(invert(add(c, pol(r, s))))));
      return {
        panels: [PO('C (blue), its reflection in the unit circle (grey), and 1/z (orange)', h, [
          CIR(O, 1, {c: 'd', w: 1.4}),
          gap < -0.04 && outer ? F([...frame, frame[0], ...arc(outer.c, outer.r, 0, -TAU, 120)], 'b', {fo: 0.18, w: 0}) : [],
          draw((z) => z, 'a'),
          draw((z) => invert(z), 'muted', 1),
          draw((z) => conj(invert(z)), 'b'),
          D(O, '0', {at: [-1, 1]}),
          D(c, 'C', {c: 'a', r: 2}),
        ])],
        stats: [['C surrounds 0?', gap < 0 ? 'yes' : 'no'], ['image', Math.abs(gap) < 0.006 ? 'a line' : 'a circle'], ['image radius', Math.abs(gap) < 0.006 ? '∞' : f(r / Math.abs(d * d - r * r))]],
        note: gap < -0.04
          ? 'C winds round 0, so the arrows on the image run clockwise. The region to their left is the outside.'
          : 'The arrows on the orange circle still run anticlockwise, so inside goes to inside.',
      };
    },
  },

  mobiusOnSphere: {
    title: 'The four kinds of Möbius transformation',
    subtitle: 'Put the fixed points at the poles and only four motions are left',
    fig: '3.26',
    formula: '$z\\mapsto e^{i\\alpha}z\\qquad z\\mapsto\\rho z\\qquad z\\mapsto\\rho e^{i\\alpha}z\\qquad z\\mapsto z+T$',
    params: [
      {key: 'k', label: 'kind', default: 2, options: [...KINDS, {value: 3, label: 'Parabolic'}]},
      S('t', 'flow', 0, 1, 0.005, 0.2, 'Press ▶ to run the motion.', {loop: true, ms: 5000}),
      S('yaw', 'turn the view', 0, 360, 1, 20, '', DEG),
    ],
    compute({k, t, yaw}) {
      const cam = camera(rad(yaw), rad(30));
      const lines = k === 3
        ? [-2.4, -1.2, -0.5, 0, 0.5, 1.2, 2.4].map((y) => (s) => [Math.tan(s * 1.5), y])
        : k === 0
          ? [0.15, 0.35, 0.6, 1, 1.7, 2.9, 6].map((r) => (s) => pol(r, Math.PI * s))
          : C.range(k === 1 ? 12 : 6).map((j) => (s) => C.exp([3.6 * s, (TAU * j) / (k === 1 ? 12 : 6) + (k === 2 ? 5.5 * s : 0)]));
      const speed = k === 3 ? 0.35 : k === 0 ? 2 / 6 : 0.4;
      return {
        panels: [PO('Flow on the Riemann sphere', 1.25, [
          globe(cam, {lat: 0}),
          lines.map((g, j) => {
            const c = 'abcd'[j % 4];
            const path = C.sample((s) => toSphere(g(s)), -1, 1, 200);
            const beads = C.range(Math.round(2 / speed)).map((i) => -1 + (i + t) * speed).filter((s) => s < 1);
            return [onSphere(cam, path, {c, w: 1.8}), beads.map((s) => spot(cam, toSphere(g(s)), '', {c, r: 3.2}))];
          }),
          spot(cam, [0, 0, 1], '∞', {at: [0, -1]}),
          k === 3 ? [] : spot(cam, [0, 0, -1], '0', {at: [0, 1]}),
        ], {axes: false})],
        stats: [['fixed points', k === 3 ? 'only ∞ (double)' : '0 and ∞'], ['multiplier', ['e^iα: pure turn', 'ρ: pure stretch', 'ρe^iα: both', '1'][k]], ['name in relativity', ['rotation', 'boost', 'four-screw', 'null rotation'][k]]],
        note: ['Every point travels along a circle of latitude.', 'Points leave 0 along meridians and gather at ∞.', 'Turning and stretching together give spirals that cut every meridian at the same angle.', 'All the circles are tangent to one another at ∞.'][k],
      };
    },
  },

  crossRatio: {
    title: 'Three points decide everything',
    subtitle: 'The unique Möbius map that sends q, r, s to 0, 1, ∞',
    fig: '3.27 and 3.28',
    formula: '$w=[z,q,r,s]=\\dfrac{(z-q)(r-s)}{(z-s)(r-q)}$',
    params: [
      S('m', '|z|', 0, 1.6, 0.01, 0.7, 'At |z| = 1 the cross-ratio becomes real.'),
      S('t', 'arg z', 0, 360, 1, 20, '', DEG),
      S('b', 'position of r', 100, 200, 1, 110, 'q sits at 40° and s at 250°.', {unit: '°'}),
    ],
    compute({m, t, b}) {
      const [q, r, s] = [pol(1, rad(40)), pol(1, rad(b)), pol(1, rad(250))];
      const k = C.div(sub(r, s), sub(r, q));
      const M = [k, neg(mul(k, q)), ONE, neg(s)];
      const z = pol(m, rad(t));
      const w = mob(M, z);
      const rings = [0.25, 0.5, 0.75].map((x) => arc(O, x, 0, TAU, 160));
      const rays = C.range(8).map((j) => C.sample((x) => pol(x, (TAU * j) / 8), 0, 0.995, 60));
      const cols = ['b', 'c', 'd'];
      return {
        panels: [
          PO('z-plane', 1.7, [
            F(arc(O, 1, 0, TAU), 'a', {fo: 0.12, w: 0}),
            rings.map((p) => L(p, {c: 'muted', w: 0.9})),
            rays.map((p) => L(p, {c: 'muted', w: 0.9})),
            CIR(O, 1, {c: 'a', w: 2.4}),
            [75, 170, 320].map((x) => chevron(arc(O, 1, rad(x), rad(x + 3), 3), 1, 'a')),
            [q, r, s].map((p, j) => D(p, 'qrs'[j], {c: cols[j], r: 5})),
            D(z, 'z'),
          ], {axes: false}),
          P('w-plane', [-2.6, 3.4], [-2.6, 3.4], [
            F([[-9, 0], [9, 0], [9, 9], [-9, 9]], 'a', {fo: 0.12, w: 0}),
            rings.map((p) => curves(p.map((x) => mob(M, x)), {c: 'muted', w: 0.9}, 20)),
            rays.map((p) => curves(p.map((x) => mob(M, x)), {c: 'muted', w: 0.9}, 20)),
            L([[-9, 0], [9, 0]], {c: 'a', w: 2.4}),
            D([0, 0], 'q̃ = 0', {c: 'b', r: 5, at: [-0.4, 1]}),
            D([1, 0], 'r̃ = 1', {c: 'c', r: 5, at: [0.4, 1]}),
            T([2.4, 0.35], 's̃ = ∞ →', {c: 'd', size: 13}),
            abs(w) < 60 ? D(w, 'w') : [],
          ]),
        ],
        stats: [['w = [z, q, r, s]', show(w)], ['side of C', Math.abs(m - 1) < 0.004 ? 'on C: w is real' : m < 1 ? 'inside: Im w > 0' : 'outside: Im w < 0']],
        note: 'Going from q to r to s, the disc is on the left of C. Going from 0 to 1 to ∞, the upper half-plane is on the left of the real axis. So the disc fills the upper half-plane.',
      };
    },
  },

  mobiusMatrix: {
    title: 'A Möbius map is a matrix in disguise',
    subtitle: 'Multiply a vector by the matrix; read off the ratio of its entries',
    formula: '$\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}\\begin{pmatrix}z_1\\\\z_2\\end{pmatrix}\\;\\longleftrightarrow\\;\\dfrac{az+b}{cz+d},\\quad z=\\dfrac{z_1}{z_2}$',
    params: [
      S('a', 'a', -2, 3, 0.1, 2),
      S('b', 'b', -2, 2, 0.1, 1),
      S('c', 'c', -2, 2, 0.1, 1),
      S('d', 'd', -2, 3, 0.1, 1),
      S('t', 'starting direction', 0, 180, 1, 100, 'The direction of the first vector.', {unit: '°'}),
      S('n', 'steps', 0, 8, 1, 4, 'Apply the matrix again and again.'),
    ],
    compute({a, b, c, d, t, n}) {
      const step = ([x, y]) => [a * x + b * y, c * x + d * y];
      const det = a * d - b * c;
      const tr = a + d;
      const disc = tr * tr - 4 * det;
      const vs = [pol(1.2, rad(t))];
      for (let k = 0; k < n; k++) {
        const w = step(vs[k]);
        if (abs(w) < 1e-9) break;
        vs.push(pol(1.2 + 0.12 * (k + 1), arg(w))); // only the direction matters
      }
      const eig = disc >= 0 ? [1, -1].map((s) => (tr + s * Math.sqrt(disc)) / 2) : [];
      const eigV = eig.map((l) => unit(Math.abs(b) > 1e-9 ? [b, l - a] : Math.abs(l - a) < 1e-9 ? [1, Math.abs(a - d) < 1e-9 ? 0 : c / (a - d)] : [0, 1]));
      const fixed = eigV.map((v) => (Math.abs(v[1]) < 1e-9 ? Infinity : v[0] / v[1]));
      const onLine = (v) => (Math.abs(v[1]) < 0.02 ? null : [v[0] / v[1], 1]);
      return {
        panels: [P('Directions (z₁, z₂); the ratio is read on the line z₂ = 1', [-3.4, 3.4], [-1.6, 2.6], [
          eigV.map((v) => L([scale(v, -9), scale(v, 9)], {c: 'c', w: 2, dash: 1})),
          L([[-9, 1], [9, 1]], {c: 'd', w: 2}),
          vs.map((v, k) => {
            const p = onLine(v);
            return [
              p ? L([O, p], {c: 'muted', w: 0.9, dash: 1}) : [],
              A(O, v, {c: k === 0 ? 'a' : 'b', o: k === 0 || k === vs.length - 1 ? 1 : 0.45}),
              p ? D(p, k === 0 || k === vs.length - 1 ? `z_{${k}}` : '', {c: k === 0 ? 'a' : 'b', r: 3.5, at: [0.2, -1]}) : [],
            ];
          }),
        ])],
        stats: [
          ['determinant', f(det)],
          ['eigenvalues', disc >= 0 ? eig.map((x) => f(x)).join(',  ') : `${f(tr / 2)} ± ${f(Math.sqrt(-disc) / 2)}i`],
          ['real fixed points', Math.abs(det) < 1e-9 ? 'singular matrix' : disc >= 0 ? fixed.map((x) => f(x, 3)).join(',  ') : 'none (a conjugate pair)'],
          ['latest ratio', ((v) => (Math.abs(v[1]) < 1e-6 ? '∞' : f(v[0] / v[1], 3)))(vs[vs.length - 1])],
        ],
        note: Math.abs(det) < 1e-9
          ? 'The determinant is 0, so everything is crushed to one direction: this is not a Möbius transformation.'
          : 'Eigenvectors (green) keep their direction, so they mark the fixed points. With the starting matrix, the ratios approach the golden ratio 1.618.',
      };
    },
  },

  mobiusFlow: {
    title: 'See any Möbius map by moving its fixed points',
    subtitle: 'Send ξ₊ to 0 and ξ₋ to ∞, turn and stretch there, then come back',
    fig: '3.29, 3.30, 3.31 and 3.32',
    formula: '$\\dfrac{w-\\xi_+}{w-\\xi_-}=\\mathfrak m\\,\\dfrac{z-\\xi_+}{z-\\xi_-},\\qquad \\mathfrak m=\\rho e^{i\\alpha}$',
    params: [
      {key: 'k', label: 'kind', default: 2, options: KINDS},
      S('t', 'apply M (number of times)', -4, 4, 0.02, 0, 'Press ▶ to let the tiles flow.', {ms: 9000}),
      S('al', 'α', 10, 120, 1, 40, 'Rotation in 𝔪 (not used by hyperbolic).', {unit: '°'}),
      S('rho', 'ρ', 1.1, 3, 0.05, 1.6, 'Stretch in 𝔪 (not used by elliptic).'),
    ],
    compute({k, t, al, rho}) {
      const g = logM(k, al, rho);
      const [p, q] = [[-1, -0.25], [1, 0.25]]; // ξ₊ and ξ₋
      const back = inverse([ONE, neg(p), ONE, neg(q)]);
      const go = (u) => mob(back, C.exp(u));
      // Flow lines in log-coordinates: horizontal, vertical or slanted straight lines.
      const rays = C.range(12).map((j) => C.sample((s) => [s, (TAU * j) / 12 + (k === 2 ? (g[1] / g[0]) * s : 0)], -5, 5, 300));
      const rings = [-2.4, -1.6, -0.9, -0.4, 0, 0.4, 0.9, 1.6, 2.4].map((s) => C.sample((a) => [s, a], 0, TAU, 240));
      const flow = k === 0 ? rings : k === 1 ? rays : rays.filter((_, j) => j % 3 === 0);
      const other = k === 0 ? rays : k === 1 ? rings : [];
      const base = k === 0 ? [-0.5, 1.4] : k === 1 ? [-0.2, 2.2] : [0, 2.4];
      const size = k === 0 ? [0.45, g[1] / 2] : k === 1 ? [g[0] / 2, 0.5] : [g[0] / 2, 0.55];
      const tile = (n) => {
        const o = add(base, scale(g, n + t));
        const top = k === 2 ? [size[0], (g[1] / g[0]) * size[0]] : [size[0], 0];
        return polygon([o, add(o, top), add(o, top, [0, size[1]]), add(o, [0, size[1]])], 14);
      };
      const tiles = C.range(k === 0 ? Math.min(9, Math.floor(360 / al)) : 9).map((n) => n - (k === 0 ? 0 : 4));
      const H = 2.6;
      return {
        panels: [
          P('z-plane', [-3.3, 3.3], [-H, H], [
            other.map((l) => curves(l.map(go), {c: 'muted', w: 0.8, dash: 1}, 16)),
            flow.map((l) => [curves(l.map(go), {c: 'a', w: 1.3}, 16), [0.3, 0.45, 0.7].map((a) => chevron(l.map(go), a, 'a'))]),
            tiles.map((n) => patch(tile(n).map(go), n === 0 ? 'b' : 'ink', {fo: n === 0 ? 0.9 : 0.6}, 14)),
            D(p, 'ξ_{+}', {c: 'd', r: 5, at: [-1, 1]}),
            D(q, 'ξ_{−}', {c: 'd', r: 5, at: [1, 1]}),
          ], {axes: false}),
          PO('After F: the map is just multiplication by 𝔪', 4, [
            other.map((l) => curves(l.map(C.exp), {c: 'muted', w: 0.8, dash: 1}, 12)),
            flow.map((l) => curves(l.map(C.exp), {c: 'a', w: 1.3}, 12)),
            tiles.map((n) => patch(tile(n).map(C.exp), n === 0 ? 'b' : 'ink', {fo: n === 0 ? 0.9 : 0.6}, 14)),
            D(O, '0', {c: 'd', r: 5, at: [-1, 1]}),
          ], {axes: false}),
        ],
        stats: [['multiplier 𝔪', k === 0 ? `e^(${al}°i)` : k === 1 ? f(rho) : `${f(rho)} e^(${al}°i)`], ['near ξ₊', ['pure rotation', 'expansion', 'spiral out'][k]], ['near ξ₋', ['opposite rotation', 'contraction', 'spiral in'][k]]],
        note: 'Each black tile is carried onto the next one by a single application of M. The orange tile is the same tile in both pictures.',
      };
    },
  },

  mobiusParabolic: {
    title: 'The parabolic case: one fixed point',
    subtitle: 'Send ξ to ∞ and the map becomes a translation',
    fig: '3.33',
    formula: '$\\dfrac1{w-\\xi}=\\dfrac1{z-\\xi}+T$',
    params: [
      S('t', 'apply M (number of times)', -3, 3, 0.02, 0, 'Press ▶ to let the tiles flow.', {ms: 8000}),
      S('T', '|T|', 0.3, 1, 0.05, 0.6),
      S('a', 'arg T', -90, 90, 1, -20, 'Turns the whole picture.', {unit: '°'}),
    ],
    compute({t, T: size, a}) {
      const u = pol(1, rad(a));
      const g = size;
      const grid = (z) => mul(z, u);
      const back = (w) => sdiv(ONE, w);
      const ks = C.range(13).map((k) => (k - 6) * (g / 2) + g / 4);
      const along = ks.map((y) => C.sample((x) => grid([Math.tan(x), y]), -1.5, 1.5, 300));
      const acrossL = ks.map((x) => C.sample((y) => grid([x, Math.tan(y)]), -1.5, 1.5, 300));
      const row = Math.round((0.55 - g / 4) / (g / 2)) * (g / 2) + g / 4; // a strip that stays clear of ∞
      const tile = (n) => polygon([[0, 0], [1, 0], [1, 1], [0, 1]].map(([x, y]) => grid([(n + t) * g + (x * g) / 2 - g / 4, y * (g / 2) + row])), 12);
      return {
        panels: [
          PO('z-plane, with ξ = 0', 3, [
            acrossL.map((l) => curves(l.map(back), {c: 'muted', w: 0.8, dash: 1}, 14)),
            along.map((l) => [curves(l.map(back), {c: 'a', w: 1.3}, 14), chevron(l.map(back), 0.5, 'a')]),
            C.range(9).map((n) => patch(tile(n - 4).map(back), n === 4 ? 'b' : 'ink', {fo: n === 4 ? 0.9 : 0.6}, 14)),
            D(O, 'ξ', {c: 'd', r: 5, at: [1, 1]}),
          ], {axes: false}),
          PO('After G(z) = 1/(z − ξ)', 2.6, [
            acrossL.map((l) => curves(l, {c: 'muted', w: 0.8, dash: 1}, 14)),
            along.map((l) => curves(l, {c: 'a', w: 1.3}, 14)),
            C.range(9).map((n) => patch(tile(n - 4), n === 4 ? 'b' : 'ink', {fo: n === 4 ? 0.9 : 0.6}, 14)),
            A(scale(u, -1.9), scale(u, -1.9 + g), {c: 'd', label: 'T', w: 2.6}),
          ], {axes: false}),
        ],
        stats: [['fixed points', 'one, counted twice'], ['multiplier', '1']],
        note: 'All the blue circles touch each other at ξ. Points flow round them, leaving ξ on one side and returning on the other.',
      };
    },
  },

  mobiusReflections: {
    title: 'Two reflections make a Möbius map',
    subtitle: 'Reflect in circle A, then in circle B',
    fig: '3.34, 3.35 and 3.36',
    formula: '$M=\\mathfrak R_B\\circ\\mathfrak R_A$',
    params: [
      {key: 'k', label: 'circles A and B', default: 0, options: [{value: 0, label: 'Cross: elliptic'}, {value: 1, label: 'Miss: hyperbolic'}, {value: 2, label: 'Touch: parabolic'}]},
      S('q', 'separation', 0.2, 1, 0.01, 0.6, 'Angle, ratio or gap between A and B.'),
      S('s', 'turn A and B together', -1.2, 1.2, 0.01, 0, 'The grey start and green finish do not change.'),
    ],
    compute({k, q, s}) {
      const [p, r] = [[-1, 0], [1, 0]];
      const back = inverse([ONE, neg(p), ONE, neg(r)]);
      // u-coordinates: logarithm of w for the first two cases, w itself for the parabolic one.
      const toW = (u) => (k === 2 ? u : C.exp(u));
      const toZ = (u) => (k === 2 ? sdiv(ONE, u) : mob(back, C.exp(u)));
      const ax = k === 0 ? 1 : 0; // the coordinate in which A and B are constant
      const at = k === 0 ? 1.9 : k === 1 ? -0.9 : 0.5;
      const [a, b] = [at + s * 0.6, at + s * 0.6 + q];
      const flip = (c) => (u) => (ax === 1 ? [u[0], 2 * c - u[1]] : [2 * c - u[0], u[1]]);
      const wall = (c) => C.sample((x) => (ax === 1 ? [x, c] : k === 1 ? [c, x] : [c, Math.tan(x / 2.1)]), k === 1 ? 0 : k === 0 ? -6 : -3.2, k === 1 ? TAU : k === 0 ? 6 : 3.2, 300);
      const flag = (k === 0 ? [[-1, 1.1], [0.2, 1.1], [-1, 1.75]] : k === 1 ? [[-1.7, 1.9], [-1, 1.9], [-1.7, 3]] : [[-0.1, 0.5], [0.42, 0.5], [-0.1, 1.5]]);
      const tri = polygon(flag, 14);
      const one = tri.map(flip(a));
      const two = one.map(flip(b));
      const lattice = (h) => [
        (k === 0 ? C.range(12).map((j) => C.sample((x) => [x, (TAU * j) / 12], -5, 5, 200)) : k === 1 ? C.range(9).map((j) => C.sample((x) => [(j - 4) * 0.6, x], 0, TAU, 200)) : C.range(9).map((j) => C.sample((x) => [(j - 4) * 0.5, Math.tan(x)], -1.5, 1.5, 200))).map((l) => curves(l.map(h), {c: 'muted', w: 0.8}, 12)),
      ];
      const scene = (h, lim) => [
        lattice(h),
        curves(wall(a).map(h), {c: 'a', w: 2.6}, lim),
        curves(wall(b).map(h), {c: 'b', w: 2.6}, lim),
        patch(tri.map(h), 'ink', {fo: 0.35}, 14),
        patch(one.map(h), 'a', {fo: 0.2, dash: 1}, 14),
        patch(two.map(h), 'c', {fo: 0.55}, 14),
      ];
      const H = k === 2 ? 2.4 : k === 0 ? 2.8 : 2.6;
      return {
        panels: [
          PO('z-plane: A (blue), B (orange)', 2.4, [scene(toZ, 14), k === 2 ? D(O, 'ξ', {c: 'd'}) : [D(p, 'ξ_{+}', {c: 'd', at: [-1, 1]}), D(r, 'ξ_{−}', {c: 'd', at: [1, 1]})]], {axes: false}),
          PO('With the fixed points moved away', H, [scene(toW, 14), k === 2 ? [] : D(O, '0', {c: 'd', at: [-1, 1]})], {axes: false}),
        ],
        stats: [
          ['A and B', ['meet at ξ₊ and ξ₋', 'do not meet', 'touch at ξ'][k]],
          ['result on the right', [`rotation by ${f(C.deg(2 * q))}°`, `stretch by ${f(Math.exp(2 * q))}`, `shift by ${f(2 * q)}`][k]],
          ['separation', [`angle ${f(C.deg(q))}°`, `ratio ${f(Math.exp(q))}`, `gap ${f(q)}`][k]],
        ],
        note: 'The result depends only on the separation of the mirrors, not on where the pair sits. A loxodromic map needs both kinds at once, so it takes four reflections.',
      };
    },
  },

  discAutomorphism: {
    title: 'Mapping the disc to itself',
    subtitle: 'M swaps a and 0, and keeps the unit circle in place',
    fig: '3.37, 3.38 and 3.39',
    formula: '$M_a(z)=\\dfrac{z-a}{\\bar a z-1}$',
    params: [
      S('r', '|a|', 0, 0.95, 0.01, 0.6),
      S('t', 'arg a', 0, 360, 1, 165, '', DEG),
      S('s', 'turn about ξ₊', 0, 1, 0.01, 1, 'M is a half-turn: 0 is the start and 1 is the finished map.'),
      S('p', 'position of z', 0, 360, 1, 60, '', DEG),
    ],
    compute({r, t, s, p}) {
      const a = pol(r, rad(t));
      const M = swap(a);
      const xi = r < 1e-6 ? O : scale(a, (1 - Math.sqrt(1 - r * r)) / (r * r));
      const S0 = swap(xi);
      const partial = (z) => mob(S0, mul(pol(1, Math.PI * s), mob(S0, z)));
      const z = pol(0.55, rad(p));
      const grid = [...[0.25, 0.5, 0.75].map((x) => arc(O, x, 0, TAU, 120)), ...C.range(8).map((j) => C.sample((x) => pol(x, (TAU * j) / 8), 0, 1, 40))];
      const J = r > 0.02 ? {c: scale(a, 1 / (r * r)), R: Math.sqrt(1 / (r * r) - 1)} : null;
      const flag = polygon([[0.45, 0], [0.7, 0], [0.7, 0.25]], 10);
      return {
        panels: [
          PO('Before', 1.25, [
            grid.map((l) => L(l, {c: 'a', w: 1})),
            F(flag, 'ink', {fo: 0.7}),
            CIR(O, 1, {w: 2.6, c: 'ink'}),
            J ? L(arc(J.c, J.R, 0, TAU, 400).filter((q) => abs(q) < 1.001).sort((u, v) => cross(u, a) - cross(v, a)), {c: 'd', dash: 1}) : [],
            D(O, '0', {c: 'a', at: [1, 1]}),
            D(a, 'a', {c: 'b'}),
            D(xi, 'ξ_{+}', {c: 'd', at: [0, -1]}),
            D(z, 'z', {open: 1}),
          ], {axes: false}),
          PO('After', 1.25, [
            grid.map((l) => L(l.map(partial), {c: 'a', w: 1})),
            F(flag.map(partial), 'ink', {fo: 0.7}),
            CIR(O, 1, {w: 2.6, c: 'ink'}),
            D(partial(O), 'image of 0', {c: 'a'}),
            D(partial(a), 'image of a', {c: 'b', at: [0.4, 1]}),
            D(xi, '', {c: 'd'}),
            D(partial(z), '', {open: 1}),
          ], {axes: false}),
        ],
        stats: [['a', fz(a)], ['fixed point ξ₊', fz(xi)], ['M(z)', fz(mob(M, z))], ['M(M(z)) = z', fz(mob(M, mob(M, z)))]],
        note: 'The dashed circle J is orthogonal to the rim. M is a reflection in J followed by a reflection in the diameter through a, and J crosses that diameter at ξ₊.',
      };
    },
  },
};

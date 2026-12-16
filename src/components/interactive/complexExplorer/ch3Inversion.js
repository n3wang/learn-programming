import * as C from './cx';
import {L, A, D, T, F, CIR, ANG, P, PO, arc, S, DEG, camera, right, fit, graph} from './draw';
import {invert, mirror, circ3, curves, patch, chevron, polygon, toSphere, fromSphere, onSphere, globe, spot, v3, isFar, unit, dot} from './geom';

const {add, sub, mul, scale, conj, abs, arg, pol, rad, f, fz, fdeg, TAU, O} = C;

/** Circle through z that cuts the circle |w| = R at right angles; `s` slides its centre along the bisector. */
const orthoCircle = (z, s, R = 1) => {
  const w = invert(z, O, R);
  const m = C.mid(z, w);
  const n = mul([0, 1], unit(z));
  const c = add(m, scale(n, s));
  return {c, r: abs(sub(c, z))};
};

/** A horizontal plane z = h drawn in perspective as a pale parallelogram. */
export const sheet = (cam, s, h = 0, o = {}) =>
  F([[-s, -s], [s, -s], [s, s], [-s, s]].map(([x, y]) => cam.at(x, y, h)), 'muted', {fo: 0.1, w: 1, ...o});

const YAW = S('yaw', 'turn the view', 0, 360, 1, 30, '', DEG);

/** Chapter 3, sections 3.1–3.4 (inversion, its applications, the Riemann sphere). */
export const CH3_INVERSION = {
  inversion: {
    title: 'Inversion: reflection in a circle',
    subtitle: 'Same direction from q, reciprocal distance',
    fig: '3.1 and 3.2',
    formula: '$|\\tilde z-q|\\,|z-q|=R^2,\\qquad 1/z=\\overline{\\mathcal I_C(z)}$',
    params: [
      S('r', '|a|', 0.3, 3, 0.01, 1.7, 'Cross the circle and a trades places with its image.'),
      S('t', 'arg a', 0, 360, 1, 40, '', DEG),
      S('s', '|b|', 0.3, 3, 0.01, 0.65),
    ],
    compute({r, t, s}) {
      const a = pol(r, rad(t));
      const b = pol(s, rad(t) + 0.75);
      const [A1, B1] = [invert(a), invert(b)];
      const h = Math.max(1.5, ...[a, b, A1, B1].map(abs)) * 1.18;
      return {
        panels: [
          PO('1/a: reflect in C, then in the real axis', h, [
            CIR(O, 1, {c: 'd', w: 2}),
            L([O, r > 1 ? a : A1], {c: 'muted', dash: 1, w: 1}),
            L([O, conj(A1)], {c: 'muted', dash: 1, w: 1}),
            L([A1, conj(A1)], {c: 'muted', dash: 1, w: 1}),
            D(a, 'a', {c: 'a', r: 5}),
            D(A1, 'ã', {c: 'b', at: [0.5, -1]}),
            D(conj(A1), '1/a', {c: 'c', at: [0.5, 1]}),
          ]),
          PO('Triangles qab and qb̃ã are similar', h, [
            CIR(O, 1, {c: 'd', w: 2}),
            F([O, a, b], 'a', {fo: 0.2}),
            F([O, A1, B1], 'b', {fo: 0.2}),
            D(O, 'q', {at: [-1, 1]}),
            D(a, 'a', {c: 'a'}),
            D(b, 'b', {c: 'a'}),
            D(A1, 'ã', {c: 'b'}),
            D(B1, 'b̃', {c: 'b'}),
          ]),
        ],
        stats: [['|a| · |ã|', f(abs(a) * abs(A1))], ['|ab|', f(abs(sub(a, b)))], ['|ãb̃|', f(abs(sub(A1, B1)))], ['|ab| / (|a||b|)', f(abs(sub(a, b)) / (r * s))]],
        note: 'The angle at q is shared, and the two sides that meet there are in the same ratio with their roles swapped. That forces |ãb̃| = R²|ab| / (|a||b|).',
      };
    },
  },

  inversionCircles: {
    title: 'Inversion sends circles to circles',
    subtitle: 'Push the blue circle through the centre q and watch its image become a line',
    fig: '3.3, 3.4 and 3.5',
    formula: '$\\text{circle}\\;\\longleftrightarrow\\;\\text{circle},\\qquad\\text{circle through }q\\;\\longleftrightarrow\\;\\text{line}$',
    params: [
      S('d', 'distance from q to the centre', 0, 3, 0.01, 1.9, 'The image is a line when this equals the radius.'),
      S('r', 'radius', 0.2, 1.6, 0.01, 0.8),
      S('t', 'direction', 0, 360, 1, 25, '', DEG),
    ],
    compute({d, r, t}) {
      const c = pol(d, rad(t));
      const R = 1.4;
      const go = (z) => invert(z, O, R);
      const pts = arc(c, r, 0, TAU, 360);
      const gap = Math.abs(d - r);
      const marks = [0.6, 1.9, 2.8, 4.4].map((s) => add(c, pol(r, s + rad(t))));
      const r2 = (R * R * r) / Math.abs(d * d - r * r);
      const normal = unit(d > 0 ? c : [1, 0]);
      const foot = scale(normal, (R * R) / (d + r));
      const line = [-12, 12].map((s) => add(foot, scale(mul([0, 1], normal), s)));
      return {
        panels: [PO('Circle of inversion K (purple)', 4, [
          CIR(O, R, {c: 'd', dash: 1}),
          marks.map((m) => (abs(go(m)) < 12 ? L([O, abs(m) > abs(go(m)) ? m : go(m)], {c: 'muted', w: 0.9, dash: 1}) : [])),
          F(pts, 'a', {fo: 0.12, w: 2.4}),
          gap < 0.006 ? L(line, {c: 'b', w: 2.4}) : curves(pts.map(go), {c: 'b', w: 2.4}, 30),
          marks.map((m) => [D(m, '', {c: 'a', r: 3.5}), abs(go(m)) < 12 ? D(go(m), '', {c: 'b', r: 3.5}) : []]),
          D(O, 'q', {at: [-1, 1]}),
        ], {axes: false})],
        stats: [['nearest point to q', f(gap)], ['image radius', gap < 0.006 ? '∞ (a line)' : f(r2)], ['image is', gap < 0.006 ? 'a straight line' : 'a circle']],
        note: gap < 0.006
          ? 'The circle passes through q, and q goes to ∞, so the image is a line. It is parallel to the tangent at q.'
          : d < r ? 'q is inside the circle, so the inside of the blue circle goes to the outside of the orange one.' : 'Points near q are flung far away; points on K do not move at all.',
      };
    },
  },

  orthogonalCircles: {
    title: 'Finding z̃ with two orthogonal circles',
    subtitle: 'Every circle through z that cuts K at right angles also passes through z̃',
    fig: '3.6, 3.7 and 3.9',
    formula: '$\\mathcal I_K(C)=C\\;\\Longleftrightarrow\\;C\\perp K$',
    params: [
      S('r', '|z|', 0.3, 2.6, 0.01, 1.8),
      S('t', 'arg z', 0, 360, 1, 30, '', DEG),
      S('s', 'slide the first circle', -2, 2, 0.02, 0.7, 'Its centre moves along the bisector of z and z̃.'),
      S('n', 'extra circles', 0, 9, 1, 4, 'Show more of the family.'),
    ],
    compute({r, t, s, n}) {
      const z = pol(Math.abs(r - 1) < 0.005 ? r + 0.01 : r, rad(t));
      const w = invert(z);
      const cs = [orthoCircle(z, s), orthoCircle(z, s - 1.6)];
      const meet = (k) => {
        // Where the circle (c, r) crosses the unit circle: c·p = 1 because the two are orthogonal.
        const D2 = abs(k.c);
        const h = Math.sqrt(Math.max(0, 1 - 1 / (D2 * D2)));
        const u = unit(k.c);
        return [1, -1].map((q) => add(scale(u, 1 / D2), scale(mul([0, 1], u), q * h)));
      };
      return {
        panels: [PO('K is the purple circle', 3.2, [
          C.range(n).map((k) => {
            const q = orthoCircle(z, (k - (n - 1) / 2) * 0.8 + 0.1);
            return CIR(q.c, q.r, {w: 0.9});
          }),
          CIR(O, 1, {c: 'd', w: 2.4}),
          cs.map((k, i) => [
            CIR(k.c, k.r, {c: 'ab'[i], w: 2.2}),
            meet(k).map((p) => right(p, scale(p, -1), mul([0, 1], p), 0.16)),
          ]),
          L([O, scale(unit(z), 3)], {c: 'muted', dash: 1, w: 1}),
          D(z, 'z', {r: 5, at: [0.4, -1]}),
          D(w, 'z̃', {r: 5, open: 1, at: [0.4, 1]}),
          D(O, 'q', {at: [-1, 1]}),
        ], {axes: false})],
        stats: [['|z|', f(abs(z))], ['|z̃|', f(abs(w))], ['second crossing, circle 1', fz(mirror(z, cs[0].c, cs[1].c))], ['z̃ = 1/z̄', fz(w)]],
        note: 'Straighten K into a line and this becomes ordinary reflection: every circle centred on the mirror that passes through z also passes through its reflection.',
      };
    },
  },

  inversionAngles: {
    title: 'Inversion reverses angles, so 1/z preserves them',
    subtitle: 'Two curves through p, their reflections in K, and then a flip in the real axis',
    fig: '3.8 and 3.10',
    formula: '$\\theta\\;\\xrightarrow{\\;\\mathcal I_C\\;}\\;-\\theta\\;\\xrightarrow{\\;\\text{conjugate}\\;}\\;\\theta$',
    params: [
      S('h', 'angle θ between the curves', -170, 170, 1, 50, '', {unit: '°'}),
      S('r', '|p|', 1.15, 2.6, 0.01, 1.9),
      S('t', 'arg p', 10, 170, 1, 48, '', {unit: '°'}),
    ],
    compute({h, r, t}) {
      const p = pol(r, rad(t));
      const dirs = [rad(15), rad(15 + h)];
      // Circular arcs through p with the two chosen tangent directions.
      const bend = [0.9, -0.7];
      const curve = (k) => C.sample((s) => add(p, C.mul(pol(1, dirs[k]), [Math.sin(bend[k] * s) / bend[k], (1 - Math.cos(bend[k] * s)) / bend[k]])), -0.75, 0.75, 50);
      const maps = [(z) => z, (z) => invert(z), (z) => conj(invert(z))];
      const tangent = (go, k) => {
        const e = 1e-4;
        return arg(sub(go(add(p, pol(e, dirs[k]))), go(p)));
      };
      const turns = maps.map((go) => {
        const a = tangent(go, 0);
        let d = tangent(go, 1) - a;
        while (d > Math.PI) d -= TAU;
        while (d < -Math.PI) d += TAU;
        return [a, d];
      });
      const scene = (i) => {
        const q = maps[i](p);
        const R = [0.38, 0.2, 0.2][i];
        return [
          [0, 1].map((k) => L(curve(k).map(maps[i]), {c: 'ab'[k], w: 2.4, dash: k === 1})),
          ANG(q, turns[i][0], turns[i][0] + turns[i][1], R, i === 1 ? '−θ' : 'θ', {c: i === 1 ? 'd' : 'c'}),
          D(q, '', {r: 3.5}),
          T(add(q, pol(0.08, rad(t))), ['p', 'p̃', '1/p'][i], {push: i === 2 ? -rad(t) : rad(t) + 2}),
        ];
      };
      return {
        panels: [P('p, its inverse p̃, and 1/p', [-2.4, 3.2], [-1.4, 3], [CIR(O, 1, {c: 'muted', w: 2}), scene(0), scene(1), scene(2)])],
        stats: [['at p', fdeg(turns[0][1])], ['after inversion', fdeg(turns[1][1])], ['after z ↦ 1/z', fdeg(turns[2][1])]],
        note: 'A map that keeps the size and the sense of every angle is conformal. One that keeps the size but flips the sense is anticonformal. Two anticonformal maps in a row make a conformal one.',
      };
    },
  },

  inversionSymmetry: {
    title: 'Symmetric pairs stay symmetric',
    subtitle: 'If a and b are reflections of each other in K, their images are reflections in the image of K',
    fig: '3.11',
    formula: '$b=\\mathcal I_K(a)\\;\\Longrightarrow\\;\\tilde b=\\mathcal I_{\\tilde K}(\\tilde a)$',
    params: [
      S('r', 'distance of a from the centre of K', 0.15, 0.95, 0.01, 0.6, 'b moves outward as a moves inward.'),
      S('t', 'direction of a', 0, 360, 1, 75, '', DEG),
      S('x', 'move K', 2.1, 3.4, 0.01, 2.6, 'J is the large purple circle.'),
    ],
    compute({r, t, x}) {
      const k = [x, 0.2];
      const a = add(k, pol(r, rad(t)));
      const b = invert(a, k, 1);
      const R = 1.5;
      const go = (z) => invert(z, O, R);
      const im = circ3(...[0.4, 2.3, 4.2].map((s) => go(add(k, pol(1, s)))));
      const u = unit(sub(a, k));
      const helper = [0.9, -0.5].map((s) => {
        const c = add(C.mid(a, b), scale(mul([0, 1], u), s));
        return {c, r: abs(sub(c, a))};
      });
      const far = abs(b) < 0.12;
      return {
        panels: [P('Inversion in J', [-2, 5.4], [-2.8, 2.8], [
          CIR(O, R, {c: 'd', w: 2}),
          T([-1.15, 1.2], 'J', {c: 'd'}),
          CIR(k, 1, {c: 'a', w: 2.4}),
          CIR(im.c, im.r, {c: 'b', w: 2.4}),
          helper.map((h) => [CIR(h.c, h.r, {w: 0.9, dash: 1}), curves(arc(h.c, h.r, 0, TAU, 240).map(go), {c: 'muted', w: 0.9, dash: 1}, 12)]),
          D(a, 'a', {c: 'a', at: [-1, 0.6]}),
          D(b, 'b', {c: 'a', open: 1}),
          D(go(a), 'ã', {c: 'b', at: [-1, 0.6]}),
          far ? [] : D(go(b), 'b̃', {c: 'b', open: 1}),
        ], {axes: false})],
        stats: [['|a − k| · |b − k|', f(abs(sub(a, k)) * abs(sub(b, k)))], ['same product in K̃', f(abs(sub(go(a), im.c)) * abs(sub(go(b), im.c)), 3)], ['radius² of K̃', f(im.r ** 2, 3)]],
        note: 'The dashed circles through a and b are orthogonal to K. Inversion keeps circles and right angles, so their images are orthogonal to K̃ and meet at ã and b̃.',
      };
    },
  },

  sphereInversion: {
    title: 'Inversion in a sphere',
    subtitle: 'A plane turns into a sphere through the centre q',
    fig: '3.12',
    formula: '$q\\tilde b\\cdot qb=R^2\\;\\text{ in space, for every point }b\\text{ of the plane}$',
    params: [
      S('h', 'distance from q to the plane', 0.6, 2.4, 0.01, 1.5, 'Closer plane, larger image sphere.'),
      S('s', 'distance from a to b', 0, 2.6, 0.01, 1.5, 'b̃ heads for q as b moves away.'),
      S('p', 'direction of b', 0, 360, 1, 330, 'b̃ circles round with b.', DEG),
      YAW,
    ],
    compute({h, s, p, yaw}) {
      const cam = camera(rad(yaw), rad(18));
      const inv3 = (q) => v3.scale(q, 1 / v3.dot(q, q));
      const a = [0, 0, -h];
      const b = [...pol(s, rad(p)), -h];
      const [a1, b1] = [inv3(a), inv3(b)];
      const rad3 = 1 / (2 * h);
      const lift = (r) => arc(O, r, 0, TAU, 72).map(([x, y]) => [x, y, -h]);
      return {
        panels: [P('Sphere of inversion (purple), plane, and image sphere (orange)', [-3, 3], [-3.2, 1.5], [
          sheet(cam, 2.1, -h),
          [0.7, 1.4, 2.1].map((r) => L(lift(r).map((q) => cam.at(...q)), {c: 'muted', w: 0.9})),
          globe(cam, {c: [0, 0, -rad3], r: rad3, col: 'b', fo: 0.22}),
          [0.7, 1.4, 2.1].map((r) => onSphere(cam, lift(r).map(inv3), {c: 'b', w: 0.9}, [0, 0, -rad3])),
          globe(cam, {col: 'd', lat: 1, fo: 0.05}),
          L([O, cam.at(...a)], {c: 'muted', dash: 1, w: 1}),
          L([cam.at(...a), cam.at(...b)], {c: 'a', dash: 1, w: 1.4}),
          L([O, cam.at(...b)], {c: 'ink', w: 1.8}),
          D(O, 'q', {at: [-0.6, -1]}),
          D(cam.at(...a), 'a', {c: 'a', at: [-1, 0.6]}),
          D(cam.at(...b), 'b', {c: 'a', at: [1, 0.4]}),
          D(cam.at(...a1), 'ã', {c: 'b', at: [-1, 0.5]}),
          D(cam.at(...b1), 'b̃', {c: 'b', at: [1, -0.3]}),
        ], {axes: false})],
        stats: [['|qb|', f(Math.hypot(...b))], ['|qb̃|', f(Math.hypot(...b1))], ['image sphere diameter', f(1 / h)]],
        note: 'Every plane through the line qa shows the flat picture "line ↦ circle through q". Spinning that picture about the line gives "plane ↦ sphere through q".',
      };
    },
  },

  pappusChain: {
    title: 'The chain of touching circles',
    subtitle: 'One inversion straightens the whole chain into a stack of equal circles',
    fig: '3.14 and 3.15',
    formula: '$\\text{height of the centre of }C_n=2n\\,r_n$',
    params: [
      S('n', 'circle Cₙ to examine', 0, 6, 1, 3),
      S('a', 'size of the inner semicircle', 0.35, 0.85, 0.01, 0.66, 'The outer one has diameter 1.'),
    ],
    compute({n, a}) {
      const rho = (1 / a - 1) / 2;
      const m = (1 / a + 1) / 2;
      const back = (k) => {
        const c = [m, 2 * k * rho];
        const p = dot(c, c) - rho * rho;
        return {c: scale(c, 1 / p), r: rho / p};
      };
      const pick = back(n);
      const pow = dot(pick.c, pick.c) - pick.r ** 2; // inverting with this R² fixes Cₙ
      const up = (k) => ({c: [m * pow, 2 * k * rho * pow], r: rho * pow});
      const half = (d) => arc([d / 2, 0], d / 2, 0, Math.PI);
      const view = [[-0.06, 1.14], [-0.04, 0.78]];
      return {
        panels: [
          P('Chain between two semicircles', ...view, [
            F([...half(1), ...half(a).reverse()], 'muted', {fo: 0.12, w: 0}),
            L([[0, 0], [1.1, 0]], {w: 1}),
            L(half(1), {w: 2.2}),
            L(half(a), {w: 2.2}),
            C.range(9).map((k) => {
              const q = back(k);
              return k === n ? F(arc(q.c, q.r, 0, TAU), 'b', {w: 2.2}) : F(arc(q.c, q.r, 0, TAU), 'a', {fo: 0.12});
            }),
            L([[pick.c[0], 0], pick.c], {c: 'b', w: 1.6}),
            D(pick.c, '', {c: 'b', r: 3}),
            D([0, 0], 'q', {at: [0.6, -1]}),
          ], {axes: false}),
          P('After inversion in the dashed circle about q', ...view, [
            L([[0, 0], [1.1, 0]], {w: 1}),
            L([[pow, 0], [pow, 2]], {w: 2.2}),
            L([[pow / a, 0], [pow / a, 2]], {w: 2.2}),
            CIR([0, 0], Math.sqrt(pow), {c: 'd', dash: 1, w: 1.4}),
            C.range(12).map((k) => {
              const q = up(k);
              return F(arc(q.c, q.r, 0, TAU), k === n ? 'b' : 'a', {fo: k === n ? 0.2 : 0.12, w: k === n ? 2.2 : 1.2});
            }),
            L([[pick.c[0], 0], pick.c], {c: 'b', w: 1.6}),
            D([0, 0], 'q', {at: [0.6, -1]}),
          ], {axes: false}),
        ],
        stats: [['height of centre', f(pick.c[1], 4)], ['radius rₙ', f(pick.r, 4)], ['height ÷ radius', f(pick.c[1] / pick.r)], ['2n', f(2 * n)]],
        note: 'The inversion is chosen to cut Cₙ at right angles, so Cₙ does not move. In the straight stack its height is plainly 2n radii.',
      };
    },
  },

  orthoDiagonals: {
    title: 'A hidden circle in a kite-like quadrilateral',
    subtitle: 'Reflect the crossing point of perpendicular diagonals in all four sides',
    fig: '3.16 and 3.17',
    formula: '$\\text{diagonals}\\perp\\;\\Longrightarrow\\;\\text{the four reflections of }q\\text{ lie on one circle}$',
    params: [
      S('a', 'right arm', 0.4, 2, 0.01, 1.6),
      S('b', 'upper arm', 0.4, 2, 0.01, 1.2),
      S('c', 'left arm', 0.4, 2, 0.01, 0.9),
      S('d', 'lower arm', 0.4, 2, 0.01, 0.6),
    ],
    compute({a, b, c, d}) {
      const V = [[a, 0], [0, b], [-c, 0], [0, -d]];
      const R = V.map((v, k) => mirror(O, v, V[(k + 1) % 4]));
      const k = circ3(R[0], R[1], R[2]);
      const K = 1.1;
      const I = (z) => invert(z, O, K);
      const box = R.map(I);
      const k2 = circ3(box[0], box[1], box[2]);
      const h = Math.max(1.6, ...box.map((z) => Math.max(...z.map(Math.abs)))) * 1.35;
      return {
        panels: [
          PO('Reflections of q (orange)', 3.1, [
            F(V, 'a', {w: 2}),
            L([V[0], V[2]], {c: 'a'}),
            L([V[1], V[3]], {c: 'a'}),
            V.map((v) => CIR(v, abs(v), {w: 0.9, dash: 1})),
            CIR(k.c, k.r, {c: 'b', w: 2.4}),
            R.map((z) => [L([O, z], {c: 'muted', w: 1}), D(z, '', {c: 'b'})]),
            D(O, 'q', {at: [0.8, 1]}),
          ], {axes: false}),
          PO('The same picture inverted in q', h, [
            [box[0][0], box[1][0]].map((x) => L([[x, -20], [x, 20]], {c: 'muted', dash: 1, w: 1.2})),
            [box[0][1], box[2][1]].map((y) => L([[-20, y], [20, y]], {c: 'muted', dash: 1, w: 1.2})),
            CIR(k2.c, k2.r, {c: 'b', w: 2.4}),
            box.map((z) => D(z, '', {c: 'b'})),
            D(O, 'q'),
          ], {axes: false}),
        ],
        stats: [['radius of the circle', f(k.r, 3)], ['centre to the 4th point', f(abs(sub(R[3], k.c)), 3)]],
        note: 'Each reflected point is where two dashed circles, centred at neighbouring vertices, meet again. Those circles pass through q, so inversion turns them into lines, and the four points become corners of a rectangle.',
      };
    },
  },

  ptolemy: {
    title: 'Ptolemy’s theorem',
    subtitle: 'Invert about one corner: the other three line up, and lengths simply add',
    fig: '3.18',
    formula: '$[ad]\\,[bc]+[ab]\\,[cd]=[ac]\\,[bd]$',
    params: [
      S('b', 'position of b', 20, 110, 1, 80, 'All corners stay on the circle.', {unit: '°'}),
      S('c', 'position of c', 130, 220, 1, 165, '', {unit: '°'}),
      S('d', 'position of d', 240, 340, 1, 275, '', {unit: '°'}),
    ],
    compute({b, c, d}) {
      const at = (t) => pol(1, rad(100 + t));
      const V = [at(0), at(b), at(c), at(d)];
      const len = (i, j) => abs(sub(V[i], V[j]));
      const K = 1.75;
      const I = V.slice(1).map((z) => invert(z, V[0], K));
      const u = unit(sub(I[2], I[0]));
      const names = ['b', 'c', 'd'];
      const view = fit([...V, ...I, [-1, -1], [1, 1]], 1.4, 1.2);
      return {
        panels: [
          PO('Cyclic quadrilateral', 1.5, [
            CIR(O, 1),
            F(V, 'a', {w: 2}),
            L([V[0], V[2]], {c: 'b'}),
            L([V[1], V[3]], {c: 'b'}),
            V.map((v, k) => D(v, 'abcd'[k])),
          ], {axes: false}),
          P('Inverted about a', ...view, [
            CIR(O, 1),
            CIR(V[0], K, {c: 'd', dash: 1, w: 1.4}),
            L([add(I[0], scale(u, -9)), add(I[2], scale(u, 9))], {c: 'b', w: 1.2}),
            L([I[0], I[1]], {c: 'a', w: 3.4}),
            L([I[1], I[2]], {c: 'c', w: 3.4}),
            I.map((z, k) => [L([V[0], z], {c: 'muted', dash: 1, w: 1}), D(V[k + 1], names[k], {at: [-1, -0.4]}), D(z, `${names[k]}̃`, {c: 'b', at: [0.3, 1]})]),
            D(V[0], 'a'),
          ], {axes: false}),
        ],
        stats: [['[ad][bc]', f(len(0, 3) * len(1, 2), 3)], ['[ab][cd]', f(len(0, 1) * len(2, 3), 3)], ['sum', f(len(0, 3) * len(1, 2) + len(0, 1) * len(2, 3), 3)], ['[ac][bd]', f(len(0, 2) * len(1, 3), 3)]],
        note: 'On the right, b̃c̃ + c̃d̃ = b̃d̃ is obvious. Replacing each length by R²[xy] / ([ax][ay]) turns that into Ptolemy’s theorem.',
      };
    },
  },

  stereographic: {
    title: 'Stereographic projection',
    subtitle: 'Join p to the north pole N: the line pierces the sphere at p̂',
    fig: '3.19 and 3.20',
    formula: '$\\text{lines in }\\mathbb C\\;\\longleftrightarrow\\;\\text{circles on }\\Sigma\\text{ through }N$',
    params: [
      S('s', 'move p along the line', -6, 6, 0.02, 0.8, 'At either end p̂ closes in on N.'),
      S('d', 'distance of the line from 0', 0, 2.4, 0.01, 1.1),
      S('h', 'angle to the second line', 0, 90, 1, 40, 'Angles on the sphere match angles in the plane.', {unit: '°'}),
      YAW,
    ],
    compute({s, d, h, yaw}) {
      const cam = camera(rad(yaw), rad(24));
      const flat = (z) => cam.at(z[0], z[1], 0);
      const line = (t) => [t, -d];
      const p = line(s);
      const second = (t) => add(p, pol(t, rad(h)));
      const N = cam.at(0, 0, 1);
      const ph = toSphere(p);
      const wide = (g, c, o) => [
        L(C.sample(g, -3.2, 3.2, 2).map(flat), {c, w: 2, ...o}),
        onSphere(cam, C.sample((u) => toSphere(g(Math.tan(u))), -1.5706, 1.5706, 160), {c, w: 2.4}),
      ];
      const tangents = [[1, 0], pol(1, rad(h))].map((v) => {
        const q = toSphere(add(p, scale(v, 1e-4)));
        return v3.unit(v3.add(q, v3.scale(ph, -1)));
      });
      return {
        panels: [P('The sphere Σ and the plane ℂ', [-3.4, 3.4], [-2, 1.6], [
          sheet(cam, 2.6),
          L(arc(O, 1, 0, TAU).map(flat), {c: 'muted', w: 1.2}),
          globe(cam, {lat: 0}),
          wide(line, 'a', {}),
          wide(second, 'c', {}),
          L([N, flat(p)], {c: 'b', w: 1.6}),
          D(N, 'N', {at: [0, -1]}),
          D(flat(p), 'p', {c: 'b', at: [0.4, 1]}),
          spot(cam, ph, 'p̂', {c: 'b', at: [1, -0.6]}),
        ], {axes: false})],
        stats: [['p', fz(p)], ['height of p̂', f(ph[2])], ['angle in the plane', `${f(h)}°`], ['angle on the sphere', fdeg(Math.acos(Math.min(1, v3.dot(...tangents))))]],
        note: abs(p) < 1 ? 'p is inside the unit circle, so p̂ is on the southern hemisphere.' : 'p is outside the unit circle, so p̂ is on the northern hemisphere. The unit circle is the equator and does not move.',
      };
    },
  },

  sphereSlice: {
    title: 'A vertical slice through the Riemann sphere',
    subtitle: 'Inversion in the unit circle is just reflection in the equator',
    fig: '3.21 and 3.23',
    formula: '$|z|=\\cot(\\phi/2),\\qquad \\hat z\\leftrightarrow\\widehat{1/\\bar z}\\;\\text{ reflects }\\Sigma\\text{ in }\\mathbb C$',
    params: [S('p', 'angle φ from the north pole', 12, 168, 1, 52, 'Pass 90° to cross the equator.', {unit: '°'})],
    compute({p}) {
      const t = rad(p);
      const z = 1 / Math.tan(t / 2);
      const hat = [Math.sin(t), Math.cos(t)];
      const low = [Math.sin(t), -Math.cos(t)];
      const N = [0, 1];
      return {
        panels: [P('Slice through N, S and z', [-1.6, 3.4], [-1.4, 1.4], [
          L([[-5, 0], [12, 0]], {w: 2}),
          CIR(O, 1, {c: 'a', w: 2}),
          L([N, hat[1] >= 0 ? [z, 0] : hat], {c: 'b'}),
          L([N, low[1] >= 0 ? [1 / z, 0] : low], {c: 'c'}),
          L([hat, low], {c: 'muted', dash: 1}),
          L([O, hat], {w: 1.2}),
          L([[0, -1], hat], {c: 'muted', w: 1.2}),
          L([N, [0, -1]], {c: 'muted', w: 1.2}),
          ANG(O, Math.PI / 2, Math.PI / 2 - t, 0.3, 'φ', {c: 'd'}),
          ANG([0, -1], Math.PI / 2, Math.PI / 2 - t / 2, 0.42, 'φ/2', {c: 'd'}),
          D(N, 'N', {at: [0, -1]}),
          D([0, -1], 'S', {at: [0, 1]}),
          D(O, '0', {at: [-1, 1]}),
          D(hat, 'ẑ', {c: 'b', at: [1, hat[1] >= 0 ? -0.6 : 0.8]}),
          D(low, '', {c: 'c'}),
          z < 3.3 ? D([z, 0], 'z', {c: 'b', at: [0.5, 1]}) : [],
          1 / z < 3.3 ? D([1 / z, 0], '1/z̄', {c: 'c', at: [-0.4, 1]}) : [],
        ], {axes: false})],
        stats: [['|z| = cot(φ/2)', f(z)], ['|1/z̄|', f(1 / z)], ['height of ẑ = cos φ', f(Math.cos(t))], ['(|z|²−1)/(|z|²+1)', f((z * z - 1) / (z * z + 1))]],
        note: 'The angle at the centre is twice the angle at the circumference. That single fact gives |z| = cot(φ/2).',
      };
    },
  },

  powerOnSphere: {
    title: 'The power map, seen on the sphere',
    subtitle: 'What zⁿ does at 0 it also does at ∞: multiply angles by n',
    fig: '3.22',
    formula: '$z=re^{i\\theta}\\mapsto r^ne^{in\\theta},\\qquad\\text{with }0\\text{ and }\\infty\\text{ as the two special points}$',
    params: [
      S('n', 'power n', 1, 4, 1, 2),
      S('w', 'width of the sector', 10, 90, 1, 50, '', {unit: '°'}),
      S('yaw', 'turn the view', 0, 360, 1, 320, '', DEG),
    ],
    compute({n, w, yaw}) {
      const cam = camera(rad(yaw), rad(26));
      const W = rad(w);
      const go = (z) => pol(abs(z) ** n, arg(z) * n);
      const radii = C.range(9).map((k) => 1.22 ** k);
      const scene = (g) => [
        globe(cam, {lat: 1}),
        C.range(7).map((k) => onSphere(cam, C.sample((s) => toSphere(g(pol(Math.exp(s), (W * k) / 6))), -5, 5, 160), {c: k === 0 || k === 6 ? 'a' : 'muted', w: k === 0 || k === 6 ? 2.4 : 1})),
        radii.map((r) => onSphere(cam, C.sample((t) => toSphere(g(pol(r, t))), 0, W, 40), {c: 'b', w: 1.2})),
        // One marked cell, outside the unit circle.
        (() => {
          const cell = [pol(1.22, W / 3), pol(1.22, (W * 2) / 3), pol(1.22 ** 3, (W * 2) / 3), pol(1.22 ** 3, W / 3)];
          const edge = polygon(cell.map((z) => [Math.log(abs(z)), arg(z)]), 10).map((u) => toSphere(g(C.exp(u))));
          const back = edge.some((q) => cam.see(q).depth > 0);
          return F(edge.map((q) => cam.at(...q)), 'ink', {fo: back ? 0.15 : 0.75});
        })(),
        spot(cam, [0, 0, 1], '∞', {at: [0, -1]}),
        spot(cam, [0, 0, -1], '0', {at: [0, 1]}),
        spot(cam, [1, 0, 0], '1', {c: 'c', at: [-0.6, 1]}),
      ];
      return {
        panels: [PO('z-sphere', 1.25, scene((z) => z), {axes: false}), PO('w-sphere, w = zⁿ', 1.25, scene(go), {axes: false})],
        stats: [['angle at 0 and ∞', `${w}° → ${w * n}°`], ['away from 0 and ∞', 'angles preserved']],
        note: 'At the north pole the grid lines spread by the factor n, exactly as at the south pole. So ∞ is a branch point of the inverse, just as 0 is.',
      };
    },
  },
};

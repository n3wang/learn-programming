import * as C from './cx';
import {L, A, D, T, F, CIR, ANG, P, PO, arc, S, DEG, camera, surface, fit} from './draw';
import {mob, inverse, curves, patch, chevron, polygon, toSphere, fromSphere, onSphere, globe, spot, circle3, v3, ONE, neg, sdiv, clamp, unit, cross, isFar} from './geom';

const {add, sub, mul, scale, conj, abs, arg, pol, rad, f, fz, fdeg, TAU, O} = C;

const YAW = (d, hint = '') => S('yaw', 'turn the view', 0, 360, 1, d, hint, DEG);
/** Unit vector from colatitude and longitude. */
const dir = (co, lo) => [Math.sin(co) * Math.cos(lo), Math.sin(co) * Math.sin(lo), Math.cos(co)];
/** Angle at a between the great circles towards b and c. */
const sphAngle = (a, b, c) => {
  const t = (p) => v3.unit(v3.add(p, v3.scale(a, -v3.dot(a, p))));
  return Math.acos(clamp(v3.dot(t(b), t(c)), -1, 1));
};
/** A filled region on the sphere, faint when its middle is at the back. */
const sphPatch = (cam, pts, c, o = {}) => {
  const m = pts.reduce((s, p) => v3.add(s, p), [0, 0, 0]);
  const back = cam.see(v3.unit(m)).depth > 0;
  return F(pts.map((p) => cam.at(...p)), c, {fo: back ? 0.1 : 0.4, dash: back, w: 1.6, ...o});
};
const sphTriangle = (V, n = 24) => V.flatMap((v, k) => v3.great(v, V[(k + 1) % V.length], n));
const greatCircle = (n) => {
  const u = v3.unit(v3.cross(n, Math.abs(n[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0]));
  return circle3([0, 0, 0], u, v3.cross(n, u), 1);
};

/** Chapter 6, sections 6.1–6.2 (curvature and spherical geometry). */
export const CH6_SPHERICAL = {
  parallelAxiom: {
    title: 'The parallel axiom',
    subtitle: 'Swing the line M about p and watch where it meets L',
    fig: '6.1',
    formula: '$\\text{Euclid: through }p\\text{ there is exactly one line that never meets }L$',
    params: [S('a', 'angle between M and the parallel', -60, 60, 0.5, 18, 'At 0° the crossing point is infinitely far away.', {unit: '°', ms: 9000})],
    compute({a}) {
      const tilt = rad(12);
      const p = [0, -1.1];
      const u = pol(1, tilt);
      const n = mul([0, 1], u);
      const d = 2; // distance from p to L
      const t = rad(a);
      const m = pol(1, tilt + t);
      const par = Math.abs(a) < 0.3;
      const hit = par ? null : add(p, scale(m, d / Math.sin(t)));
      const base = add(p, scale(n, d));
      return {
        panels: [P('The Euclidean plane', [-6, 6], [-3.4, 3.4], [
          L([add(base, scale(u, -20)), add(base, scale(u, 20))], {c: 'a', w: 2.4}),
          L([add(p, scale(u, -20)), add(p, scale(u, 20))], {c: 'muted', dash: 1}),
          L([add(p, scale(m, -20)), add(p, scale(m, 20))], {c: par ? 'c' : 'b', w: 2.4}),
          par ? [] : ANG(p, tilt, tilt + t, 1.1, '', {c: 'd'}),
          D(p, 'p', {at: [0, 1]}),
          hit ? D(hit, 'q', {c: 'b', at: [0, -1]}) : [],
          T([-5, -0.1], 'L', {c: 'a'}),
        ], {axes: false})],
        stats: [['M meets L', par ? 'never' : a > 0 ? 'on the right' : 'on the left'], ['distance along L to the crossing', par ? '∞' : f(Math.abs(d / Math.tan(t)), 1)]],
        note: 'In hyperbolic geometry a whole range of directions near the dashed line would fail to meet L. In spherical geometry every line through p would meet it.',
      };
    },
  },

  bendSheet: {
    title: 'Bending does not change intrinsic geometry',
    subtitle: 'Roll up a flat sheet: to an ant on the paper nothing has happened',
    fig: '6.4',
    formula: '$\\text{bending without stretching leaves lengths, angles and }\\mathcal K=0\\text{ unchanged}$',
    params: [S('k', 'how tightly to roll', 0, 2, 0.01, 0.9), S('t', 'turn the triangle on the sheet', 0, 360, 1, 30, '', DEG), YAW(40)],
    compute({k, t, yaw}) {
      const cam = camera(rad(yaw), rad(32));
      const roll = ([s, v]) => (k < 0.01 ? [s, v, 0] : [Math.sin(k * s) / k, v, (Math.cos(k * s) - 1) / k + 0.35 * k]);
      const V = [[0, 0.75], [-0.75, -0.45], [0.8, -0.45]].map((z) => mul(z, pol(1, rad(t))));
      const side = (a, b) => C.sample((x) => cam.at(...roll(C.lerp(a, b, x))), 0, 1, 30);
      const tri = V.flatMap((v, i) => side(v, V[(i + 1) % 3]));
      const angle = (i) => {
        const [a, b, c] = [V[i], V[(i + 1) % 3], V[(i + 2) % 3]];
        const R = roll(a);
        const g = (q) => v3.unit(v3.add(roll(C.lerp(a, q, 1e-4)), v3.scale(R, -1)));
        return Math.acos(clamp(v3.dot(g(b), g(c)), -1, 1));
      };
      const A3 = [0, 1, 2].map(angle);
      return {
        panels: [P('A sheet of paper', [-2.4, 2.4], [-1.7, 1.7], [
          surface(cam, (u, v) => roll([u, v]), [-1.6, 1.6, 26], [-1, 1, 10], (x, y, z) => 0.22 + 0.12 * z),
          F(tri, 'b', {fo: 0.35, w: 2.4}),
        ], {axes: false})],
        stats: [['angles measured on the sheet', A3.map((x) => fdeg(x, 1)).join(', ')], ['sum', fdeg(A3[0] + A3[1] + A3[2], 1)], ['𝒦', '0']],
        note: 'The shape in space is extrinsic. What an ant can measure without leaving the surface is intrinsic, and that stays Euclidean.',
      };
    },
  },

  gaussCurvature: {
    title: 'Gaussian curvature',
    subtitle: 'Bend a surface in two perpendicular directions; multiply the two curvatures',
    fig: '6.5',
    formula: '$\\mathcal K=\\kappa_1\\,\\kappa_2,\\qquad\\mathcal E(\\Delta)=\\text{angle sum}-\\pi=\\mathcal K\\cdot\\text{area}\\;(\\text{small }\\Delta)$',
    params: [
      S('a', 'κ₁', -1, 1, 0.01, 0.8),
      S('b', 'κ₂', -1, 1, 0.01, -0.7, 'Same sign: dome. Opposite signs: saddle. One zero: bent sheet.'),
      YAW(35),
    ],
    compute({a, b, yaw}) {
      const cam = camera(rad(yaw), rad(26));
      const z = (x, y) => -(a * x * x + b * y * y) / 2;
      const K = a * b;
      const line = (g) => L(C.sample((s) => cam.at(...g(s)), -1.25, 1.25, 40), {c: 'b', w: 2.6});
      return {
        panels: [P('The surface near p', [-2.2, 2.2], [-1.6, 1.6], [
          surface(cam, (x, y) => [x, y, z(x, y)], [-1.25, 1.25, 18], [-1.25, 1.25, 18], (x, y, h) => 0.3 + 0.35 * h, K > 0.01 ? 'c' : K < -0.01 ? 'd' : 'a'),
          line((s) => [s, 0, z(s, 0)]),
          line((s) => [0, s, z(0, s)]),
          D(cam.at(0, 0, 0), 'p', {at: [0, -1]}),
        ], {axes: false})],
        stats: [['κ₁', f(a)], ['κ₂', f(b)], ['𝒦 = κ₁κ₂', f(K)], ['small triangles', K > 0.01 ? 'angle sum > 180°' : K < -0.01 ? 'angle sum < 180°' : 'angle sum = 180°']],
        note: 'Turning the surface upside down changes both signs and leaves 𝒦 alone. Gauss proved much more: 𝒦 can be measured from within the surface.',
      };
    },
  },

  sphericalExcess: {
    title: 'The angle excess of a spherical triangle',
    subtitle: 'The angles add to more than 180°, and the surplus is the area',
    fig: '6.6 and 6.7',
    formula: '$\\mathcal A(\\Delta)=(\\alpha+\\beta+\\gamma)-\\pi\\qquad(\\text{unit sphere})$',
    params: [
      S('s', 'size', 5, 120, 1, 70, 'Angular distance from the top corner.', {unit: '°'}),
      S('a', 'angle at the top', 10, 170, 1, 80, '', {unit: '°'}),
      S('k', 'lopsidedness', 0.3, 1, 0.01, 0.8),
      YAW(235),
    ],
    compute({s, a, k, yaw}) {
      const cam = camera(rad(yaw), rad(32));
      const V = [[0, 0, 1], dir(rad(s), -rad(a) / 2), dir(rad(s * k), rad(a) / 2)];
      const ang = V.map((v, i) => sphAngle(v, V[(i + 1) % 3], V[(i + 2) % 3]));
      const E = ang[0] + ang[1] + ang[2] - Math.PI;
      return {
        panels: [PO('Unit sphere', 1.25, [
          globe(cam, {lat: 1}),
          V.map((v, i) => onSphere(cam, greatCircle(v3.unit(v3.cross(v, V[(i + 1) % 3]))), {c: 'muted', w: 1.1})),
          sphPatch(cam, sphTriangle(V), 'b', {w: 2.4}),
          V.map((v, i) => spot(cam, v, 'αβγ'[i], {at: [[0, -1], [-1, 0.8], [1, 0.8]][i]})),
        ], {axes: false})],
        stats: [['angles', ang.map((x) => fdeg(x, 1)).join(', ')], ['sum', fdeg(E + Math.PI, 1)], ['excess = area', f(E, 3)], ['share of the sphere', `${f((E / (4 * Math.PI)) * 100, 1)}%`]],
        note: 'Each pair of great circles cuts off a wedge whose area is proportional to its angle. Adding the three wedges covers the triangle three times, and that surplus gives the formula.',
      };
    },
  },

  sphereMirrors: {
    title: 'Two reflections make a rotation of the sphere',
    subtitle: 'Reflect in the plane of L₁, then in the plane of L₂',
    fig: '6.8 and 6.9',
    formula: '$\\mathcal R_p^{\\theta}=\\mathfrak R_{L_2}\\circ\\mathfrak R_{L_1},\\qquad\\angle(L_1,L_2)=\\theta/2$',
    params: [
      S('h', 'angle between the mirrors', 5, 90, 1, 40, 'The rotation is twice this.', {unit: '°'}),
      S('m', 'turn both mirrors about p', 0, 180, 1, 20, 'The final triangle does not move.', {unit: '°'}),
      YAW(10),
    ],
    compute({h, m, yaw}) {
      const cam = camera(rad(yaw), rad(38));
      const normal = (t) => [-Math.sin(t), Math.cos(t), 0];
      const refl = (n) => (q) => v3.add(q, v3.scale(n, -2 * v3.dot(q, n)));
      const [n1, n2] = [normal(rad(m)), normal(rad(m + h))];
      const tri = [dir(rad(48), rad(200)), dir(rad(48), rad(230)), dir(rad(80), rad(200))];
      const one = tri.map(refl(n1));
      const two = one.map(refl(n2));
      return {
        panels: [PO('p is the pole', 1.25, [
          globe(cam, {lat: 1}),
          onSphere(cam, greatCircle(n1), {c: 'a', w: 2.6}),
          onSphere(cam, greatCircle(n2), {c: 'b', w: 2.6}),
          sphPatch(cam, sphTriangle(tri), 'ink'),
          sphPatch(cam, sphTriangle(one), 'a', {dash: 1, fo: 0.15}),
          sphPatch(cam, sphTriangle(two), 'c'),
          spot(cam, [0, 0, 1], 'p', {at: [0, -1]}),
        ], {axes: false})],
        stats: [['angle between mirrors', `${h}°`], ['rotation about p', `${2 * h}°`]],
        note: 'Grey is the start, dashed blue is after one reflection, and green is after two. One reflection reverses the handedness of the triangle and the second restores it.',
      };
    },
  },

  composeRotations: {
    title: 'Two rotations in space make a third',
    subtitle: 'A spherical triangle with half the angles finds the new axis',
    fig: '6.10 and 6.17',
    formula: '$\\mathcal R_q^{\\phi}\\circ\\mathcal R_p^{\\theta}=\\mathcal R_r^{\\psi}$',
    params: [
      S('a', 'θ about p', 10, 180, 1, 90, '', {unit: '°'}),
      S('b', 'φ about q', 10, 180, 1, 90, '', {unit: '°'}),
      S('d', 'angle between the axes', 10, 170, 1, 90, '', {unit: '°'}),
      S('s', 'progress of r’s rotation', 0, 1, 0.01, 1, 'Run the single combined rotation.'),
      YAW(215),
    ],
    compute({a, b, d, s, yaw}) {
      const cam = camera(rad(yaw), rad(30));
      const p = [0, 0, 1];
      const q = dir(rad(d), 0);
      const quat = (n, t) => [Math.cos(t / 2), ...v3.scale(n, Math.sin(t / 2))];
      const [A1, B1] = [quat(p, rad(a)), quat(q, rad(b))];
      const [u, v] = [B1.slice(1), A1.slice(1)];
      const w = B1[0] * A1[0] - v3.dot(u, v);
      const vec = v3.add(v3.scale(v, B1[0]), v3.scale(u, A1[0]), v3.cross(u, v));
      const psi = 2 * Math.atan2(Math.hypot(...vec), w);
      const r = v3.unit(vec);
      const tri = [dir(rad(50), rad(100)), dir(rad(50), rad(130)), dir(rad(80), rad(100))];
      const one = tri.map((z) => v3.turn(z, p, rad(a)));
      const two = one.map((z) => v3.turn(z, q, rad(b)));
      const run = tri.map((z) => v3.turn(z, r, psi * s));
      const shape = sphTriangle([p, q, r]);
      return {
        panels: [PO('Unit sphere', 1.25, [
          globe(cam, {lat: 1}),
          sphPatch(cam, shape, 'd', {fo: 0.12}),
          sphPatch(cam, sphTriangle(tri), 'ink'),
          sphPatch(cam, sphTriangle(one), 'a', {fo: 0.15, dash: 1}),
          sphPatch(cam, sphTriangle(two), 'c', {fo: 0.15}),
          sphPatch(cam, sphTriangle(run), 'c'),
          spot(cam, p, 'p', {c: 'a', at: [0, -1], r: 5}),
          spot(cam, q, 'q', {c: 'b', r: 5}),
          spot(cam, r, 'r', {c: 'd', r: 5}),
        ], {axes: false})],
        stats: [['quaternion of the product', `${f(w)} + (${vec.map((x) => f(x)).join(', ')})`], ['ψ = 2 arccos(scalar part)', fdeg(psi, 1)], ['axis r', `(${r.map((x) => f(x)).join(', ')})`]],
        note: 'Two quarter-turns about perpendicular axes give a third of a turn. Swap the order and the axis r changes, because rotations in space do not commute.',
      };
    },
  },

  constantCurvature: {
    title: 'Different shapes, same curvature',
    subtitle: 'Cut a wedge from a sphere and close it up, or open it out',
    fig: '6.11',
    formula: '$r(\\sigma)=c\\cos\\sigma\\;\\Longrightarrow\\;\\mathcal K=-\\dfrac{r^{\\prime\\prime}}{r}=1$',
    params: [S('c', 'equatorial radius c', 0.4, 1.4, 0.01, 0.6, 'c = 1 is the sphere.'), YAW(30)],
    compute({c, yaw}) {
      const cam = camera(rad(yaw), rad(20));
      // Profile: radius c·cosσ and height ∫√(1 − c² sin²σ) dσ, where σ is distance along a meridian.
      const top = c > 1 ? Math.asin(1 / c) * 0.999 : Math.PI / 2;
      const h = (s) => {
        const n = 24;
        let z = 0;
        for (let i = 0; i < n; i++) z += Math.sqrt(Math.max(0, 1 - (c * Math.sin(((i + 0.5) * s) / n)) ** 2)) * (s / n);
        return z;
      };
      const open = c > 1; // more than 360° of sphere is needed, so draw it all the way round
      return {
        panels: [PO('Surface with 𝒦 = 1', 1.75, [
          surface(cam, (s, t) => [c * Math.cos(s) * Math.cos(t), c * Math.cos(s) * Math.sin(t), h(s)], [-top, top, 18], [0, TAU, 32], (x, y, z) => 0.3 + 0.2 * z, 'a'),
        ], {axes: false})],
        stats: [['sphere used', `${f(360 * c)}° of longitude`], ['𝒦 everywhere', '1'], ['shape', c < 0.995 ? 'spindle' : open && c > 1.005 ? 'bulging ring' : 'sphere']],
        note: 'A small piece of any of these can be laid on a unit sphere without stretching. Locally they are all the same geometry.',
      };
    },
  },

  centralProjection: {
    title: 'A map on which great circles are straight',
    subtitle: 'Project the lower hemisphere from its centre onto the tangent plane',
    fig: '6.12',
    formula: '$\\text{great circle}=\\text{sphere}\\cap\\text{plane through the centre}\\;\\longmapsto\\;\\text{straight line}$',
    params: [
      S('d', 'distance of the line from the centre', 0, 1.8, 0.01, 0.8),
      S('t', 'direction of the line', 0, 360, 1, 25, '', DEG),
      S('s', 'move the point', -1.3, 1.3, 0.01, 0.4),
      YAW(20),
    ],
    compute({d, t, s, yaw}) {
      const cam = camera(rad(yaw), rad(22));
      const n = pol(1, rad(t));
      const u = mul([0, 1], n);
      const at = (a) => [...add(scale(n, d), scale(u, Math.tan(a) * Math.hypot(1, d))), -1];
      const onS = (q) => v3.unit(q);
      const q = at(s);
      const gap = 2.6;
      return {
        panels: [P('Hemisphere resting on the plane', [-3, 3], [-2.3, 1], [
          F([[-gap, -gap], [gap, -gap], [gap, gap], [-gap, gap]].map(([x, y]) => cam.at(x, y, -1)), 'muted', {fo: 0.1, w: 1}),
          surface(cam, (a, b) => dir(a, b), [Math.PI / 2, Math.PI, 8], [0, TAU, 32], () => 0.12),
          L(C.sample((a) => cam.at(...at(a)), -1.15, 1.15, 2), {c: 'b', w: 2.6}),
          L(C.sample((a) => cam.at(...onS(at(a))), -1.5707, 1.5707, 60), {c: 'a', w: 2.8}),
          C.sample((a) => a, -1, 1, 6).map((a) => L([O, cam.at(...at(a))], {c: 'muted', w: 0.8, dash: 1})),
          L([O, cam.at(...q)], {w: 1.6}),
          D(O, 'centre', {at: [0, -1]}),
          D(cam.at(...onS(q)), '', {c: 'a', r: 5}),
          D(cam.at(...q), '', {c: 'b', r: 5}),
        ], {axes: false})],
        stats: [['lines of the map', 'geodesics of the sphere'], ['angles', 'distorted away from the point of contact']],
        note: 'This map shows geodesics perfectly and angles badly. Stereographic projection does the opposite. No flat map of a sphere can be perfect in both ways.',
      };
    },
  },

  stereoMetric: {
    title: 'The scale of the stereographic map',
    subtitle: 'Equal discs on the sphere, unequal discs on the map',
    fig: '6.13',
    formula: '$d\\hat s=\\dfrac{2}{1+|z|^2}\\,ds$',
    params: [
      S('h', 'colatitude of the marked disc', 20, 175, 1, 70, 'Measured from the north pole N.', {unit: '°'}),
      S('e', 'radius of the discs', 2, 12, 0.5, 8, '', {unit: '°'}),
      YAW(200),
    ],
    compute({h, e, yaw}) {
      const cam = camera(rad(yaw), rad(20));
      const cap = (co, lo) => {
        const n = dir(co, lo);
        const u = dir(co + Math.PI / 2, lo);
        return circle3(v3.scale(n, Math.cos(rad(e))), u, v3.cross(n, u), Math.sin(rad(e)), 40);
      };
      const caps = [50, 80, 110, 140, 170].flatMap((co) => C.range(8).map((j) => [rad(co), (TAU * j) / 8]));
      const mark = [rad(h), 0.4];
      const z = fromSphere(dir(...mark));
      const ring = cap(...mark).map(fromSphere);
      const r = abs(z);
      return {
        panels: [
          PO('Sphere', 1.25, [globe(cam, {lat: 1}), caps.map((c) => onSphere(cam, cap(...c), {c: 'a', w: 1.2})), onSphere(cam, cap(...mark), {c: 'b', w: 3}), spot(cam, [0, 0, 1], 'N', {at: [0, -1]})], {axes: false}),
          PO('Map', 3.2, [CIR(O, 1, {w: 1}), caps.map((c) => patch(cap(...c).map(fromSphere), 'a', {fo: 0.15}, 30)), patch(ring, 'b', {w: 2.6}, 30), r < 3.1 ? D(z, '', {c: 'b', r: 2.5}) : []]),
        ],
        stats: [['|z|', f(r)], ['scale 2/(1+|z|²)', f(2 / (1 + r * r), 3)], ['true radius', f(rad(e), 3)], ['map radius × scale', f((abs(sub(ring[0], ring[20])) / 2) * (2 / (1 + r * r)), 3)]],
        note: 'Discs stay (nearly) round because the map is conformal. Only their size changes: the map enlarges by (1+|z|²)/2.',
      };
    },
  },

  rotationAsMobius: {
    title: 'A rotation of the sphere is a Möbius map',
    subtitle: 'Its fixed points are a and the opposite point −1/ā',
    fig: '6.14, 6.15 and 6.16',
    formula: '$\\mathcal R_{\\hat a}^{\\psi}(z)=\\dfrac{Az+B}{-\\bar Bz+\\bar A},\\qquad \\text{multiplier }e^{\\pm i\\psi}$',
    params: [
      S('p', 'angle ψ', 0, 360, 1, 30, '', DEG),
      S('r', '|a|', 0.3, 2.5, 0.01, 1.5, 'Where the axis comes out of the sphere.'),
      YAW(235),
    ],
    compute({p, r, yaw}) {
      const cam = camera(rad(yaw), rad(28));
      const a = pol(r, 0.5);
      const opp = scale(a, -1 / (r * r));
      const n = toSphere(a);
      const u = v3.unit(v3.cross(n, [0, 0, 1]));
      const v = v3.cross(n, u);
      const rings = [25, 55, 90, 125, 155].map((t) => ({t, pts: circle3(v3.scale(n, Math.cos(rad(t))), u, v, Math.sin(rad(t)), 180)}));
      const beads = (ring, k) => C.range(6).map((j) => v3.turn(ring.pts[0], n, rad(p) + (TAU * j) / 6));
      const cell = [[70, 0], [70, 40], [40, 40], [40, 0]];
      const tile = polygon(cell, 10).map(([t, l]) => v3.turn(v3.turn(n, u, rad(t)), n, rad(l + p)));
      return {
        panels: [
          PO('Sphere', 1.25, [
            globe(cam, {lat: 1}),
            rings.map((g, k) => [onSphere(cam, g.pts, {c: k === 2 ? 'ink' : 'a', w: k === 2 ? 2.2 : 1.4}), beads(g, k).map((q) => spot(cam, q, '', {c: 'a', r: 2.6}))]),
            sphPatch(cam, tile, 'b', {fo: 0.6}),
            spot(cam, n, 'â', {c: 'd', r: 5}),
            spot(cam, v3.scale(n, -1), '', {c: 'd', r: 5}),
          ], {axes: false}),
          PO('Plane', 3.4, [
            CIR(O, 1, {w: 1, dash: 1}),
            rings.map((g, k) => [curves(g.pts.map(fromSphere), {c: k === 2 ? 'ink' : 'a', w: k === 2 ? 2.2 : 1.4}, 14), beads(g, k).map((q) => D(fromSphere(q), '', {c: 'a', r: 2.6}))]),
            patch(tile.map(fromSphere), 'b', {fo: 0.6}, 14),
            D(a, 'a', {c: 'd', r: 5}),
            D(opp, '−1/ā', {c: 'd', r: 5}),
          ]),
        ],
        stats: [['a', fz(a)], ['−1/ā', fz(opp)], ['type', 'elliptic']],
        note: 'The blue circles on the sphere are the paths of a rotation about the axis through â. Projected, they are the elliptic flow from section 3.7. Seen from outside the sphere and from above the plane, the two turn in opposite senses near â.',
      };
    },
  },
};

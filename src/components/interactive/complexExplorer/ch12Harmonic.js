import * as C from './cx';
import {L, A, D, T, F, CIR, P, PO, arc, S, DEG, camera, surface, fit} from './draw';
import {sdiv, unit, neg, dot, field, stream, contour, chevron, curves, mob, swap, onSphere, globe, spot, toSphere, polygon, clamp} from './geom';
import {FN} from './funcs';
import {POT} from './ch11Flux';

const {add, sub, mul, scale, conj, abs, arg, pol, rad, f, fz, TAU, O, I} = C;

const inv = (z) => sdiv([1, 0], z);
const ring = (n, r, c = O, t0 = 0) => C.range(n).map((k) => add(c, pol(r, t0 + (TAU * k) / n)));
const levels = (g, n) => C.range(2 * n + 1).map((k) => (k - n) * g);
const trace = (V, z, len, o = {}) => [...stream(V, z, -len, {ds: 0.05, ...o}).reverse(), ...stream(V, z, len, {ds: 0.05, ...o}).slice(1)];
const flows = (V, seeds, len, c = 'a', o = {}, w = 1.3) => seeds.map((z) => { const l = trace(V, z, len, o); return [L(l, {c, w}), chevron(l, 0.5, c)]; });
/** Apply a map to every point of a set of contour lines, cutting them where they run off the picture. */
const through = (items, g, big = 40) => items.map((it) => {
  const segs = [];
  for (const s of it.segs) {
    let run = [];
    for (const z of s.map(g)) { if (abs(z) < big) run.push(z); else { if (run.length > 1) segs.push(run); run = []; } }
    if (run.length > 1) segs.push(run);
  }
  return {...it, segs, pts: segs.flat()};
}).filter((it) => it.segs.length);
/** Level curves of F(w) outside (s from 0 up) or inside (s below 0) the unit circle, drawn after the map g. */
const ringContours = (Fn, [s0, s1], lv, g, o = {}, n = 34) => through(contour(([s, t]) => Fn(C.exp([s, t])), [s0, s1], [0, TAU], lv, n, o), ([s, t]) => g(C.exp([s, t])));
const DISC = arc(O, 1, 0, TAU, 120);
const solid = (pts, c = 'muted') => F(pts, c, {fo: 0.45, w: 0});
const OUT = {c: 'ink', w: 2.6};

/* ---------- regions used for Riemann's mapping theorem ---------- */

/** Maps the unit disc one-to-one onto a dented region B. */
const dented = (q) => (w) => add(scale(w, 1.15), scale(mul(w, w), 0.5 * q), mul([0, 0.16 * q], C.ipow(w, 3)));
/** Maps the outside of the unit circle one-to-one onto the outside of an egg-like region. */
const eggOut = (a, b) => (w) => add(w, scale(inv(w), a), mul([0, b], inv(mul(w, w))));

/* ---------- temperatures on the rim ---------- */

const RIMS = [
  {label: 'hot arc, 100° or 0°', T: (t, w) => (Math.abs(((((t % TAU) + TAU + Math.PI) % TAU) - Math.PI)) < w / 2 ? 100 : 0)},
  {label: 'smooth, 50 + 50 cos θ', T: (t) => 50 + 50 * Math.cos(t)},
  {label: 'four-fold, 50 + 50 cos 2θ', T: (t) => 50 + 50 * Math.cos(2 * t)},
];
const rimOptions = RIMS.map(({label}, value) => ({label, value}));
const poisson = (a, z) => (1 - abs(a) ** 2) / abs(sub(z, a)) ** 2;
const rimMean = (g, n = 1440) => C.range(n).reduce((s, k) => s + g((TAU * (k + 0.5)) / n), 0) / n;
/** Rim drawn in segments: orange where hot, blue where cold. */
const hotRim = (Tf, g = (z) => z, n = 120) => C.range(n).map((k) => { const t = (TAU * (k + 0.5)) / n; const v = Tf(t) / 100; return L([g(pol(1, (TAU * k) / n)), g(pol(1, (TAU * (k + 1)) / n))], {c: v > 0.5 ? 'b' : 'a', w: 2 + 5 * Math.abs(v - 0.5)}); });

export const CH12_HARMONIC = {
  dualFlow: {
    title: 'A flow and its dual',
    subtitle: 'Turn every arrow through the same angle. At 90°, streamlines and equipotentials have changed places',
    fig: '12.1 and 12.2',
    formula: '$\\Omega_\\vartheta=e^{-i\\vartheta}\\,\\Omega,\\qquad\\widehat\\Phi=\\Psi,\\quad\\widehat\\Psi=-\\Phi\\quad(\\vartheta=90^\\circ)$',
    params: [{key: 'k', label: 'flow', default: 0, options: [{value: 0, label: 'source'}, {value: 1, label: 'corner z²'}, {value: 2, label: 'dipole'}]}, S('t', 'ϑ', 0, 90, 1, 35, 'Every stage is a perfectly good flow.', {unit: '°', ms: 6000})],
    compute({k, t}) {
      const e = pol(1, rad(t));
      const {W, H} = POT[[1, 0, 3][k]];
      const V = (z) => mul(e, conj(H(z)));
      const R = [-2.2, 2.2];
      let lines;
      if (k === 0) {
        // log z = e^{iϑ}(Φ + iΨ): draw Ψ = const and Φ = const directly, spaced so that they close up.
        const fam = (c, s) => { const gp = c > 0.15 ? (TAU * c) / 14 : Math.PI / 9; const n = Math.ceil(Math.PI / gp); return C.range(2 * n + 1).map((j) => C.sample((x) => C.exp(mul(e, s ? [(j - n) * gp, x] : [x, (j - n) * gp])), -9, 9, 400).filter((z) => abs(z) < 3.2 && abs(z) > 0.12)); };
        lines = [fam(Math.abs(Math.sin(rad(t))), 1).map((l) => L(l, {c: 'muted', w: 0.8})), fam(Math.cos(rad(t)), 0).map((l) => L(l, {c: 'a', w: 1.6}))];
      } else {
        const O2 = (z) => mul(conj(e), W(z));
        const lv = levels(k === 1 ? 0.5 : 0.35, 20).map((v) => v + 0.1);
        const o = {jump: k === 2 ? 2 : undefined};
        lines = [contour((z) => O2(z)[0], R, R, lv, 70, {c: 'muted', w: 0.8, ...o}), contour((z) => O2(z)[1], R, R, lv, 70, {c: 'a', w: 1.6, ...o})];
      }
      return {
        panels: [PO('Streamlines (blue), equipotentials (grey)', 2.2, [lines, field(V, R, R, 10, {c: 'b', o: 0.75}), k === 1 ? [] : D(O, '', {c: 'd', r: 5})], {axes: false})],
        stats: [['ϑ', `${t}°`], ['H becomes', `e^(−i·${t}°) · H`], ['this is', t === 0 ? 'the original flow' : t === 90 ? 'the dual flow' : 'a blend of the two']],
        note: 'The grid of small squares at the start is the same at the end, with the two families exchanged. Multiplying Ω by a constant keeps it analytic.',
      };
    },
  },

  helicoidCatenoid: {
    title: 'Dual surfaces: a helicoid becomes a catenoid',
    subtitle: 'Three harmonic coordinates, each blended with its dual. Nothing is stretched on the way',
    fig: '12.3',
    formula: '$X_\\vartheta=\\cos\\vartheta\\,(\\text{helicoid})+\\sin\\vartheta\\,(\\text{catenoid})$',
    params: [S('t', 'ϑ', 0, 90, 1, 40, '', {unit: '°', ms: 7000}), S('yaw', 'turn the view', 0, 360, 1, 30, '', DEG), S('p', 'tilt the view', 0, 80, 1, 22, '', {unit: '°'})],
    compute({t, yaw, p}) {
      const cam = camera(rad(yaw), rad(p));
      const [c, s] = [Math.cos(rad(t)), Math.sin(rad(t))];
      const X = (v, u) => [c * Math.sinh(v) * Math.sin(u) + s * Math.cosh(v) * Math.cos(u), -c * Math.sinh(v) * Math.cos(u) + s * Math.cosh(v) * Math.sin(u), c * u + s * v];
      const e = 1e-3;
      const [v, u] = [0.7, 0.8];
      const q = X(v, u);
      const len = (r) => Math.hypot(...r.map((x, j) => x - q[j])) / e;
      return {
        panels: [PO(t === 0 ? 'Helicoid' : t === 90 ? 'Catenoid' : 'In between', 3.6, [surface(cam, X, [-1.25, 1.25, 12], [-Math.PI, Math.PI, 44], (x, y, z) => 0.35 + 0.1 * z, 'c')], {axes: false})],
        stats: [['scale along one mesh direction', f(len(X(v + e, u)), 3)], ['scale along the other', f(len(X(v, u + e)), 3)], ['both equal cosh v', f(Math.cosh(v), 3)]],
        note: 'Watch the two scale factors: they stay the same for every ϑ. The surface bends like paper, and it is a minimal surface (a soap film) at every stage.',
      };
    },
  },

  squareTest: {
    title: 'Which families of curves can be equipotentials?',
    subtitle: 'Build one ring of squares, then follow the orthogonal paths outwards',
    fig: '12.4, 12.7 and 12.8',
    formula: '$\\Phi\\text{ harmonic}\\;\\Longleftrightarrow\\;\\text{equipotentials and streamlines can form small squares everywhere}$',
    params: [{key: 'k', label: 'family', default: 1, options: [{value: 0, label: 'circles'}, {value: 1, label: 'similar ellipses'}, {value: 2, label: 'confocal ellipses'}]}, S('n', 'squares round the first ring', 12, 40, 1, 22)],
    compute({k, n}) {
      const c = 1.1;
      const acosh = (z) => C.log(add(z, mul(C.sqrt(sub(z, [1, 0])), C.sqrt(add(z, [1, 0])))));
      const u = [(z) => Math.log(abs(z)), ([x, y]) => 0.5 * Math.log(x * x / 3.2 + y * y), (z) => Math.abs(acosh(scale(z, 1 / c))[0])][k];
      const grad = (z) => { const e = 1e-4; return [(u([z[0] + e, z[1]]) - u([z[0] - e, z[1]])) / (2 * e), (u([z[0], z[1] + e]) - u([z[0], z[1] - e])) / (2 * e)]; };
      const start = [[0.75, 0], [1.0, 0], [1.5, 0]][k];
      const u0 = u(start);
      const du = [0.28, 0.28, 0.25][k] * (22 / n);
      // First ring: step along the curve by the local gap, correcting back on to the curve each time.
      const base = [start];
      for (let j = 0; j < 200; j++) {
        let z = base[base.length - 1];
        for (let m = 0; m < 8; m++) { const g = grad(z); z = add(z, scale(mul(g, I), du / (abs(g) ** 2) / 8)); const h = grad(z); z = add(z, scale(h, (u0 - u(z)) / abs(h) ** 2)); }
        base.push(z);
        if (arg(z) < 0 || (j > 4 && arg(z) > 1.65)) break;
      }
      const up = (z0) => { let z = z0; const out = [z]; for (let m = 0; m < 6; m++) { for (let i = 0; i < 10; i++) { const g = grad(z); z = add(z, scale(g, du / 10 / abs(g) ** 2)); } for (let i = 0; i < 2; i++) { const g = grad(z); z = add(z, scale(g, (u0 + (m + 1) * du - u(z)) / abs(g) ** 2)); } out.push(z); } return out; };
      const rows = base.map(up);
      const cells = [];
      for (let j = 0; j + 1 < rows.length; j++) for (let m = 0; m < 6; m++) {
        const q = [rows[j][m], rows[j][m + 1], rows[j + 1][m + 1], rows[j + 1][m]];
        const r = (abs(sub(q[3], q[0])) + abs(sub(q[2], q[1]))) / (abs(sub(q[1], q[0])) + abs(sub(q[2], q[3])));
        cells.push({q, r, m});
      }
      const last = cells.filter((x) => x.m === 5).map((x) => x.r);
      const curvesK = C.range(7).map((m) => {
        const v = u0 + m * du;
        const [p, q] = k === 2 ? [c * Math.cosh(v), c * Math.sinh(v)] : [Math.exp(v) * (k ? Math.sqrt(3.2) : 1), Math.exp(v)];
        return L(C.sample((t) => [p * Math.cos(t), q * Math.sin(t)], 0, TAU, 120), {c: 'muted', w: 1});
      });
      const h = [4, 4.2, 4.2][k];
      const ok = Math.max(...last) - Math.min(...last) < 0.12;
      return {
        panels: [PO('Blue: nearly square. Orange: not square', h * (k === 0 ? 0.85 : 1), [curvesK, cells.map(({q, r}) => F(q, Math.abs(r - 1) < 0.12 ? 'a' : 'b', {fo: 0.4, w: 0.9}))], {axes: false})],
        stats: [['width ÷ height in the outer ring', `${f(Math.min(...last))} to ${f(Math.max(...last))}`], ['can be equipotentials', ok ? 'yes' : 'no']],
        note: ['Circles work, provided that the radii grow in a fixed ratio.', 'The first ring consists of squares, but further out some cells are too wide and others too narrow. No spacing can repair that.', 'Ellipses that share their foci do work: they are the images of circles under an analytic map.'][k],
      };
    },
  },

  conformalCarry: {
    title: 'Conformal maps carry flows to flows',
    subtitle: 'Move Φ along with the points: small squares stay small squares',
    fig: '12.5 and 12.6',
    formula: '$\\widetilde\\Phi\\big(f(z)\\big)=\\Phi(z),\\qquad\\widetilde H\\,dw=H\\,dz$',
    params: [{key: 'k', label: 'f(z)', default: 1, options: [{value: 0, label: 'z²'}, {value: 1, label: 'eᶻ'}, {value: 2, label: '1/z'}]}, S('x', 'z: x', 0.45, 1.6, 0.01, 1), S('y', 'z: y', 0.25, 1.4, 0.01, 0.8)],
    compute({k, x, y}) {
      const {go: g, d} = FN[k];
      const z = [x, y];
      const [W, H] = [POT[0].W, POT[0].H];
      const R = [[0.4, 1.7], [0.2, 1.5]];
      const lv = levels(0.3, 16);
      const draw = (m) => [through(contour((q) => W(q)[0], ...R, lv, 44, {c: 'c', w: 1.3}), m), through(contour((q) => W(q)[1], ...R, lv, 44, {c: 'a', w: 1.3}), m)];
      const cell = W(z).map((v) => Math.floor(v / 0.3) * 0.3);
      const tile = polygon([[0, 0], [1, 0], [1, 1], [0, 1]], 6).map(([a, b]) => C.sqrt([cell[0] + 0.3 * a, cell[1] + 0.3 * b]));
      const box = polygon([[R[0][0], R[1][0]], [R[0][1], R[1][0]], [R[0][1], R[1][1]], [R[0][0], R[1][1]]], 20);
      const [X, Y] = fit(box.map(g), 0.6, 1.1);
      const [h, h2] = [H(z), sdiv(H(z), d(z))];
      return {
        panels: [
          P('z-plane', [0.2, 1.9], [0, 1.7], [F(box, 'muted', {fo: 0.06}), draw((q) => q), F(tile, 'b', {fo: 0.6}), D(z, 'z', {r: 3})]),
          P('w-plane', X, Y, [F(box.map(g), 'muted', {fo: 0.06}), draw(g), F(tile.map(g), 'b', {fo: 0.6}), D(g(z), 'f(z)', {r: 3})]),
        ],
        stats: [['gradient at z', f(abs(h))], ['gradient at f(z)', f(abs(h2))], ['their ratio', f(abs(h) / abs(h2))], ['|f′(z)|', f(abs(d(z)))]],
        note: 'Distances grow by |f′|, so gradients shrink by |f′|. Their product, the flux through a small segment, is unchanged.',
      };
    },
  },

  curvatureField: {
    title: 'The complex curvature as a flow',
    subtitle: 'Its arrows run along the curves on which |f′| is constant',
    fig: '12.9 and 12.10',
    formula: '$\\mathcal K=\\dfrac{i\\,\\overline{f^{\\prime\\prime}}}{\\overline{f^{\\prime}}\\,|f^{\\prime}|},\\qquad|\\mathcal K|=\\big|\\nabla(1/|f^{\\prime}|)\\big|$',
    params: [{key: 'k', label: 'f(z)', default: 0, options: FN.map(({label}, value) => ({label, value}))}, S('x', 'z: x', -1.8, 1.8, 0.01, 0.9), S('y', 'z: y', -1.8, 1.8, 0.01, 0.7)],
    compute({k, x, y}) {
      const {d, dd} = FN[k];
      const K = (z) => { const f1 = d(z); return scale(sdiv(mul(I, conj(dd(z))), conj(f1)), 1 / (abs(f1) || 1e-9)); };
      const z = [x, y];
      const v = K(z);
      const [k1, k2] = v;
      const seg = (dir) => C.sample((s) => add(z, scale(dir, s)), -0.5, 0.5, 30).map(FN[k].go);
      const w = FN[k].go(z);
      const r = Math.max(0.3, Math.min(6, abs(d(z)) * 0.62));
      const ok = abs(w) < 50 && abs(d(z)) > 0.02;
      const lv = C.range(13).map((j) => 2 ** ((j - 5) / 1.5));
      return {
        panels: [
          PO('Field 𝒦 and the curves |f′| = const', 2, [contour((q) => abs(d(q)), [-2, 2], [-2, 2], lv, 60, {c: 'c', w: 1.1}), field(K, [-2, 2], [-2, 2], 12), A(z, add(z, scale(v, Math.min(1, 1 / (abs(v) || 1)))), {c: 'b', w: 2.8}), L([add(z, [-0.3, 0]), add(z, [0.3, 0])], {c: 'a', w: 2.6}), L([add(z, [0, -0.3]), add(z, [0, 0.3])], {c: 'd', w: 2.6}), D(z, 'z', {r: 3})]),
          P('Images of the two short lines', [w[0] - r, w[0] + r], [w[1] - r, w[1] + r], ok ? [curves(seg([1, 0]), {c: 'a', w: 2.6}), curves(seg([0, 1]), {c: 'd', w: 2.6}), D(w, 'f(z)', {r: 3})] : []),
        ],
        stats: [['𝒦 = κ₁ + iκ₂', ok ? fz(v) : '—'], ['curvature of the image of the horizontal', ok ? f(k1) : '—'], ['curvature of the image of the vertical', ok ? f(k2) : '—']],
        note: 'The real part of 𝒦 is the curvature given to horizontal lines, and the imaginary part the curvature given to vertical ones.',
      };
    },
  },

  frozenStream: {
    title: 'Freeze a tube of fluid',
    subtitle: 'Replace the flow between two streamlines by a solid. The rest does not notice',
    fig: '12.11',
    formula: '$\\Omega\\text{ maps the edge of an obstacle to a horizontal line}$',
    params: [S('a', 'lower streamline Ψ₁', 0.1, 3, 0.01, 0.5), S('b', 'thickness', 0.1, 3, 0.01, 1.2)],
    compute({a, b}) {
      const g = C.sqrt;
      const edge = (v) => C.sample((u) => g([u, v]), -9, 9, 160);
      const lv = levels(0.5, 20).filter((v) => v > 0 && (v < a || v > a + b));
      const R = [0.001, 2.6];
      return {
        panels: [
          P('z-plane', [0, 2.6], [0, 2.6], [contour((z) => 2 * z[0] * z[1], R, R, lv, 70, {c: 'a', w: 1.4}), F([...edge(a), ...edge(a + b).reverse()], 'muted', {fo: 0.5, w: 0}), L(edge(a), OUT), L(edge(a + b), OUT), field((z) => [2 * z[0], -2 * z[1]], [0, 2.6], [0, 2.6], 9, {o: 0.55})]),
          P('Ω-plane', [-4, 4], [-0.5, 7.5], [lv.map((v) => L([[-9, v], [9, v]], {c: 'a', w: 1.4})), F([[-9, a], [9, a], [9, a + b], [-9, a + b]], 'muted', {fo: 0.5, w: 0}), L([[-9, a], [9, a]], OUT), L([[-9, a + b], [9, a + b]], OUT)]),
        ],
        stats: [['flux that was frozen', f(b)]],
        note: 'So to find the flow round a given obstacle, look for an analytic map that sends its edge to a horizontal line.',
      };
    },
  },

  cylinderCirculation: {
    title: 'A spinning cylinder in a stream',
    subtitle: 'Add a vortex and watch the two stagnation points move',
    fig: '12.12, 12.13 and 12.14',
    formula: '$\\Omega(z)=z+\\dfrac1z+iB\\log z$',
    params: [S('b', 'circulation B', -3.5, 3.5, 0.01, 1, 'At |B| = 2 the stagnation points meet.', {ms: 8000})],
    compute({b}) {
      const Psi = (z) => { const r = abs(z); return z[1] * (1 - 1 / (r * r)) + b * Math.log(r); };
      const H = (z) => add([1, 0], neg(inv(mul(z, z))), mul([0, b], inv(z)));
      const disc = 4 - b * b;
      const st = disc >= 0 ? [1, -1].map((s) => [(s * Math.sqrt(disc)) / 2, -b / 2]) : [1, -1].map((s) => [0, (-b + s * Math.sqrt(-disc)) / 2]).filter((z) => abs(z) > 1);
      const x = [-3.2, 3.2];
      const y = [-2.7, 2.7];
      const speeds = [pol(1, Math.PI / 2), pol(1, -Math.PI / 2)].map((z) => abs(H(z)));
      const key = Psi(st[0]);
      return {
        panels: [P('Flow from left to right', x, y, [
          contour((z) => (abs(z) < 0.94 ? NaN : Psi(z)), x, y, levels(0.3, 24).map((v) => v + key), 120, {c: 'a', w: 1.2}),
          contour((z) => (abs(z) < 0.94 ? NaN : Psi(z)), x, y, [key], 120, {c: 'd', w: 2.2}),
          field((z) => (abs(z) < 1.1 ? O : conj(H(z))), x, y, 11, {o: 0.5}),
          F(DISC, 'muted', {fo: 1, w: 0}),
          L(DISC, {c: 'ink', w: 2.4}),
          Math.abs(b) > 0.05 ? L(arc(O, 0.5, b > 0 ? 2.6 : 0.5, b > 0 ? 0.5 : 2.6), {w: 2, head: true}) : [],
          st.map((z) => D(z, '', {c: 'b', r: 5})),
        ], {axes: false})],
        stats: [['speed at the top', f(speeds[0])], ['speed at the bottom', f(speeds[1])], ['stagnation points', disc > 0.001 ? 'two, on the cylinder' : disc > -0.001 ? 'they have just met' : 'one, out in the stream'], ['sideways force', Math.abs(b) < 0.005 ? 'none' : b > 0 ? 'upwards' : 'downwards']],
        note: 'Where the flow is faster the pressure is lower. So a spinning ball in an air stream is pushed sideways: the Magnus effect.',
      };
    },
  },

  slitPlane: {
    title: 'The potential opens the cylinder into a slit',
    subtitle: 'Slide the tile across the slit and see where it comes out',
    fig: '12.15',
    formula: '$\\Omega(z)=z+\\dfrac1z:\\;\\{|z|>1\\}\\longleftrightarrow\\mathbb C\\setminus[-2,2]$',
    params: [S('u', 'tile: Φ', -3.5, 3, 0.01, 0.3), S('v', 'tile: Ψ', -2.4, 2, 0.01, 0.5, 'Pass through 0.', {ms: 8000})],
    compute({u, v}) {
      const back = (w) => { const s = mul(C.sqrt(sub(w, [2, 0])), C.sqrt(add(w, [2, 0]))); return scale(add(w, s), 0.5); };
      const tile = polygon([[0, 0], [0.8, 0], [0.8, 0.3], [0.3, 0.3], [0.3, 0.9], [0, 0.9]], 10).map((q) => add(q, [u, v]));
      const cut = (side) => {
        // Clip the tile by the line Ψ = 0, so each half is mapped separately.
        const out = [];
        tile.forEach((q, j) => { const p = tile[(j + 1) % tile.length]; const [a, b] = [side * q[1], side * p[1]]; if (a >= 0) out.push(q); if (a >= 0 !== b >= 0) { const x = C.lerp(q, p, a / (a - b)); out.push([x[0], side * 1e-6]); } });
        return out;
      };
      const halves = [1, -1].map(cut);
      const grid = levels(0.5, 8);
      const R = [[-3.6, 3.6], [-2.7, 2.7]];
      const W = (z) => (abs(z) < 0.97 ? [NaN, NaN] : add(z, inv(z)));
      return {
        panels: [
          P('z-plane', ...R, [contour((z) => W(z)[0], ...R, grid, 96, {c: 'muted', w: 0.8}), contour((z) => W(z)[1], ...R, grid, 96, {c: 'a', w: 1.1}), F(DISC, 'muted', {fo: 1, w: 0}), L(arc(O, 1, 0, Math.PI), {c: 'c', w: 3.4}), L(arc(O, 1, Math.PI, TAU), {c: 'd', w: 3.4}), halves.map((h) => (h.length > 2 ? F(h.map(back), 'b', {fo: 0.65, w: 1.6}) : []))], {axes: false}),
          P('Ω-plane', ...R, [grid.map((g) => [L([[-9, g], [9, g]], {c: 'a', w: 1}), L([[g, -9], [g, 9]], {c: 'muted', w: 0.8})]), L([[-2, 0.05], [2, 0.05]], {c: 'c', w: 3}), L([[-2, -0.05], [2, -0.05]], {c: 'd', w: 3}), F(tile, 'b', {fo: 0.65, w: 1.6}), D([-2, 0], '−2', {r: 3, at: [0, 1]}), D([2, 0], '2', {r: 3, at: [0, 1]})], {axes: false}),
        ],
        stats: [['tile is', halves[0].length > 2 && halves[1].length > 2 ? 'crossing Ψ = 0' : v >= 0 ? 'above' : 'below'], ['Ω(corner)', fz([u, v])], ['z(corner)', fz(back([u, v]))]],
        note: 'The two sides of the slit are the upper and the lower half of the circle. A tile that crosses the slit is torn in two, but beyond ±2 it passes undamaged.',
      };
    },
  },

  conductorField: {
    title: 'A metal cylinder in an electric field',
    subtitle: 'Now the surface must be an equipotential, so field lines meet it at right angles',
    fig: '12.16',
    formula: '$\\Omega(z)=e^{-i\\tau}z-\\dfrac{e^{i\\tau}}z\\;\\Rightarrow\\;\\Phi=0\\text{ on }|z|=1$',
    params: [S('t', 'direction τ of the field', 0, 360, 1, 90, '', DEG)],
    compute({t}) {
      const e = pol(1, -rad(t));
      // Ω = e^{−it} z − e^{it}/z, so that Φ vanishes on |z| = 1 and H → e^{−it} far away.
      const W = (z) => (abs(z) < 0.95 ? [NaN, NaN] : sub(mul(e, z), mul(conj(e), inv(z))));
      const H = (z) => add(e, mul(conj(e), inv(mul(z, z))));
      const R = [[-3, 3], [-2.6, 2.6]];
      const lv = levels(0.35, 14);
      const charge = ring(28, 1).map((z) => ({z, q: 2 * (z[0] * Math.cos(rad(t)) + z[1] * Math.sin(rad(t)))}));
      return {
        panels: [P('Field lines (blue) and equipotentials (grey)', ...R, [contour((z) => W(z)[0], ...R, lv, 96, {c: 'muted', w: 0.8}), contour((z) => W(z)[1], ...R, lv, 96, {c: 'a', w: 1.4}), field((z) => (abs(z) < 1.1 ? O : conj(H(z))), ...R, 10, {o: 0.5}), F(DISC, 'muted', {fo: 1, w: 0}), L(DISC, {c: 'ink', w: 2}), charge.map(({z, q}) => F(arc(scale(z, 0.88), 0.045 * Math.abs(q), 0, TAU, 16), q > 0 ? 'b' : 'd', {fo: 0.9, w: 0}))], {axes: false})],
        stats: [['greatest field at the surface', '2'], ['field at right angles to E', '0']],
        note: 'Charges move until there is no field left inside. Orange: positive. Purple: negative. Multiplying a potential by i turns a problem about obstacles into one about conductors.',
      };
    },
  },

  wallImages: {
    title: 'The method of images: a wall',
    subtitle: 'Remove the wall and put a mirror image behind it',
    fig: '12.18 and 12.19',
    formula: '$\\Omega(z)=\\log(z-s)+\\log(z-\\bar s)$',
    params: [{key: 'k', label: 'above the wall', default: 0, options: [{value: 0, label: 'source'}, {value: 1, label: 'vortex'}]}, S('h', 'height', 0.3, 2, 0.01, 1), S('m', 'reveal the image', 0, 1, 0.01, 0.4, '', {ms: 3000})],
    compute({k, h, m}) {
      const s = [0, h];
      const H = k ? (z) => mul([0, -1], sub(inv(sub(z, s)), inv(sub(z, conj(s))))) : (z) => add(inv(sub(z, s)), inv(sub(z, conj(s))));
      const V = (z) => conj(H(z));
      const R = [[-3.6, 3.6], [-2.7, 2.7]];
      const Psi = (z) => -Math.log(abs(sub(z, s))) + Math.log(abs(sub(z, conj(s))));
      return {
        panels: [P(m > 0.98 ? 'Both halves' : 'Above and below the wall', ...R, [
          k ? contour(Psi, ...R, levels(0.3, 12), 90, {c: 'a', w: 1.4}) : [flows(V, ring(28, 0.12, s, 0.05), 7, 'a', {box: 4.5, stop: ([, y]) => y < 0}), flows(V, ring(28, 0.12, conj(s), 0.05), 7, 'a', {box: 4.5, stop: ([, y]) => y > 0}, 1)],
          field(V, ...R, 14, {o: 0.45}),
          F([[-9, 0], [9, 0], [9, -9], [-9, -9]], 'muted', {fo: 0.95 * (1 - m), w: 0}),
          L([[-9, 0], [9, 0]], OUT),
          D(s, 's', {c: 'b', r: 6}),
          m > 0.2 ? D(conj(s), 'image', {c: 'd', r: 6}) : [],
        ], {axes: false})],
        stats: [['speed at the foot of the wall', f(abs(H([0, 0])))], ['greatest speed along the wall', k ? f(abs(H([0, 0]))) : `${f(1 / h)} at ±${f(h)}`]],
        note: k ? 'A vortex needs an image that turns the opposite way. Then the wall is a streamline.' : 'By symmetry nothing crosses the real axis, so it makes no difference whether there is a wall there.',
      };
    },
  },

  circleTheorem: {
    title: 'The method of images: a cylinder',
    subtitle: 'The image sits at the inverse point 1/s̄',
    fig: '12.17, 12.20 and 12.21',
    formula: '$\\Omega(z)=F(z)+\\overline{F(1/\\bar z)}$',
    params: [
      {key: 'k', label: 'outside the cylinder', default: 2, options: [{value: 0, label: 'source'}, {value: 1, label: 'vortex'}, {value: 2, label: 'dipole'}]},
      S('r', '|s|', 1.15, 3, 0.01, 1.9),
      S('t', 'direction of the dipole', 0, 360, 1, 100, '', DEG),
      S('m', 'reveal the images', 0, 1, 0.01, 0.35, '', {ms: 3000}),
      S('yaw', 'turn the sphere', 0, 360, 1, 240, '', DEG),
    ],
    compute({k, r, t, m, yaw}) {
      const s = [r, 0];
      const q = [1 / r, 0];
      const e = pol(1, rad(t));
      const dF = [(z) => inv(sub(z, s)), (z) => mul([0, -1], inv(sub(z, s))), (z) => mul(e, inv(C.ipow(sub(z, s), 2)))][k];
      // d/dz of conj F(1/z̄) = −conj(F′(1/z̄))/z²
      const H = (z) => sub(dF(z), sdiv(conj(dF(inv(conj(z)))), mul(z, z)));
      const V = (z) => conj(H(z));
      const near = r - 1;
      // Outside: integrate from the source, or draw level curves of Ψ. Inside: the same lines, inverted.
      const Psi = k === 1
        ? (z) => Math.log(abs(sub(inv(conj(z)), s)) / abs(sub(z, s)))
        : (z) => -mul(e, inv(sub(z, s)))[1] + mul(e, inv(sub(inv(conj(z)), s)))[1];
      const steps = k === 1 ? levels(0.3, 12) : [0.06, 0.15, 0.3, 0.5, 0.8, 1.2, 1.8, 2.6, 4].flatMap((v) => [v, -v]);
      const outL = k === 0
        ? ring(26, 0.1, s, 0.06).map((z) => trace(V, z, 12, {ds: 0.03, box: 5, stop: (w) => abs(w) < 0.999 || abs(sub(w, s)) < 0.06}))
        : ringContours(Psi, [0, 2.4], steps.filter((v) => v), (z) => z, {jump: k === 1 ? 1.2 : 3}, 80).flatMap((it) => it.segs).filter((l) => l.length > 4);
      const inL = outL.map((l) => l.map((z) => inv(conj(z))));
      const cam = camera(rad(yaw), rad(15));
      return {
        panels: [
          P('Plane', [-3.2, 4.2], [-3.2, 3.2], [outL.map((l) => [L(l, {c: 'a', w: 1.3}), k ? [] : chevron(l, 0.5, 'a')]), k ? field((z) => (abs(z) < 1.1 ? O : V(z)), [-3.2, 4.2], [-3.2, 3.2], 13, {o: 0.6}) : [], inL.map((l) => L(l, {c: 'd', w: 0.9})), F(DISC, 'muted', {fo: 0.96 * (1 - m), w: 0}), L(DISC, OUT), D(s, 's', {c: 'b', r: 6}), m > 0.2 ? [D(q, '', {c: 'd', r: 4}), k < 2 ? D(O, '', {c: 'c', r: 4}) : []] : []], {axes: false}),
          PO('Riemann sphere', 1.2, [globe(cam, {}), onSphere(cam, DISC.map(toSphere), {c: 'ink', w: 2.6}), outL.map((l) => onSphere(cam, l.map(toSphere), {c: 'a', w: 1.2})), inL.map((l) => onSphere(cam, l.map(toSphere), {c: 'd', w: 1})), spot(cam, toSphere(s), 's', {c: 'b', r: 5}), spot(cam, toSphere(q), '', {c: 'd', r: 5})], {axes: false}),
        ],
        stats: [['image at 1/s̄', f(1 / r)], ['also at 0', k === 0 ? 'an equal sink' : k === 1 ? 'a vortex that balances the image' : 'nothing'], ['flow across |z| = 1 at i', f(Math.abs(V([0, 1])[1]), 4)]],
        note: near < 0.4 ? 'When s is close to the cylinder, the surface looks flat and the image is almost a mirror image.' : 'On the sphere the cylinder is the equator and inversion is an ordinary reflection. So the picture is symmetrical in the plane of the equator.',
      };
    },
  },

  ellipseObstacle: {
    title: 'From a circle to an ellipse',
    subtitle: 'Carry the flow across with a conformal map',
    fig: '12.22, 12.23 and 12.24',
    formula: '$z=w+\\dfrac{c^2}w$',
    params: [S('c', 'c²', -0.95, 0.95, 0.01, 0.5, 'c² → 1 gives a flat plate.'), S('t', 'direction of the stream', -90, 90, 1, 25, '', {unit: '°'})],
    compute({c, t}) {
      const g = (w) => add(w, scale(inv(w), c));
      const e = pol(1, -rad(t));
      const W = (w) => add(mul(e, w), mul(conj(e), inv(w)));
      const lv = levels(0.35, 14);
      const flow = (m) => ringContours((w) => W(w)[1], [0, 1.6], lv, m, {c: 'a', w: 1.3});
      const st = [pol(1, rad(t)), pol(-1, rad(t))];
      return {
        panels: [
          PO('w-plane', 2.9, [flow((w) => w), [1.35, 1.7, 2.1].map((r) => CIR(O, r, {dash: 1, w: 0.9})), solid(DISC), L(DISC, OUT), st.map((z) => D(z, '', {c: 'b'}))], {axes: false}),
          PO('z-plane', 2.9, [flow(g), [1.35, 1.7, 2.1].map((r) => L(arc(O, r, 0, TAU, 90).map(g), {c: 'muted', dash: 1, w: 0.9})), solid(DISC.map(g)), L(DISC.map(g), OUT), st.map((z) => D(g(z), '', {c: 'b'}))], {axes: false}),
        ],
        stats: [['half-axes of the ellipse', `${f(1 + c)} and ${f(1 - c)}`], ['direction far away', `${t}° in both planes`]],
        note: 'Far away the map hardly changes anything, so the incoming stream is the same. The circles |w| = const become confocal ellipses.',
      };
    },
  },

  obstacleMap: {
    title: 'A flow round an obstacle is a map to a disc',
    subtitle: 'Match streamline with streamline and equipotential with equipotential',
    fig: '12.25',
    formula: '$f:\\;\\text{outside of }R\\longrightarrow\\text{outside of the unit disc}$',
    params: [S('a', 'flatten', -0.45, 0.45, 0.01, 0.15), S('b', 'sharpen', 0, 0.26, 0.01, 0.2), S('t', 'direction of the stream', -90, 90, 1, 0, '', {unit: '°'}), S('r', 'tile: distance', 1.1, 2.6, 0.01, 1.5), S('p', 'tile: angle', 0, 360, 1, 50, '', DEG)],
    compute({a, b, t, r, p}) {
      const g = eggOut(a, b);
      const e = pol(1, -rad(t));
      const W = (w) => add(mul(e, w), mul(conj(e), inv(w)));
      const lv = levels(0.35, 14);
      const draw = (m) => [ringContours((w) => W(w)[0], [0, 1.6], lv, m, {c: 'muted', w: 0.8}), ringContours((w) => W(w)[1], [0, 1.6], lv, m, {c: 'a', w: 1.3})];
      const tile = polygon([[0, 0], [0.3, 0], [0.3, 0.12], [0.12, 0.12], [0.12, 0.4], [0, 0.4]], 6).map(([x, y]) => pol(r * Math.exp(x), rad(p) + y));
      return {
        panels: [
          PO('Round R', 3, [draw(g), solid(DISC.map(g)), L(DISC.map(g), OUT), F(tile.map(g), 'b', {fo: 0.65})], {axes: false}),
          PO('Round the disc', 3, [draw((w) => w), solid(DISC), L(DISC, OUT), F(tile, 'b', {fo: 0.65})], {axes: false}),
        ],
        stats: [['w', fz(pol(r, rad(p)))], ['z', fz(g(pol(r, rad(p))))]],
        note: 'Each point outside R lies on one streamline and one equipotential. Send it to the point outside the disc with the same Φ and Ψ. That rule is the Riemann map.',
      };
    },
  },

  discVortex: {
    title: 'A vortex in a round dish',
    subtitle: 'The image at 1/p̄ lies outside. The flow lines form a net of circles',
    fig: '12.29 and 12.30',
    formula: '$\\Omega(z)=-i\\log\\dfrac{z-p}{\\bar pz-1}$',
    params: [S('r', '|p|', 0.05, 0.9, 0.01, 0.55), S('t', 'angle of p', 0, 360, 1, 200, '', DEG), S('m', 'reveal the outside', 0, 1, 0.01, 0.6, '', {ms: 3000})],
    compute({r, t, m}) {
      const p = pol(r, rad(t));
      const q = pol(1 / r, rad(t));
      const M = swap(p);
      const h = 2.6;
      const lines = levels(0.35, 10);
      const G = (z) => Math.log(abs(mob(M, z)));
      const full = C.range(8).map((k) => C.sample((s) => mob(M, pol(Math.tan(s), (Math.PI * k) / 8)), -1.5607, 1.5607, 240));
      return {
        panels: [PO('Streamlines (blue) and equipotentials (grey)', h, [
          full.map((l) => curves(l, {c: 'muted', w: 0.8, dash: 1}, 9)),
          contour(G, [-h, h], [-h, h], lines, 110, {c: 'a', w: 1.4}),
          F([...arc(O, 9, 0, TAU, 60), ...arc(O, 1, TAU, 0, 90)], 'muted', {fo: 0.95 * (1 - m), w: 0}),
          L(DISC, OUT),
          D(p, 'p', {c: 'b', r: 5}),
          m > 0.2 ? D(q, '1/p̄', {c: 'd', r: 5}) : [],
        ], {axes: false})],
        stats: [['|p|·|1/p̄|', '1'], ['speed at the nearest rim point', f((1 - r * r) / (1 - r) ** 2)], ['speed at the farthest', f((1 - r * r) / (1 + r) ** 2)]],
        note: 'exp(iΩ) = (z − p)/(p̄z − 1) is exactly the disc automorphism of chapter 3. The flow has found the map by itself.',
      };
    },
  },

  interiorFlows: {
    title: 'Flows inside a region give its Riemann map',
    subtitle: 'A vortex, a source or a dipole at p, with a solid or conducting wall',
    fig: '12.26, 12.27 and 12.28',
    formula: '$f=e^{i\\Omega}\\;(\\text{vortex}),\\qquad f=e^{\\Omega}\\;(\\text{source})$',
    params: [{key: 'k', label: 'at p', default: 0, options: [{value: 0, label: 'vortex'}, {value: 1, label: 'source'}, {value: 2, label: 'dipole'}]}, S('q', 'dent in the region', 0, 0.8, 0.01, 0.65), S('r', 'p: distance', 0, 0.85, 0.01, 0.35), S('t', 'p: angle', 0, 360, 1, 230, '', DEG), S('s', 'tile: distance from p', 0.15, 0.75, 0.01, 0.45)],
    compute({k, q, r, t, s}) {
      const g = dented(q);
      const a = pol(r, rad(t));
      const go = (w) => g(mob(swap(a), w));
      const rays = C.range(16).map((j) => C.sample((x) => pol(x, (TAU * j) / 16), 0.03, 1, 50));
      const rings = [0.9, 0.74, 0.58, 0.44, 0.32, 0.22, 0.14, 0.08].map((x) => arc(O, x, TAU, 0, 90));
      const di = (w) => add(w, inv(w));
      const lv = levels(0.4, 20);
      const net = (m) => (k === 2
        ? [ringContours((w) => di(w)[0], [-2.6, 0], lv, m, {c: 'muted', w: 0.8, jump: 1.6}, 50), ringContours((w) => di(w)[1], [-2.6, 0], lv, m, {c: 'a', w: 1.3, jump: 1.6}, 50)]
        : [rings.map((l) => [L(l.map(m), {c: k ? 'muted' : 'a', w: k ? 0.8 : 1.4}), k ? [] : chevron(l.map(m), 0.3, 'a')]), rays.map((l) => [L(l.map(m), {c: k ? 'a' : 'muted', w: k ? 1.4 : 0.8}), k ? chevron(l.map(m), 0.6, 'a') : []])]);
      const tile = polygon([[0, 0], [0.35, 0], [0.35, 0.3], [0.15, 0.3], [0.15, 0.8], [0, 0.8]], 8).map(([x, y]) => pol(s * Math.exp(x * 0.7), y + 0.3));
      const rim = DISC.map(g);
      const [X, Y] = fit(rim, 1, 1.1);
      return {
        panels: [
          P('Region B', X, Y, [F(rim, 'a', {fo: 0.05, w: 0}), net(go), F(tile.map(go), 'b', {fo: 0.65}), L([...rim, rim[0]], OUT), D(go(O), 'p', {c: 'd', r: 5})], {axes: false}),
          PO('Unit disc', 1.1, [F(DISC, 'a', {fo: 0.05, w: 0}), net((w) => w), F(tile, 'b', {fo: 0.65}), L(DISC, OUT), D(O, '0', {c: 'd', r: 5})], {axes: false}),
        ],
        stats: [['p', fz(go(O))], ['streamlines', ['closed loops round p', 'from p to the wall', 'from p back to p'][k]]],
        note: 'Streamlines go to streamlines and equipotentials to equipotentials. So the physical flow in B defines a conformal map on to the disc, with p sent to 0.',
      };
    },
  },

  rimThroughPoint: {
    title: 'Temperature by looking through a point',
    subtitle: 'Project the hot arc through a to the other side of the rim, and measure it there',
    fig: '12.32, 12.33 and 12.36',
    formula: '$T(a)=\\dfrac{100^\\circ}{2\\pi}K^*=100^\\circ\\left(\\dfrac\\lambda\\pi-\\dfrac K{2\\pi}\\right)$',
    params: [S('r', '|a|', 0, 0.97, 0.01, 0.5), S('t', 'angle of a', 0, 360, 1, 150, '', DEG), S('w', 'size of the hot arc K', 10, 350, 1, 130, '', {unit: '°'})],
    compute({r, t, w}) {
      const a = pol(r, rad(t));
      const star = (z) => { const u = unit(sub(a, z)); return add(z, scale(u, -2 * dot(z, u))); };
      const K = rad(w);
      const hot = C.sample((x) => pol(1, x), -K / 2, K / 2, 160);
      const im = hot.map(star);
      const un = C.unwrap(im);
      const Ks = Math.abs(un[160] - un[0]);
      const seen = C.unwrap(hot.map((z) => sub(z, a)));
      const lam = Math.abs(seen[160] - seen[0]);
      const T0 = rimMean((x) => poisson(a, pol(1, x)) * RIMS[0].T(x, K));
      return {
        panels: [PO('Disc with a hot arc', 1.25, [F(DISC, 'a', {fo: 0.05, w: 0}), L(DISC, {c: 'a', w: 1.6}), [0, 20, 40, 60, 80, 100, 120, 140, 160].map((j) => [L([hot[j], a], {c: 'b', w: 0.9}), L([a, im[j]], {c: 'c', w: 0.9, dash: 1})]), L(hot, {c: 'b', w: 6}), L(im, {c: 'c', w: 6}), T(pol(1.12, 0), 'K', {c: 'b'}), T(pol(1.14, arg(im[80])), 'K*', {c: 'c'}), D(a, 'a')], {axes: false})],
        stats: [['K* ÷ whole rim', `${f((Ks / TAU) * 100, 1)}%`], ['from the angle λ', `${f((lam / Math.PI - K / TAU) * 100, 1)}%`], ['temperature by Poisson’s formula', `${f(T0, 1)}°`]],
        note: 'Put your eye near a cold part of the rim: almost everything you project lands on a short arc close by, and T is small. At the centre K* is as long as K.',
      };
    },
  },

  poissonKernel: {
    title: 'Poisson’s formula: a weighted average of the rim',
    subtitle: 'The nearer a rim point, the more it counts',
    fig: '12.34 and 12.35',
    formula: '$\\mathcal P_a(z)=\\dfrac{R^2-|a|^2}{|z-a|^2}=\\operatorname{Re}\\left(\\dfrac{z+a}{z-a}\\right)$',
    params: [{key: 'k', label: 'rim temperature', default: 1, options: rimOptions}, S('r', '|a|', 0, 0.95, 0.01, 0.6), S('t', 'angle of a', 0, 360, 1, 60, '', DEG), S('z', 'angle of z', 0, 360, 1, 120, '', DEG)],
    compute({k, r, t, z: zt}) {
      const a = pol(r, rad(t));
      const z = pol(1, rad(zt));
      const Tf = (x) => RIMS[k].T(x, rad(130));
      const T0 = rimMean((x) => poisson(a, pol(1, x)) * Tf(x));
      const top = Math.max(2, (1 + r) / (1 - r)) * 1.1;
      const weight = C.sample((x) => [x, poisson(a, pol(1, x))], 0, TAU, 240);
      const u = unit(sub(z, a));
      const E = add(z, scale(u, -2 * dot(z, u)));
      return {
        panels: [
          PO('Disc', 1.25, [F(DISC, 'a', {fo: 0.05, w: 0}), hotRim(Tf), L([neg(z), z], {c: 'muted', w: 1, dash: 1}), L([neg(z), E, z], {c: 'muted', w: 1}), A(neg(z), a, {c: 'c', w: 2.2, label: 'z + a'}), A(a, z, {c: 'd', w: 2.2, label: 'z − a'}), D(O, '0', {r: 2.5}), D(a, 'a'), D(z, 'z'), D(neg(z), '−z', {open: true})], {axes: false}),
          P('Weight (purple) and rim temperature ÷ 50 (orange)', [0, TAU], [0, top], [F([[0, 0], ...weight, [TAU, 0]], 'd', {w: 2}), L(C.sample((x) => [x, Tf(x) / 50], 0, TAU, 400), {c: 'b', w: 2}), D([rad(zt), poisson(a, z)], 'z', {c: 'd'})], {ratio: 1.1}),
        ],
        stats: [['weight at z', f(poisson(a, z))], ['average weight', f(rimMean((x) => poisson(a, pol(1, x))), 3)], ['T(a)', `${f(T0, 1)}°`], ['T at the centre', `${f(rimMean(Tf), 1)}°`]],
        note: 'The weights always average 1. At the centre they are all equal, and Poisson’s formula becomes Gauss’s mean value theorem.',
      };
    },
  },

  hyperbolicObserver: {
    title: 'What a hyperbolic observer sees',
    subtitle: 'Light travels along h-lines. Average the rim temperature over all directions of view',
    fig: '12.37 and 12.38',
    formula: '$T(a)=\\text{average of the rim temperatures seen from }a$',
    params: [{key: 'k', label: 'rim temperature', default: 0, options: rimOptions}, {key: 'm', label: 'light travels along', default: 1, options: [{value: 0, label: 'straight lines'}, {value: 1, label: 'h-lines'}]}, S('r', '|a|', 0, 0.95, 0.01, 0.6), S('t', 'angle of a', 0, 360, 1, 215, '', DEG), S('n', 'number of rays', 8, 60, 1, 24)],
    compute({k, m, r, t, n}) {
      const a = pol(r, rad(t));
      const Tf = (x) => RIMS[k].T(x, rad(130));
      const end = (x) => { if (m) return mob(swap(a), neg(pol(1, x))); const u = pol(1, x); const b = dot(a, u); return add(a, scale(u, -b + Math.sqrt(b * b + 1 - r * r))); };
      const ang = (j, N) => (TAU * (j + 0.5)) / N;
      const rays = C.range(n).map((j) => { const x = ang(j, n); const e = end(x); const pts = m ? C.sample((s) => mob(swap(a), neg(pol(s, x))), 0, 1, 24) : [a, e]; return {pts, e, T: Tf(arg(e))}; });
      const seen = C.range(2000).reduce((s, j) => s + Tf(arg(end(ang(j, 2000)))), 0) / 2000;
      const T0 = rimMean((x) => poisson(a, pol(1, x)) * Tf(x));
      const avg = rimMean(Tf);
      return {
        panels: [PO('Rays at equal angles from a', 1.2, [F(DISC, 'a', {fo: 0.05, w: 0}), hotRim(Tf), rays.map(({pts, T: v}) => L(pts, {c: v > 50 ? 'b' : 'a', w: 1.2})), rays.map(({e, T: v}) => D(e, '', {c: v > 50 ? 'b' : 'a', r: 2.6})), D(a, 'a')], {axes: false})],
        stats: [[`average over these ${n} rays`, `${f(rays.reduce((s, q) => s + q.T, 0) / n, 1)}°`], ['average over all directions', `${f(seen, 1)}°`], ['true temperature T(a)', `${f(T0, 1)}°`], ...(m ? [] : [['2 × seen − rim average', `${f(2 * seen - avg, 1)}°`]])],
        note: m ? 'In the hyperbolic disc the average of what you see is the temperature where you stand.' : 'With straight lines the average seen is not T(a). Neumann’s correction is to double it and subtract the average of the whole rim.',
      };
    },
  },

  halfPlaneTemperature: {
    title: 'Temperature in the half-plane is an angle',
    subtitle: 'A hot interval on a cold edge: T is the angle it fills, divided by π',
    fig: '12.39, 12.40 and 12.41',
    formula: '$T(a)=\\dfrac{100^\\circ}\\pi\\,\\omega,\\qquad T(X+iY)=\\dfrac1\\pi\\displaystyle\\int_{-\\infty}^\\infty\\frac{Y\\,T(x)}{(X-x)^2+Y^2}\\,dx$',
    params: [S('x', 'a: X', -3, 3, 0.01, 0.8), S('y', 'a: Y', 0.1, 3, 0.01, 1.1), S('p', 'hot interval from', -3, 2.5, 0.01, -1), S('w', 'its length', 0.1, 4, 0.01, 1.8), S('n', 'number of h-rays', 8, 60, 1, 24)],
    compute({x, y, p, w, n}) {
      const a = [x, y];
      const q = p + w;
      const om = Math.atan((q - x) / y) - Math.atan((p - x) / y);
      const rays = C.range(n).map((j) => {
        const t = (TAU * (j + 0.5)) / n;
        // h-ray leaving a in direction t: the end point on the real axis is X + Y·tan(t/2 + π/4).
        const e = x + y * Math.tan(t / 2 + Math.PI / 4);
        const pts = C.sample((s) => { const v = pol(s, t); const c = mul(I, sdiv(add([1, 0], mul([0, -1], v)), sub([1, 0], mul([0, -1], v)))); return [x + y * c[0], y * c[1]]; }, 0, 0.9999, 60);
        return {e, pts, hot: e > p && e < q};
      });
      return {
        panels: [P('Upper half-plane', [-4, 4], [-0.45, 4.4], [F([[-99, 0], [99, 0], [99, -9], [-99, -9]], 'muted', {fo: 0.35, w: 0}), F([a, [p, 0], [q, 0]], 'b', {fo: 0.22, w: 1.6}), rays.map(({pts, hot}) => L(pts, {c: hot ? 'b' : 'a', w: 1})), L([[-99, 0], [99, 0]], {c: 'a', w: 2.4}), L([[p, 0], [q, 0]], {c: 'b', w: 7}), D(a, 'a')], {axes: false})],
        stats: [['angle ω filled by the hot interval', `${f(C.deg(om), 1)}°`], ['T(a) = ω/π', `${f((om / Math.PI) * 100, 1)}°`], ['share of h-rays that end there', `${f((rays.filter((v) => v.hot).length / n) * 100, 1)}%`]],
        note: 'The same temperature is found in two ways: as an ordinary angle divided by 180°, and as the share of the hyperbolic field of view.',
      };
    },
  },

  greenAverage: {
    title: 'Any region: follow the heat',
    subtitle: 'Put a point source of heat at a. Its streamlines tell you how to average the boundary values',
    fig: '12.31, 12.42, 12.43 and 12.44',
    formula: '$T(a)=\\dfrac1{2\\pi}\\displaystyle\\oint_B T(z)\\,\\mathcal Q(z)\\,ds$',
    params: [{key: 'k', label: 'boundary temperature', default: 0, options: rimOptions}, S('q', 'dent in the region', 0, 0.8, 0.01, 0.65), S('r', 'a: distance', 0, 0.9, 0.01, 0.4), S('t', 'a: angle', 0, 360, 1, 190, '', DEG), S('n', 'number of streamlines', 8, 60, 1, 28)],
    compute({k, q, r, t, n}) {
      const g = dented(q);
      const a = pol(r, rad(t));
      const Tf = (x) => RIMS[k].T(x, rad(130));
      const M = (w) => mob(swap(a), w);
      const rays = C.range(n).map((j) => { const x = (TAU * (j + 0.5)) / n; const e = M(pol(1, x)); return {x, e, T: Tf(arg(e)), pts: C.sample((s) => g(M(pol(s, x))), 0, 1, 30)}; });
      const T0 = rimMean((x) => Tf(arg(M(pol(1, x)))));
      const rim = DISC.map(g);
      const [X, Y] = fit(rim, 1, 1.12);
      const iso = [0.25, 0.5, 0.75].map((s) => arc(O, s, 0, TAU, 80));
      const col = (v) => (v > 50 ? 'b' : 'a');
      return {
        panels: [
          P('Region R', X, Y, [F(rim, 'a', {fo: 0.05, w: 0}), iso.map((l) => L(l.map((w) => g(M(w))), {c: 'muted', w: 0.9, dash: 1})), rays.map((v) => L(v.pts, {c: col(v.T), w: 1.2})), hotRim(Tf, g), rays.map((v) => D(g(v.e), '', {c: col(v.T), r: 2.6})), D(g(a), 'a')], {axes: false}),
          PO('Its image: a disc with a at the centre', 1.12, [F(DISC, 'a', {fo: 0.05, w: 0}), iso.map((l) => L(l, {c: 'muted', w: 0.9, dash: 1})), rays.map((v) => L([O, pol(1, v.x)], {c: col(v.T), w: 1.2})), hotRim((x) => Tf(arg(M(pol(1, x))))), rays.map((v) => D(pol(1, v.x), '', {c: col(v.T), r: 2.6})), D(O, '0')], {axes: false}),
        ],
        stats: [[`average at the ends of ${n} streamlines`, `${f(rays.reduce((s, v) => s + v.T, 0) / n, 1)}°`], ['T(a)', `${f(T0, 1)}°`]],
        note: 'Map a to the centre of a disc: there the streamlines are evenly spaced, and Gauss says to take the plain average. Carry that back to R. Poisson’s formulas are the special cases of a disc and a half-plane.',
      };
    },
  },
};

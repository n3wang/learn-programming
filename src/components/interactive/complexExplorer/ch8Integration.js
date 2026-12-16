import * as C from './cx';
import {L, A, D, T, F, CIR, ANG, P, PO, arc, graph, S, DEG, fit} from './draw';
import {sdiv, polygon} from './geom';
import {spline, wind, integral, gap, burst, loopLine, regionNumbers, loopPath, loopOptions} from './loops';

const {add, sub, mul, scale, conj, abs, arg, pol, rad, f, fz, fdeg, TAU, O, I} = C;

/** Functions to integrate, with an antiderivative where there is one. */
const G = [
  {label: 'z', go: (z) => z, F: (z) => scale(mul(z, z), 0.5), Fs: '½z²'},
  {label: 'z²', go: (z) => mul(z, z), F: (z) => scale(C.ipow(z, 3), 1 / 3), Fs: '⅓z³'},
  {label: 'eᶻ', go: C.exp, F: C.exp, Fs: 'eᶻ'},
  {label: '1/z', go: (z) => sdiv([1, 0], z), F: C.log, Fs: 'log z'},
  {label: 'z̄ (conjugate)', go: conj},
];
const gOptions = (n) => G.slice(0, n).map(({label}, value) => ({label, value}));
/** Tip-to-tail partial sums of f(midpoint)·Δ, starting at `from`. */
const sums = (g, z, from = O) => {
  const out = [from];
  for (let k = 1; k < z.length; k++) out.push(add(out[k - 1], mul(g(C.mid(z[k - 1], z[k])), sub(z[k], z[k - 1]))));
  return out;
};
const chain = (pts, o = {}) => pts.slice(1).map((p, k) => A(pts[k], p, {c: 'b', w: 2, ...o}));
/** Panel around a set of points, always including the origin. */
const around = (title, pts, items, min = 0.6, o = {}) => {
  const [x, y] = fit([...pts, O], min, 1.25);
  return P(title, x, y, items, o);
};
const curveG = (x) => 1.3 + 0.9 * Math.sin(1.9 * x + 0.3) + 0.16 * x * x;
const areaG = (a, b) => {
  const H = (x) => 1.3 * x - (0.9 / 1.9) * Math.cos(1.9 * x + 0.3) + (0.16 * x ** 3) / 3;
  return H(b) - H(a);
};

export const CH8_INTEGRATION = {
  riemannSum: {
    title: 'The real integral as an area',
    subtitle: 'Compare three ways of replacing the curve',
    fig: '8.1, 8.2, 8.3 and 8.4',
    formula: '$\\displaystyle\\int_a^b f(x)\\,dx\\;\\approx\\;\\sum f(x_j)\\,\\Delta_j$',
    params: [
      {key: 'm', label: 'rule', default: 2, options: [{value: 0, label: 'left ends'}, {value: 1, label: 'trapezia'}, {value: 2, label: 'midpoints'}]},
      S('n', 'number of strips', 1, 40, 1, 6),
    ],
    compute({m, n}) {
      const b = 4;
      const d = b / n;
      const strips = C.range(n).map((k) => {
        const [l, r] = [k * d, (k + 1) * d];
        const [hl, hr] = m === 1 ? [curveG(l), curveG(r)] : m === 0 ? [curveG(l), curveG(l)] : [curveG((l + r) / 2), curveG((l + r) / 2)];
        return {l, r, hl, hr};
      });
      const sum = strips.reduce((s, q) => s + ((q.hl + q.hr) / 2) * d, 0);
      const exact = areaG(0, b);
      return {
        panels: [P('y = f(x)', [-0.2, 4.3], [-0.3, 5], [
          strips.map((q) => F([[q.l, 0], [q.r, 0], [q.r, q.hr], [q.l, q.hl]], 'a', {w: n > 24 ? 0.5 : 1})),
          graph(curveG, 0, b, {c: 'b', w: 2.6}),
          m === 2 && n < 25 ? strips.map((q) => D([(q.l + q.r) / 2, q.hl], '', {c: 'b', r: 2.5})) : [],
        ], {ratio: 1.6})],
        stats: [['sum', f(sum, 4)], ['exact area', f(exact, 4)], ['error', f(sum - exact, 4)]],
        note: 'Double the number of strips. The error with left ends falls by about 2, and with trapezia or midpoints by about 4.',
      };
    },
  },

  midpointError: {
    title: 'Why midpoints beat trapezia',
    subtitle: 'One strip under the microscope',
    fig: '8.5 and 8.6',
    formula: '$\\text{error}_{\\text{midpoint}}\\approx\\tfrac1{24}f^{\\prime\\prime}\\Delta^3,\\qquad\\text{error}_{\\text{trapezium}}\\approx-\\tfrac1{12}f^{\\prime\\prime}\\Delta^3$',
    params: [S('d', 'width Δ', 0.1, 1.6, 0.01, 1.4), S('k', 'bend f″', -1.5, 1.5, 0.01, 1), S('t', 'tilt the top edge', -1, 1, 0.01, 1, 'Tilting about the middle leaves the area alone.')],
    compute({d, k, t}) {
      const g = (x) => 1 + 0.5 * x + (k * x * x) / 2 + 0.12 * x ** 3;
      const [l, r] = [-d / 2, d / 2];
      const exact = d + (k * d ** 3) / 24;
      const slope = 0.5 * t;
      const curve = C.sample((x) => [x, g(x)], l, r, 40);
      return {
        panels: [P('One strip', [-1, 1], [-0.1, 2.1], [
          F([[l, 0], [r, 0], [r, 1 + slope * r], [l, 1 + slope * l]], 'a', {w: 1.4}),
          F([...curve, [r, 1 + slope * r], [l, 1 + slope * l]], 'c', {fo: 0.4, w: 0}),
          L([[l, g(l)], [r, g(r)]], {c: 'd', w: 1.8, dash: 1}),
          graph(g, -1, 1, {c: 'b', w: 2.8}),
          D([0, 1], 'P', {at: [0, 1]}),
          D([0, (g(l) + g(r)) / 2], 'Q', {c: 'd', at: [0, -1]}),
        ], {ratio: 1.5})],
        stats: [['midpoint error (curve − strip)', f(exact - d, 4)], ['trapezium error', f(exact - ((g(l) + g(r)) / 2) * d, 4)], ['Δ³·f″/24', f((k * d ** 3) / 24, 4)]],
        note: 'Tilt the flat top until it is the tangent at P: the area under it does not change. The midpoint error is the sliver between curve and tangent. The trapezium error has the other sign and is twice as large.',
      };
    },
  },

  contourSum: {
    title: 'Building a complex integral',
    subtitle: 'Amplitwist each step Δ by f(z), and join the results tip to tail',
    fig: '8.7, 8.8, 8.9 and 8.10',
    formula: '$\\displaystyle\\int_K f(z)\\,dz\\;\\approx\\;\\sum_j f(z_j)\\,\\Delta_j$',
    params: [
      {key: 'k', label: 'f(z)', default: 1, options: gOptions(5)},
      S('n', 'number of steps', 2, 40, 1, 9),
      S('j', 'highlight step', 1, 40, 1, 4),
      S('b', 'bend the path', -1.5, 1.5, 0.01, 0.8),
    ],
    compute({k, n, j, b}) {
      const g = G[k].go;
      const K = (t) => [0.5 + 1.3 * t + 0.35 * Math.sin(TAU * t) * b, 0.35 + 1.1 * t + b * 0.7 * Math.sin(Math.PI * t)];
      const z = C.sample(K, 0, 1, n);
      const i = Math.min(j, n) - 1;
      const m = C.mid(z[i], z[i + 1]);
      const R = sums(g, z);
      const fine = integral(g, C.sample(K, 0, 1, 600));
      const w = z.slice(1).map((q, q0) => g(C.mid(z[q0], q)));
      return {
        panels: [
          around('z-plane: steps Δ along K', z, [L(C.sample(K, 0, 1, 80), {c: 'muted', w: 1}), chain(z, {c: 'a'}), A(z[i], z[i + 1], {c: 'd', w: 3.6}), D(m, 'z_{j}', {c: 'd', r: 3}), D(z[0], 'a', {open: true}), D(z[n], 'b', {open: true})]),
          around('w-plane: values f(z)', w, [L(C.sample((t) => g(K(t)), 0, 1, 80), {c: 'muted', w: 1}), w.map((q) => D(q, '', {c: 'a', r: 2})), A(O, g(m), {c: 'd', w: 2.4})]),
          around('The sum, tip to tail', R, [chain(R), A(R[i], R[i + 1], {c: 'd', w: 3.6}), A(O, R[n], {c: 'c', w: 2.6}), D(O, 'start', {open: true, at: [0, 1]}), D(R[n], '', {c: 'c'})]),
        ],
        stats: [['step turned by', fdeg(arg(g(m)))], ['step stretched by', f(abs(g(m)))], ['sum', fz(R[n], 3)], ['integral', fz(fine, 3)]],
        note: 'The purple step Δ is multiplied by f(zⱼ), the purple arrow in the middle picture, to give the purple step of the sum. The green arrow is the integral.',
      };
    },
  },

  inverseArc: {
    title: 'Why ∫ dz/z gives iΨ round an arc',
    subtitle: 'The rotation in 1/z cancels the turning of the path',
    fig: '8.11 and 8.12',
    formula: '$\\dfrac{dz}z=\\dfrac{dr}r+i\\,d\\theta$',
    params: [
      S('q', 'angle Ψ', 10, 360, 1, 150, '', {unit: '°'}),
      S('r', 'starting radius', 0.4, 2, 0.01, 1.2, 'For a circular arc it makes no difference.'),
      S('g', 'spiral outwards', -0.8, 0.8, 0.01, 0, '0 is a circular arc.'),
      S('n', 'number of steps', 4, 48, 1, 18),
    ],
    compute({q, r, g, n}) {
      const K = (t) => pol(r * Math.exp(g * t), rad(q) * t);
      const z = C.sample(K, 0, 1, n);
      const R = sums((w) => sdiv([1, 0], w), z);
      const h = Math.max(r, r * Math.exp(g)) * 1.15;
      const H = Math.max(1, rad(q)) * 1.1;
      return {
        panels: [
          PO('Path K', Math.max(1, h), [chain(z, {c: 'a'}), A(O, z[0], {c: 'muted', w: 1.4}), A(O, z[n], {c: 'muted', w: 1.4}), ANG(O, 0, rad(q), 0.3 * r, 'Ψ')]),
          P('Sum of Δ/z', [-H / 2, H / 2], [-0.08 * H, 0.98 * H], [chain(R), A(O, R[n], {c: 'c', w: 2.2, side: 1}), D(R[n], fz(R[n]), {c: 'c', at: [1, -0.3]})]),
        ],
        stats: [['angle swept Ψ', `${f(rad(q))} rad`], ['ln(r_end / r_start)', f(g)], ['∫ dz/z', `${f(g)} + ${f(rad(q))}i`]],
        note: 'Each step of the path turns by φ. The factor 1/z turns by −φ. So on an arc all the steps of the sum point straight up. Only radial movement adds anything horizontal.',
      };
    },
  },

  inverseLoop: {
    title: 'Round a loop, 1/z counts turns',
    subtitle: 'Move the origin of 1/(z − p) in and out of the regions',
    fig: '8.13 and 8.14',
    formula: '$\\displaystyle\\oint_L\\frac{dz}{z-p}=2\\pi i\\,\\nu(L,p)$',
    params: [{key: 'k', label: 'loop', default: 3, options: loopOptions}, S('x', 'p: x', -2.6, 2.6, 0.01, -1.2), S('y', 'p: y', -2.4, 2.4, 0.01, 0.1), S('t', 'progress', 0, 1, 0.005, 1, '', {ms: 7000})],
    compute({k, x, y, t}) {
      const path = loopPath(k);
      const p = [x, y];
      const near = gap(path, p);
      const a = C.unwrap(path, p);
      // Exact partial integrals: ln of the radius ratio, plus i times the angle turned.
      const R = path.map((z, j) => [Math.log(abs(sub(z, p)) / abs(sub(path[0], p))), a[j] - a[0]]);
      const i = Math.round(t * (path.length - 1));
      const v = wind(path, p);
      const [X, Y] = fit([...R, O], 4, 1.2);
      return {
        panels: [
          PO('Loop L', 2.8, [F(path, 'a', {fo: 0.07, w: 0}), loopLine(path, 'muted', 1.4), L(path.slice(0, i + 1), {c: 'a', w: 2.6}), burst(p, 0.16, 'b'), T(add(p, [0.25, -0.25]), 'p', {c: 'b'}), D(path[i], 'z', {c: 'a'})], {axes: false}),
          P('Running total of the integral', X, Y, [L([[0, -40], [0, 40]], {c: 'muted', w: 1}), [-2, -1, 0, 1, 2, 3].map((m) => D([0, TAU * m], m ? `${f(2 * m)}πi` : '0', {c: 'muted', r: 2.5, at: [1, 0]})), L(R.slice(0, i + 1), {c: 'b', w: 2.2}), D(R[i], '', {c: 'c', r: 5})]),
        ],
        stats: [['ν(L, p)', near < 0.04 ? 'p is on L' : f(v)], ['∮ dz/(z − p)', near < 0.04 ? 'infinite' : v ? `${f(2 * v)}πi` : '0'], ['so far', fz(R[i])]],
        note: 'The horizontal part, ln r, always comes back to 0. The vertical part is the angle turned.',
      };
    },
  },

  conjugateArea: {
    title: 'Conjugation measures area',
    subtitle: 'Each step sweeps a thin triangle from the origin',
    fig: '8.15 and 8.16',
    formula: '$\\displaystyle\\oint_L\\bar z\\,dz=2i\\,\\mathcal A$',
    params: [{key: 'k', label: 'loop', default: 0, options: loopOptions}, S('x', 'origin: x', -2.6, 2.6, 0.01, -2.4, 'Moving it does not change the answer.'), S('y', 'origin: y', -2.4, 2.4, 0.01, -1.6), S('t', 'progress', 0, 1, 0.005, 0.55, '', {ms: 7000})],
    compute({k, x, y, t}) {
      const path = loopPath(k);
      const o = [x, y];
      const i = Math.max(1, Math.round(t * (path.length - 1)));
      const tri = (j) => {
        const [a, b] = [sub(path[j - 1], o), sub(path[j], o)];
        return (a[0] * b[1] - a[1] * b[0]) / 2;
      };
      const part = C.range(i).reduce((s, j) => s + tri(j + 1), 0);
      const all = C.range(path.length - 1).reduce((s, j) => s + tri(j + 1), 0);
      return {
        panels: [PO('Triangles swept from the origin', 2.8, [
          C.range(i).map((j) => F([o, path[j], path[j + 1]], tri(j + 1) > 0 ? 'c' : 'b', {fo: 0.22, w: 0})),
          loopLine(path, 'ink', 2),
          A(o, path[i], {w: 1.8}),
          D(o, '0', {at: [-1, 1]}),
          D(path[i], 'z'),
        ], {axes: false})],
        stats: [['area so far', f(part, 3)], ['total signed area 𝒜', f(all, 3)], ['∮ z̄ dz', `${f(2 * all, 3)}i`]],
        note: 'Green triangles count positively and orange ones negatively. Outside the loop the two cancel. A region with winding number 2 is counted twice.',
      };
    },
  },

  powerIntegral: {
    title: 'Powers of z along an arc',
    subtitle: 'The steps of the sum turn at a steady rate, so they form another arc',
    fig: '8.17 and 8.18',
    formula: '$\\displaystyle\\int_A^B z^m\\,dz=\\frac{B^{m+1}-A^{m+1}}{m+1}\\quad(m\\neq-1)$',
    params: [
      S('m', 'power m', -4, 4, 0.05, 1, 'Pass slowly through −1.'),
      S('q', 'angle Ψ', 10, 360, 1, 130, '360° closes the loop.', {unit: '°'}),
      S('n', 'number of steps', 6, 60, 1, 24),
    ],
    compute({m, q, n}) {
      const pw = (z, t) => pol(1, m * t);
      const z = C.sample((s) => pol(1, rad(q) * s), 0, 1, n);
      const R = [O];
      for (let j = 0; j < n; j++) R.push(add(R[j], mul(pw(null, (rad(q) * (j + 0.5)) / n), sub(z[j + 1], z[j]))));
      const k = m + 1;
      const exact = Math.abs(k) < 1e-6 ? [0, rad(q)] : scale(sub(pol(1, k * rad(q)), [1, 0]), 1 / k);
      const whole = Math.abs(m - Math.round(m)) < 1e-6;
      return {
        panels: [
          PO('Path, radius 1', 1.3, [chain(z, {c: 'a'}), A(O, z[0], {c: 'muted', w: 1.4}), A(O, z[n], {c: 'muted', w: 1.4}), ANG(O, 0, rad(q), 0.3, 'Ψ')]),
          around('Sum of zᵐΔ', R, [Math.abs(k) > 0.05 ? CIR([-1 / k, 0], 1 / Math.abs(k), {dash: 1}) : [], chain(R), A(O, R[n], {c: 'c', w: 2.4}), D(O, 'start', {open: true, at: [0, 1]})], 0.8),
        ],
        stats: [['each step turns by', `(m + 1)φ = ${f((k * q) / n, 1)}°`], ['sum', fz(R[n])], ['exact', fz(exact)], ['closed loop?', q < 360 ? 'not yet' : !whole ? 'm is not a whole number' : Math.abs(k) < 1e-6 ? 'no: the answer is 2πi' : 'yes: the answer is 0']],
        note: 'For every whole number m except −1 the sum goes round a full number of circles and returns to the start. At m = −1 the circle becomes a straight line.',
      };
    },
  },

  deformContour: {
    title: 'Contours may be deformed, but not through a singularity',
    subtitle: 'Shrink J and watch the integral of 1/(z − p) + 2/(z − q)',
    fig: '8.19 and 8.20',
    formula: '$\\displaystyle\\oint_J f\\,dz=\\oint_L f\\,dz\\quad\\text{if }f\\text{ is analytic between }J\\text{ and }L$',
    params: [S('r', 'size of J', 0.3, 2.6, 0.01, 2.3, '', {ms: 6000}), S('e', 'distort J', 0, 1, 0.01, 0.5), S('x', 'centre of J: x', -1.5, 1.5, 0.01, 0)],
    compute({r, e, x}) {
      const [p, q] = [[-1, 0.2], [1, -0.3]];
      const g = (z) => add(sdiv([1, 0], sub(z, p)), sdiv([2, 0], sub(z, q)));
      const J = C.sample((t) => add([x, 0], pol(r * (1 + e * (0.16 * Math.cos(3 * t) + 0.1 * Math.sin(5 * t))), t)), 0, TAU, 480);
      const [vp, vq] = [wind(J, p), wind(J, q)];
      const bad = Math.min(gap(J, p), gap(J, q)) < 0.03;
      const run = [O];
      for (let j = 1; j < J.length; j++) run.push(add(run[j - 1], mul(g(C.mid(J[j - 1], J[j])), sub(J[j], J[j - 1]))));
      const [X, Y] = fit([...run, O, [0, 3 * TAU]], 4, 1.15);
      return {
        panels: [
          PO('z-plane', 3, [F(J, 'a', {fo: 0.08, w: 0}), loopLine(J, 'a'), burst(p, 0.18, 'b'), T(add(p, [0.1, -0.4]), 'p', {c: 'b'}), burst(q, 0.18, 'd'), T(add(q, [0.1, -0.4]), 'q', {c: 'd'})]),
          P('Running total', X, Y, [[1, 2, 3].map((k) => D([0, TAU * k], `${2 * k}πi`, {c: 'muted', r: 2.5, at: [1, 0]})), L(run, {c: 'b', w: 2}), D(O, 'start', {open: true, at: [1, 0.6]}), D(run[run.length - 1], '', {c: 'c', r: 5})]),
        ],
        stats: [['p inside', vp ? 'yes: 2πi' : 'no: 0'], ['q inside', vq ? 'yes: 4πi' : 'no: 0'], ['∮ f dz', bad ? 'J runs into a singularity' : `${f(2 * (vp + 2 * vq))}πi`]],
        note: 'The route of the running total changes all the time. Its end point changes only when J sweeps across a singularity.',
      };
    },
  },

  polesContour: {
    title: 'A contour among several singularities',
    subtitle: 'Each singularity contributes 2πi × its residue × its winding number',
    fig: '8.21 and 8.35',
    formula: '$\\displaystyle\\oint_K f(z)\\,dz=2\\pi i\\sum_j\\nu_j\\,\\operatorname{Res}[f,s_j]$',
    params: [{key: 'k', label: 'contour', default: 4, options: loopOptions}, S('a', 'residue at s₁', -2, 2, 0.5, 1), S('b', 'residue at s₂', -2, 2, 0.5, -1), S('c', 'residue at s₃', -2, 2, 0.5, 2), S('t', 'rotate the singularities', 0, 360, 1, 0, '', DEG)],
    compute({k, a, b, c, t}) {
      const K = loopPath(k);
      const s = [[0.45, 0.1], [1.65, -0.6], [-1.75, 0.6]].map((z) => mul(z, pol(1, rad(t))));
      const res = [a, b, c];
      const v = s.map((q) => wind(K, q));
      const total = v.reduce((m, x, j) => m + x * res[j], 0);
      const near = s.some((q) => gap(K, q) < 0.04);
      return {
        panels: [PO('K and the winding number of each region', 2.8, [
          F(K, 'a', {fo: 0.07, w: 0}),
          regionNumbers(K, 2.8, 9),
          loopLine(K, 'ink', 2),
          s.map((q, j) => [F(arc(q, 0.3, 0, TAU, 30), 'bcd'[j], {fo: 0.25, w: 0}), burst(q, 0.17, 'bcd'[j]), T(add(q, [0.1, -0.42]), `s_{${j + 1}}`, {c: 'bcd'[j]})]),
        ], {axes: false})],
        stats: [...s.map((q, j) => [`s${'₁₂₃'[j]}: ν × residue`, `${f(v[j])} × ${f(res[j])} = ${f(v[j] * res[j])}`]), ['∮ f dz', near ? 'K runs into a singularity' : `${f(2 * total)}πi`]],
        note: 'You never need to parametrise K. Read off three winding numbers and add.',
      };
    },
  },

  fundamentalTheorem: {
    title: 'The fundamental theorem, seen',
    subtitle: 'F maps K to a curve whose own steps are exactly f(z)Δ',
    fig: '8.22, 8.23, 8.24 and 8.25',
    formula: '$F^{\\prime}=f\\;\\Rightarrow\\;\\displaystyle\\int_K f(z)\\,dz=F(B)-F(A)$',
    params: [{key: 'k', label: 'f(z)', default: 2, options: gOptions(4)}, S('b', 'bend the path', -1.5, 1.5, 0.01, 0.7, 'The ends stay put, and so does the answer.'), S('t', 'position on K', 0, 1, 0.005, 0.45), S('n', 'number of steps', 3, 40, 1, 12)],
    compute({k, b, t, n}) {
      const {go: g, F: Fn, Fs} = G[k];
      const [a, e] = [[0.4, 0.3], [0.9, 1.9]];
      const K = (s) => [a[0] + (e[0] - a[0]) * s + b * 0.75 * Math.sin(Math.PI * s) + 0.15 * Math.sin(TAU * s), a[1] + (e[1] - a[1]) * s + 0.2 * b * Math.sin(TAU * s)];
      const z = C.sample(K, 0, 1, n);
      const im = C.sample((s) => Fn(K(s)), 0, 1, 120);
      const R = sums(g, z, Fn(a));
      const [p, w] = [K(t), Fn(K(t))];
      const m = g(p);
      const spokes = C.range(8).map((j) => pol(0.22, (TAU * j) / 8));
      return {
        panels: [
          around('z-plane', C.sample(K, 0, 1, 40), [L(C.sample(K, 0, 1, 120), {c: 'a', w: 2.6}), spokes.map((v) => A(p, add(p, v), {c: 'muted', w: 1})), CIR(p, 0.22, {w: 1}), D(a, 'A'), D(e, 'B')], 1),
          around(`w = F(z) = ${Fs}`, im, [L(im, {c: 'a', w: 2.6}), chain(R, {w: 1.6}), spokes.map((v) => A(w, add(w, mul(m, v)), {c: 'muted', w: 1})), CIR(w, 0.22 * abs(m), {w: 1}), A(Fn(a), Fn(e), {c: 'c', w: 2.4}), D(Fn(a), 'F(A)'), D(Fn(e), 'F(B)')], 1),
        ],
        stats: [['F(B) − F(A)', fz(sub(Fn(e), Fn(a)), 3)], ['sum with these steps', fz(sub(R[n], Fn(a)), 3)], ['amplitwist of F at the point', `× ${f(abs(m))}, turn ${fdeg(arg(m))}`]],
        note: 'The amplitwist of F at z is F′(z) = f(z). So the image of the step Δ is f(z)Δ, the very thing that the integral adds up. The orange steps follow the image curve.',
      };
    },
  },

  logBranches: {
    title: 'One integral, many values',
    subtitle: 'From 1 to 1 + i√3 by routes that wind round 0',
    fig: '8.26',
    formula: '$\\displaystyle\\int_K\\frac{dz}z=\\ln2+i\\left(\\tfrac\\pi3+2\\pi k\\right)$',
    params: [S('k', 'extra turns k', -2, 2, 1, 1), S('t', 'progress', 0, 1, 0.005, 1, '', {ms: 6000}), S('w', 'wobble', 0, 1, 0.01, 0.6, 'The answer ignores it.')],
    compute({k, t, w}) {
      const th = Math.PI / 3 + TAU * k;
      const K = (s) => pol(Math.exp(Math.LN2 * s + w * 0.35 * Math.sin(3 * Math.PI * s)), th * s);
      const path = C.sample(K, 0, t, 300);
      const logs = C.sample((s) => [Math.LN2 * s + w * 0.35 * Math.sin(3 * Math.PI * s), th * s], 0, t, 300);
      const end = logs[300];
      return {
        panels: [
          PO('Path', 2.6, [L(C.sample(K, 0, 1, 400), {c: 'muted', w: 1}), loopLine(path, 'a', 2.6, [0.3, 0.7]), burst(O, 0.14), D([1, 0], '1', {open: true, at: [0, 1]}), D([1, Math.sqrt(3)], '1 + i√3', {open: true, at: [1, 0]})]),
          P('log z along the path', [-13, 13].map((v) => v * 0.65), [-13, 13].map((v) => v * 1.15), [[-2, -1, 0, 1, 2].map((m) => D([Math.LN2, Math.PI / 3 + TAU * m], '', {c: 'muted', r: 3})), L(logs, {c: 'b', w: 2.6}), D(end, fz(end), {c: 'b', at: [1, 0]})]),
        ],
        stats: [['integral', `${f(end[0], 3)} + ${f(end[1], 3)}i`.replace('+ −', '− ')], ['possible values', 'ln 2 + i(π/3 + 2πk)']],
        note: '1/z is single-valued. Its antiderivative log z is not, so the answer depends on how often the path goes round 0.',
      };
    },
  },

  cauchyGrid: {
    title: 'Fill the loop with tiny squares',
    subtitle: 'Edges shared by two squares cancel, so only the rim is left',
    fig: '8.27',
    formula: '$\\displaystyle\\oint_C f\\,dz=\\sum_{\\text{squares}}\\oint_{\\square}f\\,dz$',
    params: [{key: 'k', label: 'f(z)', default: 1, options: [{value: 1, label: 'z² (analytic)'}, {value: 2, label: 'eᶻ (analytic)'}, {value: 4, label: 'z̄ (not analytic)'}]}, S('n', 'squares per unit', 2, 12, 1, 5)],
    compute({k, n}) {
      const g = G[k].go;
      const e = 1 / n;
      const inside = ([x, y]) => abs([x - 1, y - 0.8]) < 0.95 + 0.12 * Math.cos(3 * Math.atan2(y - 0.8, x - 1) + 1);
      const cells = [];
      for (let i = -1; i < 3 * n; i++) for (let j = -2; j < 3 * n; j++) {
        const V = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]].map(([a, b]) => [a * e, b * e]);
        if (V.every(inside)) cells.push(V);
      }
      const one = (V) => integral(g, [...V, V[0]]);
      const each = cells.map(one);
      const total = each.reduce((s, z) => add(s, z), O);
      const big = Math.max(0, ...each.map(abs));
      const rim = C.sample((t) => add([1, 0.8], pol(0.95 + 0.12 * Math.cos(3 * t + 1), t)), 0, TAU, 160);
      const im = cells.map((V) => polygon(V, 2).map(g));
      const [x, y] = fit([...rim.map(g)], 1, 1.1);
      const mark = Math.floor(cells.length / 2);
      return {
        panels: [
          P('Squares inside C', [-0.3, 2.3], [-0.5, 2.1], [loopLine(rim, 'ink', 1.8), cells.map((V, q) => F(V, q === mark ? 'b' : 'a', {w: 0.9, fo: q === mark ? 0.8 : 0.2}))]),
          P('Their images under f', x, y, [L(rim.map(g), {w: 1.8}), im.map((V, q) => F(V, q === mark ? 'b' : 'a', {w: 0.9, fo: q === mark ? 0.8 : 0.2}))]),
        ],
        stats: [['squares', f(cells.length)], ['largest single ∮', big.toExponential(1).replace('-', '−')], ['total round the staircase', fz(total, 4)], ['area of the squares', f(cells.length * e * e, 3)]],
        note: k === 4 ? 'For z̄ each square gives 2i × its area. These do not die out fast enough, and the total is 2i × the whole area.' : 'For an analytic f the image of a tiny square is again a square, and the contribution of each one is far smaller than its area. The total vanishes.',
      };
    },
  },

  squareLoop: {
    title: 'One tiny square',
    subtitle: 'Opposite edges cancel, except for the difference in f between them',
    fig: '8.28, 8.29 and 8.30',
    formula: '$\\displaystyle\\oint_\\square f\\,dz\\approx\\epsilon\\,(p+iq),\\qquad q=ip\\;\\Rightarrow\\;0$',
    params: [S('m', 'conjugate part', 0, 1, 0.01, 0.35, 'Local map: αΔ + βΔ̄. Analytic means 0.', {ms: 5000}), S('t', 'twist', 0, 360, 1, 25, '', DEG)],
    compute({m, t}) {
      const g = (z) => add(mul(pol(0.8, rad(t)), z), scale(conj(z), m));
      const sq = [[-0.5, -0.5], [0.5, -0.5], [0.5, 0.5], [-0.5, 0.5]];
      const [a, b, c, d] = [[0, -0.5], [0.5, 0], [0, 0.5], [-0.5, 0]];
      const [A1, B1, C1, D1] = [a, b, c, d].map(g);
      const p = sub(A1, C1);
      const q = sub(B1, D1);
      const iq = mul(I, q);
      const sum = add(p, iq);
      return {
        panels: [
          PO('Square, side ε', 0.85, [F(sq, 'a', {fo: 0.18}), sq.map((v, k) => A(v, sq[(k + 1) % 4], {c: 'ink', w: 2, label: ['ε', 'iε', '−ε', '−iε'][k]})), [a, b, c, d].map((z, k) => D(z, 'abcd'[k], {r: 3, at: scale([-z[0], z[1]], 1)}))], {axes: false}),
          PO('Image', 1.25, [F(sq.map(g), 'a', {fo: 0.18}), A(C1, A1, {c: 'b', label: 'p', w: 2.6}), A(D1, B1, {c: 'd', label: 'q', w: 2.6}), [A1, B1, C1, D1].map((z, k) => D(z, 'ABCD'[k], {r: 3}))], {axes: false}),
          PO('p + iq', 1.9, [A(O, p, {c: 'b', w: 2.4}), A(p, sum, {c: 'd', w: 2.4}), A(O, sum, {c: 'c', w: 3}), D(O, '', {r: 3})], {axes: false}),
        ],
        stats: [['p', fz(p)], ['iq', fz(iq)], ['p + iq', fz(sum)]],
        note: 'With no conjugate part the image is a square, q is p turned by 90°, and iq = −p. The conjugate part leaves 2iβ, whatever the twist.',
      };
    },
  },

  generalCauchy: {
    title: 'If K does not wind round the singularity, it can be shrunk away',
    subtitle: 'A self-crossing contour with ν = 0 shrinks to a point without touching s',
    fig: '8.31, 8.32, 8.33 and 8.34',
    formula: '$\\nu(K,s)=0\\;\\Rightarrow\\;\\displaystyle\\oint_K f(z)\\,dz=0$',
    params: [S('s', 'shrink K', 0, 1, 0.01, 0, '', {ms: 7000})],
    compute({s}) {
      // A loop drawn in the log-plane closes up without net angle, so it has ν = 0 about 0 and can shrink there.
      const base = spline([[0.75, -0.9], [0.95, 0.6], [0.8, 2.6], [0.95, 4.4], [0.35, 5.3], [-0.25, 4], [-0.35, 2.2], [0.15, 1], [0.45, -0.2], [-0.2, -1.1], [-0.5, -2.2], [0.2, -2.7], [0.7, -2]], {n: 24});
      const c = [0.75, 0.3];
      const K = base.map((z) => C.exp(C.lerp(z, c, s)));
      return {
        panels: [PO('z-plane', 2.9, [
          F(K, 'a', {fo: 0.08, w: 0}),
          s < 0.75 ? regionNumbers(K, 2.9, 10) : [],
          loopLine(K, 'a', 2.6, [0.1, 0.3, 0.5, 0.7, 0.9]),
          F(arc(O, 0.3, 0, TAU, 30), 'b', {fo: 0.2, w: 0}),
          burst(O, 0.17, 'b'),
          T([0.1, -0.42], 's', {c: 'b'}),
        ], {axes: false})],
        stats: [['ν(K, s)', f(wind(K, O))], ['length of K', f(K.reduce((m, z, j) => (j ? m + abs(sub(z, K[j - 1])) : 0), 0), 2)], ['∮ f dz', '0 at every stage']],
        note: 'The integral does not change during the deformation, and at the end the contour has no length. So it was 0 from the start.',
      };
    },
  },
};

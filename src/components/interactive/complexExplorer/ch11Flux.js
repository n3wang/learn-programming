import * as C from './cx';
import {L, A, D, T, F, CIR, P, PO, arc, S, DEG} from './draw';
import {sdiv, unit, neg, dot, field, contour} from './geom';
import {wind, gap, loopLine, integral} from './loops';
import {flowLines} from './ch10Fields';

const {add, sub, mul, scale, conj, abs, arg, pol, rad, f, fz, TAU, O, I} = C;

const inv = (z) => sdiv([1, 0], z);
const ring = (n, r, c = O, t0 = 0) => C.range(n).map((k) => add(c, pol(r, t0 + (TAU * k) / n)));

/** Vector fields X with divergence and curl. */
const X = [
  {label: 'uniform', V: () => [1, 0.35], div: () => 0, curl: () => 0},
  {label: 'z (spreading)', V: (z) => z, div: () => 2, curl: () => 0},
  {label: 'iz (rotating)', V: (z) => mul(I, z), div: () => 0, curl: () => 2},
  {label: 'source at 0', V: (z) => inv(conj(z)), div: () => 0, curl: () => 0, pole: 1, flux: TAU, work: 0},
  {label: 'vortex at 0', V: (z) => mul(I, inv(conj(z))), div: () => 0, curl: () => 0, pole: 1, flux: 0, work: TAU},
  {label: 'shear', V: ([, y]) => [y, 0], div: () => 0, curl: () => -1},
];
const xOptions = X.map(({label}, value) => ({label, value}));

/** Flux (outwards, through an anticlockwise loop) and circulation. */
const fluxWork = (V, K) => {
  let [w, q] = [0, 0];
  for (let k = 1; k < K.length; k++) {
    const d = sub(K[k], K[k - 1]);
    const v = V(C.mid(K[k - 1], K[k]));
    w += dot(v, d);
    q += v[0] * d[1] - v[1] * d[0];
  }
  return {work: w, flux: q};
};
const LP = [S('x', 'loop centre: x', -1.8, 1.8, 0.01, 0.5), S('y', 'loop centre: y', -1.5, 1.5, 0.01, 0.2), S('r', 'loop size', 0.2, 1.6, 0.01, 1)];
const egg = (x, y, r, n = 360) => C.sample((t) => add([x, y], pol(r * (1 + 0.15 * Math.cos(2 * t) + 0.08 * Math.sin(3 * t)), t)), 0, TAU, n);

/** Complex potentials Ω with derivative H. */
export const POT = [
  {label: 'z² (corner)', W: (z) => mul(z, z), H: (z) => scale(z, 2), gap: 0.5},
  {label: 'log z (source)', W: C.log, H: inv, gap: Math.PI / 8, jump: 3},
  {label: '−i log z (vortex)', W: (z) => mul([0, -1], C.log(z)), H: (z) => mul([0, -1], inv(z)), gap: Math.PI / 8, jump: 3},
  {label: '1/z (dipole)', W: inv, H: (z) => neg(inv(mul(z, z))), gap: 0.35, jump: 4},
  {label: 'eᶻ', W: C.exp, H: C.exp, gap: 0.6},
];
const potOptions = POT.map(({label}, value) => ({label, value}));
const levels = (g, n = 14) => C.range(2 * n + 1).map((k) => (k - n + 0.5) * g);

export const CH11_FLUX = {
  flowComponents: {
    title: 'Two components of a flow across a curve',
    subtitle: 'Along the curve for work, across it for flux',
    fig: '11.1',
    formula: '$\\mathbf X=(\\mathbf X\\cdot\\mathbf T)\\,\\mathbf T+(\\mathbf X\\cdot\\mathbf N)\\,\\mathbf N$',
    params: [S('s', 'position on K', 0, 1, 0.005, 0.45), S('a', 'direction of X', 0, 360, 1, 10, '', DEG), S('m', '|X|', 0.2, 2.4, 0.01, 2)],
    compute({s, a, m}) {
      const K = (t) => [-1.4 + 2.2 * t + 0.4 * Math.sin(3 * t), -1.7 + 3.2 * t + 0.35 * Math.sin(5 * t)];
      const z = K(s);
      const t = unit(sub(K(s + 1e-3), K(s - 1e-3)));
      const n = mul(t, [0, -1]);
      const x = pol(m, rad(a));
      const [xt, xn] = [dot(x, t), dot(x, n)];
      return {
        panels: [PO('A point of K', 2.9, [L(C.sample(K, -0.1, 1.1, 90), {c: 'muted', w: 2}), L([add(z, scale(t, xt)), add(z, x), add(z, scale(n, xn))], {c: 'muted', dash: 1, w: 1}), A(z, add(z, scale(t, xt)), {c: 'a', w: 2.6}), A(z, add(z, scale(n, xn)), {c: 'b', w: 2.6}), A(z, add(z, x), {w: 3}), T(add(z, x), 'X', {push: arg(x)}), T(add(z, scale(t, xt)), '(X·T)T', {c: 'a', push: arg(scale(t, xt || 1))}), T(add(z, scale(n, xn)), '(X·N)N', {c: 'b', push: arg(scale(n, xn || 1))}), D(z, ''), T(K(1.05), 'K', {c: 'muted', push: 0})], {axes: false})],
        stats: [['X·T (work per unit length)', f(xt)], ['X·N (flux per unit length)', f(xn)]],
        note: 'T points along K. N points to the right of T, so for an anticlockwise loop it points outwards.',
      };
    },
  },

  fluxWorkLoop: {
    title: 'Flux and work round a loop',
    subtitle: 'Orange bars: flow through the loop. Blue graph: flow along it',
    fig: '11.2 and 11.3',
    formula: '$\\mathcal F=\\displaystyle\\oint_K\\mathbf X\\cdot\\mathbf N\\,ds,\\qquad\\mathcal W=\\oint_K\\mathbf X\\cdot\\mathbf T\\,ds$',
    params: [{key: 'k', label: 'field X', default: 3, options: xOptions}, ...LP],
    compute({k, x, y, r}) {
      const {V, pole} = X[k];
      const K = egg(x, y, r, 48);
      const fine = egg(x, y, r, 1200);
      const {flux, work} = fluxWork(V, fine);
      const near = pole && gap(fine, O) < 0.03;
      const bars = K.slice(1).map((b, j) => {
        const a = K[j];
        const n = unit(mul(sub(b, a), [0, -1]));
        const v = V(C.mid(a, b));
        const h = Math.max(-1, Math.min(1, 0.4 * dot(v, n)));
        return {q: [a, b, add(b, scale(n, h)), add(a, scale(n, h))], h, t: dot(v, unit(sub(b, a)))};
      });
      return {
        panels: [
          PO('Field and loop', 2.6, [field(V, [-2.6, 2.6], [-2.6, 2.6], 12, {o: 0.75}), F(egg(x, y, r, 120), 'a', {fo: 0.07, w: 0}), bars.map(({q, h}) => F(q, h > 0 ? 'b' : 'd', {fo: 0.45, w: 0.8})), loopLine(egg(x, y, r, 120), 'ink', 2), pole ? D(O, '', {c: 'd'}) : []], {axes: false}),
          P('Along the loop (blue) and across it (orange)', [0, 1], [-2.5, 2.5], [L(bars.map(({t}, j) => [(j + 0.5) / 48, t]), {c: 'a', w: 2.4}), L(bars.map(({h}, j) => [(j + 0.5) / 48, h / 0.4]), {c: 'b', w: 2.4})], {ratio: 1}),
        ],
        stats: [['flux 𝓕', near ? '—' : f(flux, 3)], ['circulation 𝓦', near ? '—' : f(work, 3)]],
        note: 'Orange bars stick outwards where fluid leaves, and purple ones stick inwards where it enters. Their total area is the flux.',
      };
    },
  },

  divergenceCurl: {
    title: 'Divergence and curl at a point',
    subtitle: 'Flux out of a tiny square, and circulation round it',
    fig: '11.4',
    formula: '$\\nabla\\!\\cdot\\mathbf X=\\partial_xP+\\partial_yQ,\\qquad\\nabla\\!\\times\\mathbf X=\\partial_xQ-\\partial_yP$',
    params: [S('a', '∂P/∂x', -1, 1, 0.01, 0.7), S('b', '∂P/∂y', -1, 1, 0.01, -0.3), S('c', '∂Q/∂x', -1, 1, 0.01, 0.4), S('d', '∂Q/∂y', -1, 1, 0.01, 0.2), S('u', 'steady flow to the right', 0, 1, 0.01, 0.4, 'It passes straight through and changes nothing.')],
    compute({a, b, c, d, u}) {
      const V = ([x, y]) => [u + a * x + b * y, c * x + d * y];
      const sq = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
      const mids = [['a', [1, 0], [1, 0], [0, 1]], ['b', [0, 1], [0, 1], [-1, 0]], ['c', [-1, 0], [-1, 0], [0, -1]], ['d', [0, -1], [0, -1], [1, 0]]];
      return {
        panels: [PO('Square magnified', 2.5, [
          field(V, [-2.5, 2.5], [-2.5, 2.5], 11, {o: 0.4}),
          F(sq, 'a', {fo: 0.12}),
          mids.map(([name, m, n, t]) => { const v = V(m); return [A(m, add(m, scale(n, dot(v, n))), {c: 'b', w: 2.4}), A(m, add(m, scale(t, dot(v, t))), {c: 'a', w: 2.4}), A(m, add(m, v), {w: 1.4, dash: 1}), D(m, name, {r: 3, at: [-n[0] - t[0], n[1] + t[1]]})]; }),
        ], {axes: false})],
        stats: [['divergence', f(a + d)], ['curl', f(c - b)], ['flux ÷ area', f(fluxWork(V, [...sq, sq[0]]).flux / 4)], ['circulation ÷ area', f(fluxWork(V, [...sq, sq[0]]).work / 4)]],
        note: 'Orange: outward parts at the midpoints. Blue: parts along the edges. Only differences between opposite sides matter.',
      };
    },
  },

  geometricDivergence: {
    title: 'Divergence and curl from the shape of the flow',
    subtitle: 'Spreading streamlines and rising speed both create divergence',
    fig: '11.5',
    formula: '$\\nabla\\!\\cdot\\mathbf X=\\partial_s|\\mathbf X|+\\kappa_p|\\mathbf X|,\\qquad\\nabla\\!\\times\\mathbf X=-\\partial_p|\\mathbf X|+\\kappa_s|\\mathbf X|$',
    params: [
      {key: 'k', label: 'direction of flow', default: 0, options: [{value: 0, label: 'out along rays'}, {value: 1, label: 'round circles'}]},
      S('n', 'speed = rⁿ: n', -2, 2, 0.05, -1, 'Find the power that removes the divergence (or curl).'),
      S('r', 'distance r of the patch', 0.6, 2.2, 0.01, 1.2),
    ],
    compute({k, n, r}) {
      const V = (z) => { const u = unit(z); return scale(k ? mul(I, u) : u, abs(z) ** n); };
      const t = 0.6;
      const w = 0.28;
      const d = 0.45;
      const patchPts = [...arc(O, r, t, t + w, 10), ...arc(O, r + d, t + w, t, 10)];
      const sp = r ** n;
      const [ds, curv] = [n * r ** (n - 1), 1 / r];
      const flow = (R) => { const z = pol(R, t + w / 2); return A(z, add(z, scale(V(z), 0.35)), {c: 'b', w: 2.6}); };
      return {
        panels: [PO('Streamlines and speeds', 3, [
          k ? [0.5, 1, 1.5, 2, 2.5].map((q) => CIR(O, q, {c: 'a', w: 1})) : ring(20, 0.1).map((z) => L([z, scale(z, 50)], {c: 'a', w: 1})),
          field(V, [-3, 3], [-3, 3], 11, {o: 0.6}),
          F(patchPts, 'd', {fo: 0.45}),
          flow(r), flow(r + d),
        ], {axes: false})],
        stats: k
          ? [['divergence', '0'], ['−∂ₚ|X|', f(ds)], ['κₛ|X|', f(curv * sp)], ['curl', f(ds + curv * sp, 3)]]
          : [['∂ₛ|X|', f(ds)], ['κₚ|X|', f(curv * sp)], ['divergence', f(ds + curv * sp, 3)], ['curl', '0']],
        note: 'At n = −1 the fall in speed exactly balances the spreading (or the bending). That is why 1/r is the natural law for a source or a vortex in the plane.',
      };
    },
  },

  gaussStokes: {
    title: 'Add up the little squares',
    subtitle: 'Flux out of the whole region = sum of the fluxes out of its parts',
    fig: '11.6',
    formula: '$\\displaystyle\\oint_C\\mathbf X\\cdot\\mathbf N\\,ds=\\iint_R\\nabla\\!\\cdot\\mathbf X\\,dA,\\quad\\oint_C\\mathbf X\\cdot\\mathbf T\\,ds=\\iint_R\\nabla\\!\\times\\mathbf X\\,dA$',
    params: [{key: 'k', label: 'field X', default: 0, options: [{value: 0, label: 'sources spread about'}, {value: 1, label: 'rotation'}, {value: 2, label: 'z² conjugated (neither)'}]}, S('n', 'squares per unit', 1, 7, 1, 3), ...LP.slice(0, 2)],
    compute({k, n, x, y}) {
      const V = [([a, b]) => [a + 0.4 * a * b, 0.5 * b * b * 0.6 + 0.3], ([a, b]) => [-b, a + 0.4 * a * a], (z) => conj(mul(z, z))][k];
      const div = [([, b]) => 1 + b, () => 0, () => 0][k];
      const curl = [([a]) => -0.4 * a, ([a]) => 2 + 0.8 * a, () => 0][k];
      const fine = egg(x, y, 1.35, 900);
      const {flux, work} = fluxWork(V, fine);
      const e = 1 / n;
      const g = 24;
      const cells = [];
      const edge = egg(x, y, 1.35, 90);
      let [D2, C2] = [0, 0];
      for (let i = -3 * n; i < 4 * n; i++) for (let j = -3 * n; j < 4 * n; j++) {
        const q = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]].map(([a, b]) => [a * e, b * e]);
        if (q.every((z) => Math.hypot(z[0] - x, z[1] - y) < 1.7 && wind(edge, z) === 1)) cells.push(q);
      }
      // Region integrals in polar strips about the centre.
      for (let i = 0; i < 180; i++) {
        const t = ((i + 0.5) * TAU) / 180;
        const R = 1.35 * (1 + 0.15 * Math.cos(2 * t) + 0.08 * Math.sin(3 * t));
        for (let j = 0; j < g; j++) {
          const s = ((j + 0.5) / g) * R;
          const z = add([x, y], pol(s, t));
          const dA = s * (R / g) * (TAU / 180);
          D2 += div(z) * dA;
          C2 += curl(z) * dA;
        }
      }
      return {
        panels: [PO('Region R', 3, [field(V, [-3, 3], [-3, 3], 12, {o: 0.55}), cells.map((q) => F(q, 'a', {w: 0.8, fo: 0.14})), C.range(24).map((j) => fine[j * 37]).map((z) => A(z, add(z, scale(V(z), 0.35)), {c: 'b', w: 1.8})), loopLine(fine.filter((_, j) => j % 5 === 0), 'ink', 2.2)], {axes: false})],
        stats: [['flux through C', f(flux, 3)], ['∬ divergence', f(D2, 3)], ['circulation round C', f(work, 3)], ['∬ curl', f(C2, 3)]],
        note: 'What leaves one square enters the next, so the shared edges cancel. These are the theorems of Gauss and Stokes in the plane.',
      };
    },
  },

  polyaField: {
    title: 'Pólya’s picture of a complex integral',
    subtitle: 'Draw the conjugate of H as a flow: the integral is work + i × flux',
    fig: '11.7 and 11.10',
    formula: '$\\displaystyle\\int_KH(z)\\,dz=\\mathcal W[\\overline H,K]+i\\,\\mathcal F[\\overline H,K]$',
    params: [{key: 'k', label: 'H(z)', default: 2, options: ['z', 'z²', '1/z', 'eᶻ', 'z̄'].map((label, value) => ({label, value}))}, ...LP, S('t', 'position on K', 0, 360, 1, 40, '', DEG)],
    compute({k, x, y, r, t}) {
      const H = [(z) => z, (z) => mul(z, z), inv, C.exp, conj][k];
      const V = (z) => conj(H(z));
      const K = egg(x, y, r, 900);
      const i = Math.round((t / 360) * 900) % 900;
      const z = K[i];
      const T0 = unit(sub(K[i + 1], K[i]));
      const [h, v] = [H(z), V(z)];
      const s = Math.min(1, 1.1 / abs(v));
      const J = integral(H, K);
      const near = k === 2 && gap(K, O) < 0.03;
      return {
        panels: [
          PO('The flow H̄', 2.7, [field(V, [-2.7, 2.7], [-2.7, 2.7], 12, {o: 0.7}), F(K.filter((_, j) => j % 6 === 0), 'a', {fo: 0.07, w: 0}), loopLine(K.filter((_, j) => j % 6 === 0), 'ink', 2), C.range(18).map((j) => K[j * 50]).map((q) => A(q, add(q, scale(unit(V(q)), 0.4)), {c: 'b', w: 1.4})), k === 2 ? D(O, '', {c: 'd'}) : [], D(z, '', {c: 'b', r: 5})], {axes: false}),
          PO('At the marked point', 1.5, [A(O, scale(h, s), {c: 'muted', w: 2, dash: 1}), T(scale(h, s), 'H', {c: 'muted', push: arg(h)}), L([scale(T0, dot(v, T0) * s), scale(v, s), scale(mul(T0, [0, -1]), dot(v, mul(T0, [0, -1])) * s)], {c: 'muted', w: 1, dash: 1}), A(O, scale(T0, dot(v, T0) * s), {c: 'a', w: 2}), A(O, scale(mul(T0, [0, -1]), dot(v, mul(T0, [0, -1])) * s), {c: 'c', w: 2}), A(O, scale(v, s), {c: 'b', w: 3}), T(scale(v, s), 'H̄', {c: 'b', push: arg(v)}), L([scale(T0, -1.6), scale(T0, 1.6)], {c: 'ink', w: 1}), T(scale(T0, 1.2), 'dz', {push: arg(T0) + 1.3})], {axes: false}),
        ],
        stats: [['work 𝓦', near ? '—' : f(J[0], 3)], ['flux 𝓕', near ? '—' : f(J[1], 3)], ['∮ H dz', near ? 'K runs into the pole' : fz(J, 3)]],
        note: 'For analytic H the flow H̄ has no sources and no eddies, so both totals vanish unless K surrounds a singularity.',
      };
    },
  },

  areaAsFlux: {
    title: 'Area as flux',
    subtitle: 'The field z is a uniform flow plus the same field centred on the loop',
    fig: '11.8 and 11.9',
    formula: '$z=z_0+(z-z_0),\\qquad\\mathcal F=2\\mathcal A$',
    params: [S('x', 'loop: x', -2, 2, 0.01, 1.2), S('y', 'loop: y', -2, 2, 0.01, 0.8), S('r', 'loop size', 0.3, 1.2, 0.01, 0.9), S('s', 'remove the uniform part', 0, 1, 0.01, 0, '', {ms: 4000})],
    compute({x, y, r, s}) {
      const z0 = [x, y];
      const V = (z) => sub(z, scale(z0, s));
      const K = egg(x, y, r, 600);
      const {flux, work} = fluxWork(V, K);
      const area = fluxWork((z) => scale(sub(z, z0), 0.5), K).flux;
      return {
        panels: [PO(s < 0.02 ? 'The field z' : s > 0.98 ? 'The field z − z₀' : 'Removing the uniform part', 3, [field(V, [-3, 3], [-3, 3], 13, {o: 0.7}), F(K, 'a', {fo: 0.18, w: 2}), C.range(24).map((j) => K[j * 25]).map((z) => A(z, add(z, scale(V(z), 0.4)), {c: 'b', w: 1.8})), D(z0, 'z_{0}', {c: 'd'}), D(scale(z0, s), '', {c: 'b', r: 5})], {axes: false})],
        stats: [['area 𝒜', f(area, 3)], ['flux', f(flux, 3)], ['circulation', f(work, 3)]],
        note: 'A uniform flow carries in as much as it carries out. So the flux does not depend on where the loop is, only on its area.',
      };
    },
  },

  localFlow: {
    title: 'Every flow, seen close up',
    subtitle: 'A uniform stream + a spreading + a rotation + a crosspoint',
    fig: '11.11',
    formula: '$\\overline H\\approx\\overline H(a)+\\tfrac12(\\nabla\\!\\cdot\\overline H)\\,\\zeta+\\tfrac12(\\nabla\\!\\times\\overline H)\\,i\\zeta+C\\bar\\zeta$',
    params: [S('u', 'uniform stream', 0, 1.5, 0.01, 0.6), S('d', 'divergence', -2, 2, 0.01, 0.6), S('c', 'curl', -2, 2, 0.01, 1), S('m', 'crosspoint strength |C|', 0, 1.5, 0.01, 0.5), S('t', 'crosspoint direction', 0, 360, 1, 60, '', DEG)],
    compute({u, d, c, m, t}) {
      const parts = [() => [u, 0], (z) => scale(z, d / 2), (z) => scale(mul(I, z), c / 2), (z) => mul(pol(m, rad(t)), conj(z))];
      const V = (z) => add(...parts.map((p) => p(z)));
      const names = ['uniform', 'spreading', 'rotation', 'crosspoint'];
      return {
        panels: [
          PO('Sum', 2.2, [flowLines(V, [...ring(8, 0.7, O, 0.2), ...ring(8, 1.6, O, 0.5)], 4, {w: 1}, {box: 3}), field(V, [-2.2, 2.2], [-2.2, 2.2], 11)], {axes: false}),
          P('The four parts', [-4.6, 4.6], [-4.6, 4.6], parts.map((p, k) => { const o = [(k % 2 ? 1 : -1) * 2.3, k < 2 ? 2.2 : -2.5]; return [field((z) => p(sub(z, o)), [o[0] - 2, o[0] + 2], [o[1] - 2, o[1] + 2], 7, {c: 'abcd'[k], half: 1}), T([o[0], o[1] + 2.15], names[k], {c: 'abcd'[k], size: 13})]; }), {axes: false}),
        ],
        stats: [['divergence', f(d)], ['curl', f(c)], ['H̄ is the conjugate of an analytic H', Math.abs(d) < 0.005 && Math.abs(c) < 0.005 ? 'yes' : 'no']],
        note: 'Set divergence and curl to 0. What is left is uniform stream + crosspoint, and that is all an analytic H allows at an ordinary point.',
      };
    },
  },

  spiralPole: {
    title: 'The residue as a source and a vortex',
    subtitle: 'H = (A + iB)/z',
    fig: '11.12',
    formula: '$\\displaystyle\\oint\\frac{A+iB}z\\,dz=2\\pi i(A+iB)=-2\\pi B+i\\,2\\pi A$',
    params: [S('a', 'A', -1, 1, 0.01, 0.6, 'Strength of the source.'), S('b', 'B', -1, 1, 0.01, -0.6, 'Strength of the vortex.')],
    compute({a, b}) {
      const V = (z) => conj(mul([a, b], inv(z)));
      const sp = Math.hypot(a, b);
      return {
        panels: [PO('The flow H̄', 2.4, [sp < 0.02 ? [] : flowLines(V, Math.abs(a) < 0.08 ? [0.3, 0.7, 1.1, 1.5, 1.9].map((r) => [r, 0]) : ring(12, 0.9), Math.abs(a) < 0.08 ? 7 : 9, {w: 1.5}, {box: 3.4, stop: (z) => abs(z) < 0.08}), loopLine(arc(O, 1.4, 0, TAU, 90), 'ink', 1.6), C.range(12).map((j) => pol(1.4, (TAU * j) / 12)).map((z) => A(z, add(z, scale(V(z), 0.9)), {c: 'b', w: 2})), D(O, '', {c: 'd', r: 5})], {axes: false})],
        stats: [['flux', `${f(TAU * a)} = 2πA`], ['circulation', `${f(-TAU * b)} = −2πB`], ['∮ H dz', fz([-TAU * b, TAU * a])]],
        note: 'A real residue is a pure source. An imaginary residue is a pure vortex. In general the streamlines are spirals.',
      };
    },
  },

  multipoles: {
    title: 'Powers of z as flows',
    subtitle: 'Count what crosses the circle: only n = −1 has a net flux',
    fig: '11.13, 11.14 and 11.15',
    formula: '$\\overline H=\\bar z^{\\,n},\\qquad\\displaystyle\\oint z^n\\,dz=0\\;(n\\neq-1)$',
    params: [S('n', 'n', -4, 3, 1, -2, '−1: source, −2: dipole, −3: quadrupole, −4: octupole.')],
    compute({n}) {
      const p = (z) => (n >= 0 ? C.ipow(z, n) : inv(C.ipow(z, -n)));
      const V = (z) => conj(p(z));
      const Om = n === -1 ? C.log : (z) => scale(n >= 0 ? C.ipow(z, n + 1) : inv(C.ipow(z, -n - 1)), 1 / (n + 1));
      const lv = n === -1 ? C.range(17).map((k) => ((k - 8) * Math.PI) / 8 + 0.01) : levels([0, 0, 0.4, 0.45, 0.6, 0.6, 0, 0.35][n + 4] || 0.4, 12);
      const g = 1.1;
      const K = arc(O, g, 0, TAU, 32);
      const name = {'-4': 'octupole', '-3': 'quadrupole', '-2': 'dipole', '-1': 'source', 0: 'uniform flow', 1: 'crosspoint', 2: 'double crosspoint', 3: 'triple crosspoint'}[n];
      return {
        panels: [
          PO(`Streamlines: ${name}`, 2.2, [contour((z) => Om(z)[1], [-2.2, 2.2], [-2.2, 2.2], lv, 88, {c: 'a', w: 1.3, jump: n < 0 ? 1.2 : undefined}), field(V, [-2.2, 2.2], [-2.2, 2.2], 10, {o: 0.6}), n < 0 ? D(O, '', {c: 'd', r: 5}) : []], {axes: false}),
          PO('Flow across a circle', 2.2, [F(K, 'a', {fo: 0.1, w: 1.4}), K.slice(1).map((z) => { const v = scale(V(z), n === 0 ? 0.6 : 0.6 / g ** n); const out = dot(v, z) > 0; return out ? A(z, add(z, v), {c: 'b', w: 2}) : A(sub(z, v), z, {c: 'd', w: 2}); })], {axes: false}),
        ],
        stats: [['name', name], ['flux through the circle', n === -1 ? '2π' : '0'], ['index of the singular point', f(-n)]],
        note: 'Orange arrows leave and purple arrows enter. By symmetry they balance for every n except −1.',
      };
    },
  },

  dipoleLimit: {
    title: 'How a dipole is born',
    subtitle: 'Bring a source and a sink together while increasing their strength. Then do the same with two dipoles',
    fig: '11.14 and 11.15',
    formula: '$S\\left[\\dfrac1{\\bar z-\\epsilon}-\\dfrac1{\\bar z+\\epsilon}\\right]\\to\\dfrac{d}{\\bar z^2},\\quad d=2\\epsilon S$',
    params: [{key: 'k', label: 'pair', default: 0, options: [{value: 0, label: 'source + sink'}, {value: 1, label: 'two dipoles'}]}, S('e', 'ε', 0.01, 1, 0.005, 0.6, 'Half the distance between them.', {ms: 5000})],
    compute({k, e}) {
      const pw = k + 1;
      const Om = k
        ? (z) => scale(sub(inv(add(z, [e, 0])), inv(sub(z, [e, 0]))), 1 / (2 * e))
        : (z) => scale(C.log(sdiv(sub(z, [e, 0]), add(z, [e, 0]))), 1 / (2 * e));
      const V = (z) => conj(scale(sub(inv(C.ipow(sub(z, [e, 0]), pw)), inv(C.ipow(add(z, [e, 0]), pw))), 1 / (2 * e)));
      const lim = (z) => conj(scale(inv(C.ipow(z, pw + 1)), pw));
      const z1 = [1.5, 1.2];
      const err = abs(sub(V(z1), lim(z1))) / abs(lim(z1));
      const lv = levels(k ? 0.3 : 0.28, 14);
      return {
        panels: [PO(k ? 'Two opposite dipoles' : 'A source and a sink', 2.4, [contour((z) => Om(z)[1], [-2.4, 2.4], [-2.4, 2.4], lv, 96, {c: 'a', w: 1.3, jump: 1.6}), field(V, [-2.4, 2.4], [-2.4, 2.4], 11, {o: 0.55}), D([e, 0], '', {c: 'b', r: 5}), D([-e, 0], '', {c: 'd', r: 5})], {axes: false})],
        stats: [['strength of each', f(1 / (2 * e), 1)], ['2ε × strength', '1'], ['difference from the limit at 1.5 + 1.2i', `${f(err * 100, 1)}%`]],
        note: k ? 'In the limit the two dipoles form a quadrupole, 1/z̄³, with four lobes.' : 'The product of strength and separation is held fixed. In the limit the streamlines are circles touching at 0.',
      };
    },
  },

  laurentFlow: {
    title: 'A Laurent series is a list of multipoles',
    subtitle: 'Mix a source, a vortex, a dipole, a quadrupole and a uniform stream',
    fig: '11.16',
    formula: '$H(z)=\\dfrac q{z^3}+\\dfrac d{z^2}+\\dfrac{A+iB}z+u$',
    params: [S('a', 'source A', -1, 1, 0.01, 0.6), S('b', 'vortex B', -1, 1, 0.01, 0.4), S('d', 'dipole d', -1, 1, 0.01, 0.5), S('q', 'quadrupole q', -1, 1, 0.01, 0.2), S('u', 'uniform u', -1, 1, 0.01, 0), S('z', 'magnify', 0, 1, 0.01, 0, 'Close in, the highest pole rules. Far out, the lowest.', {ms: 5000})],
    compute({a, b, d, q, u, z: zoom}) {
      const h = 3 * 0.05 ** zoom;
      const H = (z) => add(scale(inv(C.ipow(z, 3)), q), scale(inv(mul(z, z)), d), mul([a, b], inv(z)), [u, 0]);
      const V = (z) => conj(H(z));
      const parts = [['quadrupole', Math.abs(q) / h ** 3], ['dipole', Math.abs(d) / h ** 2], ['source/vortex', Math.hypot(a, b) / h], ['uniform', Math.abs(u)]];
      const top = parts.reduce((m, p) => (p[1] > m[1] ? p : m), ['nothing', 0]);
      return {
        panels: [PO('The flow H̄', h, [flowLines(V, [...ring(16, 0.35 * h, O, 0.1), ...ring(14, 0.85 * h, O, 0.2)], 3.2 * h, {w: 1.3}, {ds: h / 60, box: 1.4 * h, stop: (z) => abs(z) < 0.03 * h}), field((z) => unit(V(z)), [-h, h], [-h, h], 11, {o: 0.45, half: 0.1}), D(O, '', {c: 'd', r: 5})])],
        stats: [['residue', fz([a, b])], ['flux, circulation', `${f(TAU * a)}, ${f(-TAU * b)}`], ['strongest at this scale', top[0]]],
        note: 'Whatever the mixture, the flux and the circulation round any loop depend on the residue alone.',
      };
    },
  },

  streamFunction: {
    title: 'The stream function',
    subtitle: 'The flux between two points is the difference of Ψ',
    fig: '11.17, 11.18 and 11.19',
    formula: '$\\Psi(z)=\\text{flux across any path from }a\\text{ to }z,\\qquad|\\overline H|\\approx\\dfrac{k}{\\text{gap}}$',
    params: [{key: 'k', label: 'flow', default: 0, options: [{value: 0, label: 'corner, z²'}, {value: 2, label: 'vortex'}, {value: 4, label: 'eᶻ'}]}, S('x', 'q: x', 0.2, 2.3, 0.01, 1.7), S('y', 'q: y', 0.1, 2.3, 0.01, 1.1), S('b', 'bend the path', -1, 1, 0.01, 0.5)],
    compute({k, x, y, b}) {
      const {W, H, gap: g0} = POT[k];
      const [a, q] = [[0.6, 0.5], [x, y]];
      const n = mul(sub(q, a), [0, 1]);
      const K = C.sample((t) => add(C.lerp(a, q, t), scale(n, b * 0.5 * Math.sin(Math.PI * t))), 0, 1, 400);
      const J = integral(H, K);
      const Psi = (z) => W(z)[1];
      const base = Psi(a);
      const lv = C.range(41).map((j) => base + (j - 20) * g0);
      return {
        panels: [P('Streamlines, equal steps of Ψ', [0, 2.5], [0, 2.5], [contour(Psi, [0.001, 2.5], [0.001, 2.5], lv, 70, {c: 'a', w: 1.2}), contour(Psi, [0.001, 2.5], [0.001, 2.5], [base], 70, {c: 'a', w: 2.8}), field((z) => conj(H(z)), [0, 2.5], [0, 2.5], 9, {o: 0.55}), L(K, {c: 'b', w: 2.6}), D(a, 'a', {at: [-1, 1]}), D(q, 'q', {c: 'b'})])],
        stats: [['flux across the path', f(J[1], 3)], ['Ψ(q) − Ψ(a)', f(Psi(q) - base, 3)], ['speed at q', f(abs(H(q)))]],
        note: 'The same amount flows between neighbouring streamlines, so the speed is high where they are close together.',
      };
    },
  },

  potentialMap: {
    title: 'The complex potential straightens the flow',
    subtitle: 'Streamlines and equipotentials divide the plane into little squares',
    fig: '11.20 and 11.21',
    formula: '$\\Omega=\\Phi+i\\Psi,\\qquad\\Omega^{\\prime}=H,\\quad\\overline H=\\nabla\\Phi$',
    params: [{key: 'k', label: 'Ω', default: 0, options: potOptions}, S('x', 'z: x', 0.2, 2.3, 0.01, 1.3), S('y', 'z: y', 0.1, 2.3, 0.01, 0.8), S('g', 'mesh size', 0.5, 2, 0.05, 1)],
    compute({k, x, y, g}) {
      const {W, H, gap: g0} = POT[k];
      const e = g0 * g;
      const z = [x, y];
      const w = W(z);
      const o = {w: 1.2};
      const cell = [Math.floor(w[0] / e) * e, Math.floor(w[1] / e) * e];
      const box = [[0, 0], [1, 0], [1, 1], [0, 1]].map(([a, b]) => [cell[0] + a * e, cell[1] + b * e]);
      const lv = C.range(61).map((j) => (j - 30) * e);
      const R = [0.001, 2.5];
      // Pull the marked cell back through Ω by Newton steps from z.
      const back = (t) => { let q = z; for (let j = 0; j < 14; j++) q = sub(q, sdiv(sub(W(q), t), H(q))); return q; };
      const tile = box.flatMap((v, j) => C.range(8).map((m) => back(C.lerp(v, box[(j + 1) % 4], m / 8))));
      const ok = tile.every((q) => abs(sub(q, z)) < 1.6);
      const h = 4.5 * e;
      return {
        panels: [
          P('z-plane', [0, 2.5], [0, 2.5], [contour((q) => W(q)[1], R, R, lv, 64, {...o, c: 'a'}), contour((q) => W(q)[0], R, R, lv, 64, {...o, c: 'c'}), ok ? F(tile, 'b', {fo: 0.6}) : [], A(z, add(z, scale(unit(conj(H(z))), 0.45)), {c: 'b', w: 2.6}), D(z, 'z')]),
          P('Ω-plane', [cell[0] - h, cell[0] + h], [cell[1] - h, cell[1] + h], [lv.map((v) => [L([[-99, v], [99, v]], {c: 'a', w: 1.2}), L([[v, -99], [v, 99]], {c: 'c', w: 1.2})]), F(box, 'b', {fo: 0.6}), A(w, add(w, [1.6 * e, 0]), {c: 'b', w: 2.6}), D(w, 'Ω(z)')]),
        ],
        stats: [['Φ', f(w[0], 3)], ['Ψ', f(w[1], 3)], ['H̄ = flow at z', fz(conj(H(z)))]],
        note: 'Blue: streamlines Ψ = const. Green: equipotentials Φ = const. In the Ω-plane every flow is the same steady stream to the right.',
      };
    },
  },

  dipoleStream: {
    title: 'A dipole in a stream',
    subtitle: 'Add 1/z to z: the flow divides along a circle',
    fig: '11.22',
    formula: '$\\Omega(z)=z+\\dfrac{a^2}z$',
    params: [S('a', 'a', 0.2, 1.5, 0.01, 1), S('x', 'z: x', -3, 3, 0.01, -1.6), S('y', 'z: y', -2, 2, 0.01, 0.9)],
    compute({a, x, y}) {
      const W = (z) => add(z, scale(inv(z), a * a));
      const H = (z) => sub([1, 0], scale(inv(mul(z, z)), a * a));
      const z = [x, y];
      const lv = C.range(41).map((j) => (j - 20) * 0.25);
      return {
        panels: [P('Streamlines (blue) and equipotentials (grey)', [-3, 3], [-2, 2], [contour((q) => W(q)[0], [-3, 3], [-2, 2], lv, 110, {c: 'muted', w: 0.7, jump: 3}), contour((q) => W(q)[1], [-3, 3], [-2, 2], lv.filter((v) => v), 110, {c: 'a', w: 1.4, jump: 3}), L([[-9, 0], [-a, 0]], {c: 'a'}), L([[a, 0], [9, 0]], {c: 'a'}), CIR(O, a, {c: 'ink', w: 2.6}), D([a, 0], '', {c: 'b'}), D([-a, 0], '', {c: 'b'}), abs(z) > 0.1 ? A(z, add(z, scale(conj(H(z)), 0.6)), {c: 'b', w: 2.8}) : [], D(z, 'z')], {axes: false})],
        stats: [['speed at z', abs(z) > 0.02 ? f(abs(H(z))) : '∞'], ['stagnation points', `±${f(a)}`], ['greatest speed on the circle', '2']],
        note: 'On |z| = a, a²/z is the conjugate of z, so Ω = 2 Re z is real. The circle is a streamline, and nothing crosses it.',
      };
    },
  },

  sourcePotential: {
    title: 'A stream function with many values',
    subtitle: 'How much of the source’s output crosses the path? It depends on the route',
    fig: '11.23',
    formula: '$\\Psi(b)=\\operatorname{Im}\\displaystyle\\int_1^b\\frac{dz}z$',
    params: [S('k', 'extra turns round the source', -2, 2, 1, 0), S('w', 'wander', 0, 1, 0.01, 0.6), S('s', 'progress', 0, 1, 0.005, 1, '', {ms: 5000})],
    compute({k, w, s}) {
      const b = [1.2, 1.2];
      const [lr, th] = [Math.log(abs(b)), Math.PI / 4 + TAU * k];
      const K = (t) => pol(Math.exp(lr * t + w * 0.4 * Math.sin(2.5 * TAU * t) * Math.sin(Math.PI * t)), th * t);
      const path = C.sample(K, 0, s, 400);
      const J = integral(inv, path);
      return {
        panels: [PO('A source at 0', 2.4, [ring(24, 0.15).map((z) => [L([z, scale(z, 30)], {c: 'a', w: 0.9}), A(scale(z, 8), scale(z, 9), {c: 'a', w: 1})]), L(C.sample(K, 0, 1, 400), {c: 'muted', w: 1}), loopLine(path, 'b', 2.8, [0.5]), D([1, 0], '1', {at: [0, 1]}), D(b, 'b', {at: [1, 1]}), D(O, '', {c: 'd', r: 5})], {axes: false})],
        stats: [['flux across the path', f(J[1], 3)], ['work along it', f(J[0], 3)], ['possible values of Ψ(b)', 'π/4 + 2πk']],
        note: 'Each circuit of the source catches its whole output, 2π, once more. In a region that does not surround the source, Ψ has a single value.',
      };
    },
  },
};

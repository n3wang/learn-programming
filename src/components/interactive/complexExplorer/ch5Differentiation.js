import * as C from './cx';
import {L, A, D, T, F, CIR, ANG, P, PO, arc, S, DEG, right, fit} from './draw';
import {FN, fnOptions} from './funcs';
import {curves, chevron, polygon, dot, cross, unit, sdiv, neg, ONE, clamp} from './geom';

const {add, sub, mul, div, scale, conj, abs, arg, pol, rad, f, fz, fdeg, TAU, O, I} = C;

/** Osculating circle at p for a curve with unit tangent u and signed curvature k. */
const osculating = (p, u, k) => (Math.abs(k) < 0.02 ? L([add(p, scale(u, -20)), add(p, scale(u, 20))], {c: 'muted', dash: 1, w: 1.3}) : CIR(add(p, scale(mul(I, u), 1 / k)), 1 / Math.abs(k), {dash: 1, w: 1.3}));
/** Needham's complex curvature 𝒦 = i·conj(f″/f′)/|f′|. */
const complexK = (fn, p) => scale(mul(I, conj(div(fn.dd(p), fn.d(p)))), 1 / abs(fn.d(p)));

/** Chapter 5, sections 5.1–5.8 (rules and special functions). */
export const CH5_RULES = {
  cauchyRiemann: {
    title: 'The Cauchy–Riemann equation as a picture',
    subtitle: 'i times the horizontal arrow must go to i times its image',
    fig: '5.1 and 5.2',
    formula: '$i\\,\\partial_xf=\\partial_yf\\qquad\\text{or, in polar form,}\\qquad i\\,r\\,\\partial_rf=\\partial_\\theta f$',
    params: [
      {key: 'k', label: 'function f', default: 1, options: [...fnOptions, {value: 5, label: 'x² + iy (not analytic)'}]},
      {key: 'm', label: 'small square', default: 0, options: [{value: 0, label: 'Cartesian'}, {value: 1, label: 'Polar'}]},
      S('x', 'Re z', 0.2, 1.5, 0.02, 0.9),
      S('y', 'Im z', -1.2, 1.2, 0.02, 0.6),
      S('e', 'size', 0.05, 0.5, 0.01, 0.3),
    ],
    compute({k, m, x, y, e}) {
      const go = k === 5 ? ([p, q]) => [p * p, q] : FN[k].go;
      const z = [x, y];
      const dir = m === 0 ? [1, 0] : unit(z);
      const u = scale(dir, e);
      const v = mul(I, u);
      const h = 1e-5;
      const slope = (d) => scale(sub(go(add(z, scale(d, h))), go(z)), e / h);
      const [U, V] = [slope(dir), slope(mul(I, dir))];
      const box = polygon([z, add(z, u), add(z, u, v), add(z, v)], 16);
      const w = go(z);
      const img = box.map(go);
      const turn = arg(div(V, abs(U) < 1e-9 ? [1e-9, 0] : U));
      const span = Math.max(abs(U), abs(V), 0.05);
      const names = m === 0 ? ['ε ∂_{x}f', 'ε ∂_{y}f'] : ['dr ∂_{r}f', 'dθ ∂_{θ}f'];
      return {
        panels: [
          P('z-plane', ...fit([O, ...box], 0.7), [
            m ? [L([O, z], {c: 'muted', dash: 1, w: 1}), CIR(O, abs(z), {w: 0.8, dash: 1})] : [],
            F(box, 'muted', {w: 1}),
            A(z, add(z, u), {c: 'a', w: 3}),
            A(z, add(z, v), {c: 'b', w: 3}),
            D(z, 'z', {r: 3}),
          ]),
          P('w-plane', ...fit([...img, add(w, U), add(w, V), add(w, [span, span]), sub(w, [span, span])], 0.1, 1.25), [
            F(img, 'muted', {w: 1}),
            A(w, add(w, U), {c: 'a', w: 3, label: names[0]}),
            A(w, add(w, V), {c: 'b', w: 3, label: names[1]}),
            D(w, '', {r: 3}),
          ]),
        ],
        stats: [['angle from blue to orange', fdeg(turn)], ['|orange| ÷ |blue|', abs(U) < 1e-6 ? '∞' : f(abs(V) / abs(U))], ['is orange = i × blue?', abs(sub(V, mul(I, U))) < 1e-3 * span ? 'yes' : 'no']],
        note: k === 5 ? 'Here the image is a rectangle, not a square. It is a square only where 2x = 1.' : 'The arrows are stretched and turned together, so the right angle and the equal lengths both survive.',
      };
    },
  },

  logRigid: {
    title: 'Rigidity: there is only one way to do it',
    subtitle: 'Send circles to vertical lines and rays to horizontal lines. How must the lines be spaced?',
    fig: '5.4 and 5.5',
    formula: '$(r,\\theta)\\mapsto h(r)+i\\theta\\;\\text{ is conformal }\\Longleftrightarrow\\;h(r)=\\ln r+\\text{const}$',
    params: [
      S('m', 'spacing rule', 0, 1, 0.01, 0, '0 uses h = r − 1, and 1 uses h = ln r.', {ms: 4000}),
      S('r', 'r', 0.4, 2, 0.01, 1.5),
      S('t', 'θ', 0, 80, 1, 35, '', {unit: '°'}),
    ],
    compute({m, r, t}) {
      const h = (s) => (1 - m) * (s - 1) + m * Math.log(s);
      const go = (s, a) => [h(s), a];
      const dt = 0.22;
      const s2 = r * Math.exp(dt);
      const a = rad(t);
      const cell = polygon([[Math.log(r), a], [Math.log(s2), a], [Math.log(s2), a + dt], [Math.log(r), a + dt]], 12);
      const radii = C.range(9).map((k) => 0.35 * Math.exp(dt * k));
      const w = h(s2) - h(r);
      const angles = C.range(9).map((k) => k * dt - 0.1);
      return {
        panels: [
          PO('z-plane: concentric circles', 2.4, [
            radii.map((s) => CIR(O, s, {c: 'a', w: 1})),
            angles.map((q) => L([pol(0.35, q), pol(radii[8], q)], {c: 'b', w: 1})),
            F(cell.map(C.exp), 'ink', {fo: 0.6}),
            D(O, '0', {r: 3}),
          ]),
          P('w-plane: vertical lines', [-1.4, 1.6], [-0.6, 2.4], [
            radii.map((s) => L([[h(s), -9], [h(s), 9]], {c: 'a', w: 1})),
            angles.map((q) => L([[h(0.35), q], [h(radii[8]), q]], {c: 'b', w: 1})),
            F(cell.map(([u, v]) => go(Math.exp(u), v)), 'ink', {fo: 0.6}),
          ]),
        ],
        stats: [['tile on the left', 'square (nearly)'], ['tile on the right', `${f(w, 3)} × ${f(dt, 3)}`], ['width ÷ height', f(w / dt)]],
        note: m > 0.995 ? 'Now every tile is square, wherever you put it. The circles-to-lines condition left no choice: the map is log z.' : 'Move r: the ratio changes, so this map squashes tiles in one place and stretches them in another. It is not conformal.',
      };
    },
  },

  logAmplitwist: {
    title: 'Differentiating log z by looking',
    subtitle: 'Turn z through a tiny angle δ; every value of log z moves straight up by δ',
    fig: '5.6',
    formula: '$\\text{amplification}=\\dfrac{\\delta}{r\\delta}=\\dfrac1r,\\quad\\text{twist}=-\\theta\\;\\Longrightarrow\\;(\\log z)^{\\prime}=\\dfrac1z$',
    params: [
      S('r', 'r = |z|', 0.4, 2.6, 0.01, 1.9),
      S('t', 'θ = arg z', -170, 170, 1, 62, '', {unit: '°'}),
      S('d', 'δ', 0.05, 0.6, 0.01, 0.35),
    ],
    compute({r, t, d}) {
      const a = rad(t);
      const z = pol(r, a);
      const step = mul(I, scale(unit(z), r * d));
      const x = Math.log(r);
      return {
        panels: [
          PO('z-plane', 3, [
            CIR(O, r, {dash: 1, w: 1}),
            L([O, z], {w: 1.6}),
            L([O, pol(r, a + d)], {c: 'muted', dash: 1, w: 1}),
            ANG(O, 0, a, 0.45, 'θ', {c: 'c'}),
            ANG(O, a, a + d, Math.min(1, r * 0.6), 'δ', {c: 'd', head: false}),
            A(z, add(z, step), {c: 'a', w: 3}),
            D(z, 'z', {r: 3.5}),
          ]),
          P('Three of the values of log z', [-8, 8], [-9.5, 9.5], [
            [-1, 0, 1].map((k) => {
              const w = [x, a + TAU * k];
              return [
                L([[0, w[1]], w], {c: 'muted', dash: 1, w: 1}),
                A(w, add(w, scale(step, 3)), {c: 'a', w: 1.6, o: 0.5}),
                A(w, add(w, [0, 3 * d]), {c: 'b', w: 3}),
                D(w, ['θ − 2π', 'θ', 'θ + 2π'][k + 1], {r: 3, at: [1, 0.4]}),
              ];
            }),
          ]),
        ],
        stats: [['|z-arrow| = rδ', f(r * d, 3)], ['|w-arrow| = δ', f(d, 3)], ['amplification', f(1 / r, 3)], ['twist', `${f(-t)}°`], ['1/z', fz(div(ONE, z), 3)]],
        note: 'The blue arrow points at angle θ + 90° and the orange one at 90°, so the twist is −θ. All the branches have the same amplitwist. (Arrows on the right are drawn 3 times too large.)',
      };
    },
  },

  chainRule: {
    title: 'The chain rule is two amplitwists in a row',
    subtitle: 'Amplifications multiply and twists add, which is multiplication of complex numbers',
    fig: '5.7 and 5.8',
    formula: '$\\{g[f(z)]\\}^{\\prime}=g^{\\prime}(w)\\cdot f^{\\prime}(z)$',
    params: [
      {key: 'k', label: 'first f', default: 0, options: fnOptions},
      {key: 'g', label: 'then g', default: 1, options: [{value: 5, label: 'f⁻¹'}, ...fnOptions]},
      S('p', 'direction of the arrow', 0, 360, 1, 10, '', DEG),
      S('x', 'move z', -0.4, 0.4, 0.01, 0),
    ],
    compute({k, g, p, x}) {
      const fn = FN[k];
      const z = add(fn.at, [x, x / 2]);
      const w = fn.go(z);
      const d1 = fn.d(z);
      const d2 = g === 5 ? sdiv(ONE, d1) : FN[g].d(w);
      const e = pol(1, rad(p));
      const e1 = mul(d1, e);
      const e2 = mul(d2, e1);
      const base = Math.max(1, abs(e1), abs(e2)) * 1.3;
      const box = (title, arrows, lab) => PO(title, base, [arrows, D(O, lab, {at: [0, 1], r: 3})], {axes: false});
      return {
        panels: [
          box('at z', [A(O, e, {c: 'a', w: 3})], 'z'),
          box('at w = f(z)', [A(O, e, {c: 'a', o: 0.35}), ANG(O, rad(p), rad(p) + arg(d1), 0.35 * base, 'α', {c: 'd'}), A(O, e1, {c: 'b', w: 3})], 'w'),
          box('at g(w)', [A(O, e, {c: 'a', o: 0.3}), A(O, e1, {c: 'b', o: 0.35}), ANG(O, arg(e1), arg(e1) + arg(d2), 0.35 * base, 'β', {c: 'd'}), A(O, e2, {c: 'c', w: 3})], 'g(w)'),
        ],
        stats: [['f′(z)', `${f(abs(d1))} ∠ ${fdeg(arg(d1))}`], ['g′(w)', `${f(abs(d2))} ∠ ${fdeg(arg(d2))}`], ['product', `${f(abs(d1) * abs(d2))} ∠ ${fdeg(arg(mul(d1, d2)))}`]],
        note: g === 5 ? 'The inverse undoes the first amplitwist: amplification 1/A and twist −α. So (f⁻¹)′(w) = 1/f′(z).' : 'The arrows are magnified so that you can see them. Each panel shows a microscopic neighbourhood.',
      };
    },
  },

  productRule: {
    title: 'The sum and product rules',
    subtitle: 'Nudge z by ξ: both values move, and so do their sum and product',
    fig: '5.9',
    formula: '$AB-ab=\\xi\\,(f^{\\prime}b+a\\,g^{\\prime})+\\xi^2f^{\\prime}g^{\\prime}$',
    params: [
      {key: 'm', label: 'combine by', default: 1, options: [{value: 0, label: 'adding'}, {value: 1, label: 'multiplying'}]},
      S('e', '|ξ|', 0.02, 0.6, 0.01, 0.35, 'The leftover (purple) shrinks like ξ².'),
      S('p', 'arg ξ', 0, 360, 1, 40, '', DEG),
    ],
    compute({m, e, p}) {
      const [a, b] = [[1.2, 0.5], [0.4, 1.1]];
      const [f1, g1] = [[0.9, 0.8], [-0.5, 0.9]];
      const xi = pol(e, rad(p));
      const [A1, B1] = [add(a, mul(f1, xi)), add(b, mul(g1, xi))];
      const s0 = m ? mul(a, b) : add(a, b);
      const s1 = m ? mul(A1, B1) : add(A1, B1);
      const [t1, t2] = m ? [mul(mul(f1, xi), b), mul(a, mul(g1, xi))] : [mul(f1, xi), mul(g1, xi)];
      return {
        panels: [
          P('a = f(z) and b = g(z)', [-0.6, 2.4], [-0.6, 2.4], [
            L([O, a], {c: 'muted', w: 1}),
            L([O, b], {c: 'muted', w: 1}),
            A(a, A1, {c: 'a', w: 3}),
            A(b, B1, {c: 'b', w: 3}),
            D(a, 'a', {c: 'a', r: 3}),
            D(b, 'b', {c: 'b', r: 3}),
          ]),
          P(m ? 'Near ab' : 'Near a + b', ...fit([s0, s1, add(s0, [0.9, 0.9]), sub(s0, [0.9, 0.9])], 0.9), [
            A(s0, add(s0, t1), {c: 'a', w: 3}),
            A(add(s0, t1), add(s0, t1, t2), {c: 'b', w: 3}),
            m ? A(add(s0, t1, t2), s1, {c: 'd', w: 2.4}) : [],
            A(s0, s1, {c: 'ink', w: 1.4, dash: 1}),
            D(s0, m ? 'ab' : 'a + b', {r: 3}),
            D(s1, m ? 'AB' : 'A + B', {open: 1}),
          ]),
        ],
        stats: m
          ? [['ξ f′ b', fz(t1)], ['ξ a g′', fz(t2)], ['leftover ξ² f′g′', f(abs(sub(s1, add(s0, t1, t2))), 4)]]
          : [['ξ f′', fz(t1)], ['ξ g′', fz(t2)], ['leftover', '0']],
        note: m ? 'Halve ξ and the first two arrows halve, but the leftover is quartered. In the limit only f′b + ag′ survives.' : 'For a sum the two movements simply add.',
      };
    },
  },

  seriesAmplitwist: {
    title: 'A power series is differentiable because its partial sums are',
    subtitle: 'Watch the image of a small disc settle as more terms are used',
    fig: '5.10',
    formula: '$S_n(z)=1+z+z^2+\\cdots+z^n\\;\\longrightarrow\\;\\dfrac1{1-z}$',
    params: [
      S('n', 'number of terms after 1', 1, 40, 1, 4, '', {ms: 9000}),
      S('r', '|p|', 0.2, 0.85, 0.01, 0.7, 'Closer to the edge of the disc of convergence means slower settling.'),
      S('t', 'arg p', 0, 360, 1, 50, '', DEG),
    ],
    compute({n, r, t}) {
      const p = pol(r, rad(t));
      const e = 0.1;
      const sum = (z, N) => C.range(N).reduce((s) => add(ONE, mul(z, s)), ONE);
      const dsum = (z, N) => {
        let [s, d] = [ONE, O];
        for (let k = 0; k < N; k++) [s, d] = [add(ONE, mul(z, s)), add(s, mul(z, d))];
        return d;
      };
      const lim = (z) => div(ONE, sub(ONE, z));
      const ring = arc(p, e, 0, TAU);
      const spokes = [0, 1, 2].map((k) => add(p, pol(e, (TAU * k) / 3)));
      const trail = C.range(n).map((k) => sum(p, k + 1));
      const [d, dl] = [dsum(p, n), mul(lim(p), lim(p))];
      const w = lim(p);
      return {
        panels: [
          PO('z-plane', 1.25, [CIR(O, 1, {w: 1.8}), F(ring, 'a'), spokes.map((q, i) => A(p, q, {c: 'acd'[i]})), D(p, 'p', {r: 3})]),
          P('Images of the little disc', ...fit([...trail, ...ring.map(lim), O], 1.2), [
            L(trail, {c: 'muted', w: 1}),
            trail.map((q) => D(q, '', {c: 'muted', r: 2})),
            F(ring.map((q) => sum(q, n)), 'b', {fo: 0.15, w: 2}),
            spokes.map((q, i) => A(sum(p, n), sum(q, n), {c: 'acd'[i]})),
            L(ring.map(lim), {closed: true, dash: 1, w: 1.6}),
            D(w, 'S(p)', {open: 1}),
          ]),
        ],
        stats: [['Sₙ(p)', fz(sum(p, n))], ['S(p)', fz(w)], ['Sₙ′(p)', fz(d)], ['S′(p) = 1/(1−p)²', fz(dl)]],
        note: 'The dashed outline is the true image. Both the position and the amplitwist of the orange image settle to their limits.',
      };
    },
  },

  powerAmplitwist: {
    title: 'Differentiating zᵃ by looking',
    subtitle: 'Move z outwards, or sideways; either way the same amplitwist appears',
    fig: '5.11 and 5.12',
    formula: '$(z^a)^{\\prime}=\\underbrace{a\\,r^{a-1}}_{\\text{amplification}}\\;\\underbrace{e^{i(a-1)\\theta}}_{\\text{twist}}=a\\,z^{a-1}$',
    params: [
      S('a', 'power a', 0.5, 3, 0.1, 2, 'It need not be a whole number.'),
      S('r', 'r', 0.5, 1.5, 0.01, 1.2),
      S('t', 'θ', 5, 80, 1, 28, '', {unit: '°'}),
      {key: 'm', label: 'move z', default: 0, options: [{value: 0, label: 'outwards'}, {value: 1, label: 'sideways'}]},
    ],
    compute({a, r, t, m}) {
      const th = rad(t);
      const z = pol(r, th);
      const w = pol(r ** a, a * th);
      const e = 0.3;
      const step = scale(m ? mul(I, unit(z)) : unit(z), e);
      const amp = a * r ** (a - 1);
      const out = mul(pol(amp, (a - 1) * th), step);
      const h = Math.max(1.4, (r ** a + e * amp) * 1.12);
      const at0 = arg(step);
      return {
        panels: [
          P('z-plane', [-0.4, 2.2], [-0.4, 2.2], [
            L([O, z], {w: 1.6}),
            ANG(O, 0, th, 0.35, 'θ', {c: 'c'}),
            A(z, add(z, step), {c: 'a', w: 3}),
            D(z, 'z', {r: 3, at: [0.5, 1]}),
          ]),
          PO('w-plane', h, [
            L([O, w], {w: 1.6}),
            ANG(O, 0, a * th, 0.25 * h, 'aθ', {c: 'c'}),
            A(w, add(w, step), {c: 'a', o: 0.4}),
            ANG(w, at0, at0 + (a - 1) * th, e * 0.8, '', {c: 'd'}),
            A(w, add(w, out), {c: 'b', w: 3}),
            D(w, 'z^{a}', {r: 3}),
          ]),
        ],
        stats: [['amplification', f(amp)], ['twist (a − 1)θ', `${f((a - 1) * t)}°`], ['a·zᵃ⁻¹', fz(scale(pol(r ** (a - 1), (a - 1) * th), a))]],
        note: m ? 'Sideways: z turns through ε/r, so the image turns through aε/r at radius rᵃ. That is a length of a·rᵃ⁻¹ε.' : 'Outwards: the image also moves outwards. Its ray has turned from θ to aθ, and its length grows as rᵃ does.',
      };
    },
  },

  expAmplitwist: {
    title: 'Differentiating eᶻ by looking',
    subtitle: 'Move z up or to the right by δ and follow the image',
    fig: '5.13 and 5.14',
    formula: '$(e^z)^{\\prime}=\\underbrace{e^x}_{\\text{amplification}}\\;\\underbrace{e^{iy}}_{\\text{twist}}=e^z$',
    params: [
      S('x', 'x', -0.8, 0.9, 0.01, 0.6),
      S('y', 'y = θ', 0, 180, 1, 62, '', {unit: '°'}),
      S('d', 'δ', 0.05, 0.5, 0.01, 0.3),
      {key: 'm', label: 'move z', default: 0, options: [{value: 0, label: 'up'}, {value: 1, label: 'right'}]},
    ],
    compute({x, y, d, m}) {
      const th = rad(y);
      const z = [x, th];
      const step = m ? [d, 0] : [0, d];
      const w = C.exp(z);
      const out = mul(w, step);
      const base = arg(step);
      return {
        panels: [
          P('z-plane', [-1.4, 2.4], [-0.4, 3.6], [
            L([[0, th], z, [x, 0]], {c: 'muted', dash: 1, w: 1}),
            A(z, add(z, step), {c: 'a', w: 3}),
            D(z, 'z', {r: 3, at: [0.3, 1]}),
          ]),
          P('w-plane', [-3, 3], [-1.6, 4.4], [
            L(arc(O, abs(w), 0, th), {c: 'muted', dash: 1, w: 1}),
            L([O, w], {w: 1.6}),
            ANG(O, 0, th, 0.45, 'θ', {c: 'c'}),
            A(w, add(w, step), {c: 'a', o: 0.4}),
            ANG(w, base, base + th, 0.28, '', {c: 'd'}),
            A(w, add(w, out), {c: 'b', w: 3}),
            D(w, 'e^{z}', {r: 3, at: [0.6, 1]}),
          ]),
        ],
        stats: [['|image arrow| ÷ δ', f(Math.exp(x))], ['twist', `${y}°`], ['eᶻ', fz(w)]],
        note: m ? 'Right: the radius grows by the factor e^δ, so the image moves outwards by eˣδ, at angle θ.' : 'Up: the image turns through the angle δ on a circle of radius eˣ, so it moves eˣδ sideways.',
      };
    },
  },

  buildExp: {
    title: 'Building eᶻ from E′ = E',
    subtitle: 'At each step the image moves by (where it is) × (the step)',
    fig: '5.15 and 5.16',
    formula: '$E^{\\prime}=E,\\;E(0)=1\\;\\Longrightarrow\\;E(z+\\epsilon)\\approx E(z)\\,(1+\\epsilon)$',
    params: [
      S('x', 'walk right by x', 0, 1.2, 0.01, 0.8),
      S('y', 'then up by θ', 0, 6.28, 0.02, 1.9),
      S('n', 'steps in each leg', 1, 60, 1, 8, 'More steps: the polygon becomes a circular arc.', {ms: 6000}),
    ],
    compute({x, y, n}) {
      const zs = [O];
      const ws = [ONE];
      for (const [leg, total] of [[ONE, x], [I, y]]) {
        for (let k = 0; k < n; k++) {
          const s = scale(leg, total / n);
          zs.push(add(zs[zs.length - 1], s));
          ws.push(mul(ws[ws.length - 1], add(ONE, s)));
        }
      }
      const end = ws[ws.length - 1];
      const ideal = C.exp([x, y]);
      return {
        panels: [
          P('z-plane: the walk', [-3, 4], [-0.4, 6.6], [L(zs, {w: 2, c: 'a'}), zs.map((z) => D(z, '', {c: 'a', r: 2})), D(zs[zs.length - 1], 'z = x + iθ', {at: [1, 0]})]),
          P('w-plane: the image', ...fit([...ws, O, ideal, [-1, -1], [1, 1]], 1.4), [
            CIR(O, Math.exp(x), {dash: 1, w: 1}),
            L([O, ideal], {c: 'muted', dash: 1, w: 1}),
            L(ws, {w: 2, c: 'b'}),
            ws.map((z) => D(z, '', {c: 'b', r: 2})),
            D(ONE, '1', {at: [0, 1], r: 3}),
            D(ideal, 'e^{z}', {open: 1}),
          ]),
        ],
        stats: [['reached', fz(end)], ['eˣ(cos θ + i sin θ)', fz(ideal)], ['error', f(abs(sub(end, ideal)), 3)]],
        note: 'Moving right, the image runs along the real axis to eˣ. Moving up, each step is perpendicular to the radius, so the image goes round a circle through the angle θ.',
      };
    },
  },
};

/** Chapter 5, sections 5.9–5.11 (curvature, orbits, continuation). */
export const CH5_APPLICATIONS = {
  spiralCurvature: {
    title: 'How a map bends a straight line',
    subtitle: 'A line through z, its spiral image under eᶻ, and the circle that fits it best',
    fig: '5.17 and 5.18',
    formula: '$\\tilde\\kappa=\\dfrac1{|f^{\\prime}(p)|}\\left(\\mathrm{Im}\\left[\\dfrac{f^{\\prime\\prime}(p)\\,\\hat\\xi}{f^{\\prime}(p)}\\right]+\\kappa\\right)$',
    params: [
      S('p', 'direction φ of the line', 0, 180, 1, 52, 'At 0° the image is straight; at 90° it is a circle.', {unit: '°'}),
      S('s', 'move along the line', -1.2, 1.2, 0.01, 0.2),
      S('k', 'curvature κ of the original', -1, 1, 0.01, 0, 'Let the original curve bend too.'),
    ],
    compute({p, s, k}) {
      const start = [-0.2, 0.5];
      const a = rad(p);
      const at = (t) => (Math.abs(k) < 1e-4
        ? add(start, pol(t, a))
        : add(start, mul(pol(1, a), [Math.sin(k * t) / k, (1 - Math.cos(k * t)) / k])));
      const z = at(s);
      const u = pol(1, a + k * s);
      const w = C.exp(z);
      const K = (u[1] + k) / Math.exp(z[0]);
      const U = mul(pol(1, z[1]), u);
      return {
        panels: [
          PO('z-plane', 2.4, [L(C.sample(at, -1.6, 1.6, 80), {c: 'a', w: 2.2}), A(z, add(z, scale(u, 0.6)), {c: 'b', w: 3, label: 'ξ̂'}), D(z, 'z', {r: 3.5})]),
          PO('w-plane', 4, [
            osculating(w, U, K),
            Math.abs(K) > 0.02 && 1 / Math.abs(K) < 6 ? [L([w, add(w, scale(mul(I, U), 1 / K))], {c: 'muted', w: 1}), D(add(w, scale(mul(I, U), 1 / K)), '', {c: 'muted', r: 2.5})] : [],
            L(C.sample((t) => C.exp(at(t)), -1.6, 1.6, 160), {c: 'a', w: 2.2}),
            A(w, add(w, scale(U, 0.9)), {c: 'b', w: 3}),
            D(w, 'e^{z}', {r: 3.5}),
          ]),
        ],
        stats: [['κ̃ = e⁻ˣ(sin φ + κ)', f(K, 3)], ['radius 1/|κ̃|', Math.abs(K) < 0.02 ? '∞' : f(1 / Math.abs(K))]],
        note: 'For eᶻ, f″/f′ = 1, so the rule reads: image curvature = (sin φ + κ)/eˣ. Moving along the line, e^x grows and the spiral opens out.',
      };
    },
  },

  complexCurvature: {
    title: 'The complex curvature',
    subtitle: 'One arrow 𝒦 at p knows how every line through p will bend',
    fig: '5.19, 5.20 and 5.21',
    formula: '$\\mathcal K\\equiv\\dfrac{i\\,\\overline{f^{\\prime\\prime}}}{\\overline{f^{\\prime}}\\,|f^{\\prime}|},\\qquad\\text{curvature of }f(\\text{line along }\\hat\\xi)=\\mathcal K\\cdot\\hat\\xi$',
    params: [
      {key: 'k', label: 'function f', default: 0, options: fnOptions},
      S('p', 'direction of the line', 0, 360, 1, 60, 'The curvature is the projection of 𝒦 onto it.', DEG),
      S('x', 'move p', -0.4, 0.4, 0.01, 0),
    ],
    compute({k, p, x}) {
      const fn = FN[k];
      const z = add(fn.at, [x, -x / 2]);
      const u = pol(1, rad(p));
      const K = complexK(fn, z);
      const kap = dot(K, u);
      const w = fn.go(z);
      const U = unit(mul(fn.d(z), u));
      const len = 0.45;
      const discs = C.range(8).map((j) => add(z, pol(0.3, (TAU * j) / 8)));
      const R = 0.05;
      const line = (d) => C.sample((t) => add(z, scale(d, t)), -len, len, 60);
      const sK = scale(K, 1 / Math.max(1, abs(K) / 0.9));
      return {
        panels: [
          P('z-plane', [z[0] - 1.1, z[0] + 1.1], [z[1] - 1.1, z[1] + 1.1], [
            discs.map((q) => F(arc(q, R, 0, TAU), 'muted', {w: 1})),
            L(line(u), {c: 'a', w: 2.2}),
            A(z, add(z, sK), {c: 'd', w: 3, label: '𝒦'}),
            A(z, add(z, scale(u, dot(sK, u))), {c: 'b', w: 3}),
            L([add(z, sK), add(z, scale(u, dot(sK, u)))], {c: 'muted', dash: 1, w: 1}),
            D(z, 'p', {r: 3.5, at: [0.4, 1]}),
          ]),
          P('w-plane', ...fit([...discs.map(fn.go), ...line(u).map(fn.go)], 0.25, 1.25), [
            discs.map((q) => F(arc(q, R, 0, TAU).map(fn.go), 'muted', {w: 1})),
            osculating(w, U, kap),
            L(line(u).map(fn.go), {c: 'a', w: 2.2}),
            D(w, 'f(p)', {r: 3.5}),
          ]),
        ],
        stats: [['|𝒦|', f(abs(K))], ['curvature 𝒦·ξ̂', f(kap)], ['radius', Math.abs(kap) < 0.02 ? '∞' : f(1 / Math.abs(kap))]],
        note: 'Turn the line until it is at right angles to 𝒦: its image is momentarily straight there. In that direction the size of the little discs changes fastest; along 𝒦 they turn fastest.',
      };
    },
  },

  ellipseOrbits: {
    title: 'Two kinds of elliptical orbit',
    subtitle: 'Squaring an ellipse centred at 0 gives an ellipse with a focus at 0',
    fig: '5.22 and 5.23',
    formula: '$z=pe^{it}+qe^{-it}\\;\\longmapsto\\;z^2=p^2e^{2it}+q^2e^{-2it}+2pq$',
    params: [
      S('t', 'time t', 0, 360, 1, 50, '', {...DEG, ms: 9000}),
      S('p', 'p', 0.8, 1.6, 0.01, 1.3),
      S('q', 'q', 0, 0.7, 0.01, 0.4, 'At q = 0 both orbits are circles.'),
    ],
    compute({t, p, q}) {
      const a = rad(t);
      const at = (s) => add(pol(p, s), pol(q, -s));
      const z = at(a);
      const sq = (s) => mul(at(s), at(s));
      const path = C.sample(at, 0, TAU, 160);
      const foc = 2 * Math.sqrt(p * q);
      const wedge = C.sample(at, a - 0.35, a, 16);
      const h = (p + q) * 1.2;
      const H = (p + q) ** 2 * 1.15;
      return {
        panels: [
          PO('Force proportional to distance', h, [
            CIR(O, p, {dash: 1, w: 1}),
            q > 0.01 ? CIR(O, q, {dash: 1, w: 1}) : [],
            F([O, ...wedge], 'c', {w: 0}),
            L(path, {c: 'a', w: 2.4}),
            A(O, pol(p, a), {c: 'muted', w: 1.4}),
            A(pol(p, a), z, {c: 'muted', w: 1.4}),
            D([foc, 0], '', {open: 1, r: 3.5}),
            D([-foc, 0], '', {open: 1, r: 3.5}),
            D(O, 'centre of force', {r: 5, c: 'b', at: [0, 1]}),
            D(z, 'z', {r: 5}),
          ]),
          P('Force proportional to 1/distance²', [-H * 0.75, H * 1.1], [-H * 0.92, H * 0.92], [
            F([O, ...wedge.map((v) => mul(v, v))], 'c', {w: 0}),
            L(C.sample(sq, 0, Math.PI, 160), {c: 'a', w: 2.4}),
            q > 0.01 ? D([4 * p * q, 0], 'other focus', {open: 1, r: 3.5, at: [0, 1]}) : [],
            D(O, 'centre of force', {r: 5, c: 'b', at: [0, 1]}),
            D(mul(z, z), 'z²', {r: 5}),
          ]),
        ],
        stats: [['semi-axes on the left', `${f(p + q)} and ${f(p - q)}`], ['foci on the left', `±${f(foc)}`], ['semi-axes on the right', `${f(p * p + q * q)} and ${f(p * p - q * q)}`], ['foci on the right', `0 and ${f(4 * p * q)}`]],
        note: 'The left orbit belongs to a spring and the right one to a planet. The planet makes two laps for each lap on the left. (Its true speed is different: only the shape is carried over.)',
      };
    },
  },

  dualForces: {
    title: 'Every power-law force has a partner',
    subtitle: 'Orbits for the force rᴬ become orbits for a different power law under z ↦ zᵐ',
    fig: '5.24',
    formula: '$(A+3)(\\tilde A+3)=4,\\qquad m=\\dfrac{A+3}2$',
    params: [
      S('A', 'power A of the force', -2, 2, 0.1, 1, 'A = 1 is a spring and A = −2 is gravity.'),
      S('v', 'launch speed', 0.4, 1.15, 0.01, 0.7, 'Launched sideways from (1, 0).'),
      S('s', 'time', 0, 1, 0.002, 0.35, '', {loop: true, ms: 9000}),
    ],
    compute({A: p, v, s}) {
      const force = (z) => scale(z, -(Math.max(abs(z), 1e-3) ** (p - 1)));
      const n = 2400;
      const dt = 14 / n;
      let z = [1, 0];
      let u = [0, v];
      const path = [z];
      const vel = [u];
      for (let k = 0; k < n; k++) { // velocity Verlet
        const a0 = force(z);
        const z1 = add(z, scale(u, dt), scale(a0, (dt * dt) / 2));
        u = add(u, scale(add(a0, force(z1)), dt / 2));
        z = z1;
        path.push(z);
        vel.push(u);
      }
      const m = (p + 3) / 2;
      const ang = C.unwrap(path);
      const dual = path.map((q, k) => pol(abs(q) ** m, ang[k] * m));
      const i = Math.round(s * n);
      const q = path[i];
      const Fv = force(q);
      const T1 = unit(vel[i]);
      const FN1 = cross(T1, Fv);
      const kap = FN1 / dot(vel[i], vel[i]);
      const sz = 0.45;
      return {
        panels: [
          PO(`Orbit for force r^(${f(p, 1)})`, 1.35, [
            L(path.filter((_, k) => k % 4 === 0), {c: 'muted', w: 0.9}),
            L(path.slice(0, i + 1).filter((_, k) => k % 3 === 0), {c: 'a', w: 2.2}),
            Math.abs(kap) > 0.3 ? osculating(q, T1, kap) : [],
            A(q, add(q, scale(unit(Fv), sz)), {c: 'b', w: 2.6, label: 'F'}),
            A(q, add(q, scale(T1, sz)), {c: 'c', w: 2.2, label: 'v'}),
            D(O, '', {c: 'b', r: 5}),
            D(q, '', {r: 4}),
          ]),
          PO(`Image under z ↦ z^(${f(m, 2)}): force r^(${f(4 / (p + 3) - 3, 2)})`, 1.35, [
            L(dual.filter((_, k) => k % 4 === 0), {c: 'muted', w: 0.9}),
            L(dual.slice(0, i + 1).filter((_, k) => k % 3 === 0), {c: 'd', w: 2.2}),
            D(O, '', {c: 'b', r: 5}),
            D(dual[i], '', {r: 4}),
          ]),
        ],
        stats: [['A', f(p, 1)], ['partner Ã', f(4 / (p + 3) - 3, 2)], ['m', f(m, 2)], ['curvature F_N/v²', f(Math.abs(kap))]],
        note: 'The component of F across the motion bends the orbit: curvature = F_N/v², and the dashed circle has that curvature. With A = 1 you get the spring and gravity pair; A = −1 is its own partner.',
      };
    },
  },

  continuationDiscs: {
    title: 'The same function, from a different centre',
    subtitle: 'Re-expand 1/(1 − z) about a point k and the disc of convergence changes',
    fig: '5.25',
    formula: '$\\dfrac1{1-z}=\\sum_{n\\ge0}\\dfrac{(z-k)^n}{(1-k)^{n+1}},\\qquad|z-k|<|1-k|$',
    params: [
      S('x', 'Re k', -1.5, 0.6, 0.01, -1),
      S('y', 'Im k', -1.2, 1.2, 0.01, 0),
      S('n', 'terms used', 1, 60, 1, 30, '', {ms: 6000}),
      S('q', 'test point (real)', -2.4, 0.9, 0.02, -1.5, 'Outside the first disc but perhaps inside the second.'),
    ],
    compute({x, y, n, q}) {
      const k = [x, y];
      const R = abs(sub(ONE, k));
      const go = (z) => sdiv(ONE, sub(ONE, z));
      const partial = (c, N) => {
        const ratio = div(sub([q, 0], c), sub(ONE, c));
        return C.range(N - 1).reduce((s) => add(ONE, mul(ratio, s)), ONE).map((_, i, a) => div(a, sub(ONE, c))[i]);
      };
      const show = (v) => (abs(v) > 1e4 ? 'blows up' : fz(v, 3));
      const disc = (c, r, col) => {
        const web = [0.33, 0.66].map((s) => arc(c, r * s, 0, TAU, 90));
        const rays = C.range(12).map((j) => C.sample((s) => add(c, pol(s * r, (TAU * j) / 12 + 0.13)), 0, 0.97, 40));
        return {web: [...web, ...rays], rim: arc(c, r, 0.02, TAU - 0.02, 200), col};
      };
      const both = [disc(O, 1, 'a'), disc(k, R, 'b')];
      const scene = (g, lim) => both.map((b) => [b.web.map((l) => curves(l.map(g), {c: b.col, w: 0.8}, lim)), curves(b.rim.map(g), {c: b.col, w: 2.4}, lim)]);
      return {
        panels: [
          PO('Two discs of convergence', 2.9, [scene((z) => z, 20), D(ONE, 'singularity', {c: 'd', r: 5, at: [0.2, -1]}), D(O, '0', {c: 'a', r: 3}), D(k, 'k', {c: 'b', r: 3}), D([q, 0], '', {open: 1})]),
          P('Their images under 1/(1 − z)', [-0.6, 3], [-1.8, 1.8], [scene(go, 12), D(go([q, 0]), '', {open: 1})]),
        ],
        stats: [['radius about k', f(R)], [`first ${n} terms about 0`, show(partial(O, n))], [`first ${n} terms about k`, show(partial(k, n))], ['1/(1 − z)', f(1 / (1 - q), 3)]],
        note: 'Where the discs overlap the two series agree. Each one is cut short by the same singularity at 1, but from its own centre. Together they cover more of the plane than either one alone.',
      };
    },
  },

  chainOfDiscs: {
    title: 'Continuation depends on the road taken',
    subtitle: 'Carry log z from 1 to −1 through a chain of discs, above or below 0',
    fig: '5.26 and 5.27',
    formula: '$\\log(-1)=+i\\pi\\;\\text{ by the upper road,}\\qquad-i\\pi\\;\\text{ by the lower road}$',
    params: [
      S('s', 'journey', 0, 1, 0.005, 0.7, '', {ms: 6000}),
      {key: 'd', label: 'road', default: 1, options: [{value: 1, label: 'above 0'}, {value: -1, label: 'below 0'}]},
      S('n', 'discs in the chain', 3, 8, 1, 5),
    ],
    compute({s, d, n}) {
      const path = (t) => pol(1 + 0.25 * Math.sin(Math.PI * t), d * Math.PI * t);
      const lg = (t) => [Math.log(1 + 0.25 * Math.sin(Math.PI * t)), d * Math.PI * t];
      const ks = C.range(n + 1).map((j) => j / n);
      const used = ks.filter((k) => k <= s + 1e-9);
      const disc = (k) => arc(path(k), 0.72, 0, TAU, 80);
      // log on the disc about path(k), continued from the value at its centre
      const on = (k) => (z) => add(lg(k), C.log(div(z, path(k))));
      return {
        panels: [
          PO('z-plane', 2.4, [
            ks.map((k) => L(disc(k), {c: 'muted', dash: 1, w: 0.9})),
            used.map((k, j) => F(disc(k), 'abcd'[j % 4], {fo: 0.14})),
            L(C.sample(path, 0, s, 80), {w: 2.4}),
            D(O, 'singularity', {c: 'd', r: 5, at: [0, 1]}),
            D(ONE, '1', {r: 3}),
            D([-1, 0], '−1', {open: 1}),
            D(path(s), '', {}),
          ]),
          P('Values of log z', [-4, 4], [-4, 4], [
            used.map((k, j) => F(disc(k).map(on(k)), 'abcd'[j % 4], {fo: 0.14})),
            L(C.sample(lg, 0, s, 80), {w: 2.4}),
            D([0, Math.PI], 'iπ', {open: 1, at: [1, -0.4]}),
            D([0, -Math.PI], '−iπ', {open: 1, at: [1, 0.4]}),
            D(lg(s), '', {}),
          ]),
        ],
        stats: [['z', fz(path(s))], ['log z', fz(lg(s))], ['on arrival at −1', d > 0 ? 'iπ' : '−iπ']],
        note: 'Each disc fixes the function on the next, because they overlap. The two roads enclose the singularity at 0, and that is why they disagree.',
      };
    },
  },

  schwarzReflection: {
    title: 'Continuation by reflection',
    subtitle: 'If f is real on the real axis, its values below are the mirror image of its values above',
    fig: '5.28 and 5.29',
    formula: '$f^*(z)\\equiv\\overline{f(\\bar z)}$',
    params: [
      {key: 'k', label: 'function f', default: 1, options: fnOptions.filter((o) => o.value !== 2)},
      S('x', 'move the region', -0.6, 0.6, 0.01, 0),
      S('y', 'point a: height', 0.05, 0.85, 0.01, 0.4),
    ],
    compute({k, x, y}) {
      const fn = FN[k];
      const edge = C.sample((s) => [x + s, 0], 0.3, 1.5, 30);
      const top = C.sample((s) => [x + 0.9 + 0.6 * Math.cos(s) * (1 + 0.15 * Math.sin(3 * s)), 0.95 * Math.sin(s) * (1 + 0.2 * Math.cos(2 * s))], 0, Math.PI, 60);
      const up = [...edge, ...top];
      const down = up.map(conj);
      const a = [x + 0.95, y];
      const h = 0.11;
      const scene = (g) => [
        F(up.map(g), 'a', {fo: 0.3}),
        F(down.map(g), 'b', {fo: 0.15, dash: 1}),
        L(edge.map(g), {w: 4}),
        F(arc([x + 0.7, 0], h, 0, Math.PI).map(g), 'ink', {fo: 0.8}),
        F(arc([x + 0.7, 0], h, 0, -Math.PI).map(g), 'ink', {fo: 0.15}),
        L([g(a), g(conj(a))], {c: 'muted', dash: 1, w: 1}),
        D(g(a), '', {c: 'a'}),
        D(g(conj(a)), '', {c: 'b'}),
      ];
      return {
        panels: [P('Region P (blue) and its reflection', ...fit([...up, ...down], 1.1), scene((z) => z)), P('Their images', ...fit([...up, ...down].map(fn.go), 1), scene(fn.go))],
        stats: [['f(a)', fz(fn.go(a))], ['f(ā)', fz(fn.go(conj(a)))]],
        note: 'f* reflects, applies f, and reflects back. Two reversals of angle cancel, so f* is analytic. If f is real on the edge the two halves fit together into one analytic function.',
      };
    },
  },

  ellipseReflection: {
    title: 'Reflection in a curve',
    subtitle: 'Schwarz’s idea turns any smooth analytic curve into a mirror',
    fig: '5.30 and 5.31',
    formula: '$z\\mapsto\\tilde z=\\overline{\\mathcal S_K(z)},\\qquad\\mathcal S_K(z)=\\bar z\\;\\text{ on the curve }K$',
    params: [
      S('q', 'flatness of the ellipse', 0, 0.4, 0.01, 0.3, '0 gives a circle and ordinary inversion.'),
      S('x', 'slide the grid', -1.4, 1.4, 0.01, 0),
      S('h', 'height of the grid', 0.1, 0.6, 0.01, 0.4),
    ],
    compute({q, x, h}) {
      const p = 1.3;
      const J = (s) => add(scale(s, p), sdiv([q, 0], s)); // sends the unit circle to the ellipse
      const inv = (z) => {
        if (q < 1e-6) return scale(z, 1 / p);
        const r = C.sqrt(sub(mul(z, z), [4 * p * q, 0]));
        const [s1, s2] = [add(z, r), sub(z, r)].map((v) => scale(v, 1 / (2 * p)));
        return abs(s1) > abs(s2) ? s1 : s2;
      };
      const refl = (z) => J(sdiv(ONE, conj(inv(z))));
      const b = p - q;
      const n = 12;
      const [x0, x1, y0, y1] = [x - 1.2, x + 1.2, b, b + h];
      const m = Math.max(1, Math.round((h * n) / 2.4));
      const grid = [
        ...C.range(n + 1).map((k) => C.sample((s) => [x0 + (2.4 * k) / n, s], y0, y1, 20)),
        ...C.range(m + 1).map((k) => C.sample((s) => [s, y0 + (h * k) / m], x0, x1, 60)),
      ];
      const cell = polygon([[8, m - 1], [9, m - 1], [9, m], [8, m]].map(([i, j]) => [x0 + (2.4 * i) / n, y0 + (h * j) / m]), 8);
      return {
        panels: [P('Grid (blue) and its reflection (orange)', [-2.6, 2.6], [-1.9, 2.1], [
          L(C.sample((t) => J(pol(1, t)), 0, TAU, 160), {w: 2.6}),
          grid.map((l) => L(l, {c: 'a', w: 1})),
          grid.map((l) => L(l.map(refl), {c: 'b', w: 1})),
          F(cell, 'a', {fo: 0.8}),
          F(cell.map(refl), 'b', {fo: 0.8}),
          q > 0.005 ? [1, -1].map((s) => D([s * 2 * Math.sqrt(p * q), 0], '', {open: 1, r: 3})) : [],
        ])],
        stats: [['semi-axes', `${f(p + q)} and ${f(p - q)}`], ['foci', `±${f(2 * Math.sqrt(p * q))}`]],
        note: 'Close to the curve this looks like an ordinary mirror. Further in, the mirror world bends, and it cannot be continued beyond the foci (open dots).',
      };
    },
  },
};

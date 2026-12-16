import * as C from './cx';
import {L, A, D, T, F, CIR, ANG, P, PO, arc, S, DEG, camera, graph, fit} from './draw';
import {FN, fnOptions} from './funcs';
import {curves, polygon, globe, onSphere, spot, toSphere, v3, dot, cross, unit} from './geom';

const {add, sub, mul, scale, conj, abs, arg, pol, rad, f, fz, fdeg, TAU, O} = C;
const wrap = (t) => Math.atan2(Math.sin(t), Math.cos(t));

/** A letter T inside the unit square, as a closed outline. */
const TEE = [[0.4, 0], [0.6, 0], [0.6, 0.6], [1, 0.6], [1, 0.85], [0, 0.85], [0, 0.6], [0.4, 0.6]];

/** Chapter 4 (the amplitwist). */
export const CH4_AMPLITWIST = {
  conformalSquares: {
    title: 'Squares go to squares',
    subtitle: 'The map z ↦ z² bends the grid, but every small tile stays square',
    fig: '4.1 and 4.2',
    formula: '$z\\mapsto z^2$',
    params: [
      {key: 'm', label: 'grid', default: 0, options: [{value: 0, label: 'Polar in z'}, {value: 1, label: 'Square in w'}]},
      S('n', 'number of tiles', 3, 14, 1, 8, 'Smaller tiles come closer to perfect squares.'),
      S('p', 'slide the T', 0, 1, 0.01, 0.45),
    ],
    compute({m, n, p}) {
      // `to` maps grid coordinates (u, v) to z; squaring then gives w.
      const W = rad(58);
      const step = W / n;
      const to = m === 0 ? ([u, v]) => C.exp([u * step, v * step]) : ([u, v]) => C.sqrt([((u - n / 2) * 4) / n + 0.0001, (v * 4) / n + 1e-5]);
      const [nu, nv] = m === 0 ? [n, n] : [n + Math.round(n / 4), n];
      const lines = [
        ...C.range(nu + 1).map((u) => ({c: 'b', pts: C.sample((v) => to([u, v]), 0, nv, 60)})),
        ...C.range(nv + 1).map((v) => ({c: 'a', pts: C.sample((u) => to([u, v]), 0, nu, 60)})),
      ];
      const at = [Math.floor(p * (nu - 2)), Math.floor(p * (nv - 2))];
      const tee = polygon(TEE.map(([x, y]) => [at[0] + 2 * x, at[1] + 2 * y]), 6).map(to);
      const sq = (z) => mul(z, z);
      const cell = [[0, 0], [1, 0], [1, 1], [0, 1]].map(([x, y]) => to([at[0] + x, at[1] + y])).map(sq);
      const sides = [abs(sub(cell[1], cell[0])), abs(sub(cell[3], cell[0]))];
      const panel = (title, g) => P(title, ...fit([...lines.flatMap((l) => l.pts.map(g)), O], 1, 1.12), [
        m === 0 ? CIR(O, 1, {w: 1}) : [],
        lines.map((l) => L(l.pts.map(g), {c: l.c, w: 1.1})),
        F(tee.map(g), 'ink', {fo: 0.8}),
        D(O, '0', {at: [-1, 1], r: 3}),
      ]);
      return {
        panels: [panel('z-plane', (z) => z), panel('w-plane, w = z²', sq)],
        stats: [['angle at 0', m === 0 ? '58° → 116°' : '90° → 180°'], ['sides of one image tile', `${f(sides[0], 3)} × ${f(sides[1], 3)}`], ['ratio', f(sides[0] / sides[1], 3)]],
        note: 'Orange and blue curves cross at right angles on both sides. The only exception is the point 0, where angles double.',
      };
    },
  },

  angleCarry: {
    title: 'A conformal map keeps every angle',
    subtitle: 'Two curves cross at q; follow the angle between them',
    fig: '4.3 and 4.15',
    formula: '$\\angle\\,(\\text{curves at }q)=\\angle\\,(\\text{images at }f(q))$',
    params: [
      {key: 'k', label: 'function f', default: 1, options: fnOptions},
      S('h', 'angle φ', 10, 170, 1, 60, '', {unit: '°'}),
      S('s', 'size of the triangle', 0.05, 1.2, 0.01, 0.7, 'Shrink it: its image straightens into a similar triangle.'),
      S('t', 'turn the triangle', 0, 360, 1, 20, '', DEG),
    ],
    compute({k, h, s, t}) {
      const fn = FN[k];
      const q = fn.at;
      const corner = [q, add(q, pol(s, rad(t))), add(q, pol(s * 0.85, rad(t + h)))];
      const tri = polygon(corner, 30);
      const img = tri.map(fn.go);
      const ray = (a) => C.sample((x) => add(q, pol(x, a)), -0.35, Math.max(0.5, s * 1.25), 60);
      const d = fn.d(q);
      const angles = corner.map((z, i) => {
        const [u, v] = [sub(corner[(i + 1) % 3], z), sub(corner[(i + 2) % 3], z)];
        return Math.abs(wrap(arg(v) - arg(u)));
      });
      const ic = corner.map(fn.go);
      const straight = ic.map((z, i) => Math.abs(wrap(arg(sub(ic[(i + 2) % 3], z)) - arg(sub(ic[(i + 1) % 3], z)))));
      const a0 = rad(t) + arg(d);
      return {
        panels: [
          P('z-plane', ...fit([...tri, ...ray(rad(t)), ...ray(rad(t + h))], 0.5), [
            L(ray(rad(t)), {c: 'a', w: 1.4}),
            L(ray(rad(t + h)), {c: 'b', w: 1.4}),
            F(tri, 'c', {w: 2}),
            ANG(q, rad(t), rad(t + h), 0.2 * Math.max(0.6, s), 'φ', {c: 'd'}),
            D(q, 'q', {at: [-1, 1]}),
          ]),
          P('w-plane', ...fit([...img, ...ray(rad(t)).map(fn.go), ...ray(rad(t + h)).map(fn.go)], 0.3), [
            L(ray(rad(t)).map(fn.go), {c: 'a', w: 1.4}),
            L(ray(rad(t + h)).map(fn.go), {c: 'b', w: 1.4}),
            F(img, 'c', {w: 2}),
            ANG(fn.go(q), a0, a0 + rad(h), 0.2 * Math.max(0.6, s) * abs(d), 'φ', {c: 'd'}),
            D(fn.go(q), 'Q', {at: [-1, 1]}),
          ]),
        ],
        stats: [['angles of the triangle', angles.map((x) => fdeg(x)).join(', ')], ['straight-line angles of its image', straight.map((x) => fdeg(x, 1)).join(', ')]],
        note: 'The curved image has exactly the same three corner angles. As it shrinks its sides straighten, so it becomes similar to the original: all its sides are stretched by one common factor.',
      };
    },
  },

  linearEllipse: {
    title: 'What a general map does close up',
    subtitle: 'A tiny circle becomes a tiny ellipse; only special maps give a circle',
    fig: '4.4, 4.9, 4.14 and 4.18',
    formula: '$J=\\begin{pmatrix}\\partial_xu&\\partial_yu\\\\\\partial_xv&\\partial_yv\\end{pmatrix}=\\text{stretch, perpendicular stretch, twist}$',
    params: [
      S('a', '∂u/∂x', -1.5, 1.5, 0.05, 1.3),
      S('b', '∂u/∂y', -1.5, 1.5, 0.05, 0.4),
      S('c', '∂v/∂x', -1.5, 1.5, 0.05, 0.3),
      S('d', '∂v/∂y', -1.5, 1.5, 0.05, 0.8),
      S('m', 'make it analytic', 0, 1, 0.01, 0, 'Blend towards ∂u/∂x = ∂v/∂y and ∂v/∂x = −∂u/∂y.', {ms: 4000}),
    ],
    compute(v) {
      const {m} = v;
      const [p, q] = [(v.a + v.d) / 2, (v.c - v.b) / 2];
      const [a, b, c, d] = [C.lerp([v.a, 0], [p, 0], m)[0], C.lerp([v.b, 0], [-q, 0], m)[0], C.lerp([v.c, 0], [q, 0], m)[0], C.lerp([v.d, 0], [p, 0], m)[0]];
      const J = ([x, y]) => [a * x + b * y, c * x + d * y];
      // J z = αz + βz̄, so the stretches are |α| ± |β| and the axes sit at half the angle between them.
      const al = [(a + d) / 2, (c - b) / 2];
      const be = [(a - d) / 2, (c + b) / 2];
      const t0 = abs(al) > 1e-9 && abs(be) > 1e-9 ? (arg(be) - arg(al)) / 2 : 0;
      const ax = [pol(1, t0), pol(1, t0 + Math.PI / 2)];
      const big = abs(al) + abs(be);
      const small = Math.abs(abs(al) - abs(be));
      const spokes = [0.3, 1.1, 2.4].map((s) => pol(1, s));
      const ring = arc(O, 1, 0, TAU);
      const h = Math.max(1.5, big * 1.15);
      const col = ['a', 'c', 'd'];
      const scene = (g, lab) => [
        F(ring.map(g), 'muted', {fo: 0.12, w: 1.8}),
        ax.map((u) => L([g(scale(u, -1)), g(u)], {c: 'b', w: 1.6, dash: 1})),
        spokes.map((u, i) => A(O, g(u), {c: col[i]})),
        D(O, lab, {at: [-1, 1], r: 3}),
      ];
      const round = big - small < 0.005;
      return {
        panels: [PO('Infinitesimal circle at z', h, scene((z) => z, 'z')), PO('Its image at f(z)', h, scene(J, 'f(z)'))],
        stats: [['largest stretch', f(big)], ['smallest stretch', f(small)], ['area factor = det J', f(a * d - b * c)], ['local effect', round && big > 0.005 ? 'an amplitwist' : 'not an amplitwist']],
        note: round
          ? 'All directions are stretched equally and turned through the same angle. This is the analytic case.'
          : 'The dashed orange diameters are perpendicular before and after. They are the directions of greatest and least stretch.',
      };
    },
  },

  amplitwist: {
    title: 'The amplitwist',
    subtitle: 'Every small arrow at z is enlarged by one factor and turned through one angle',
    fig: '4.5, 4.8 and 4.10',
    formula: '$f^{\\prime}(z)=(\\text{amplification})\\,e^{i\\,(\\text{twist})}$',
    params: [
      {key: 'k', label: 'function f', default: 0, options: fnOptions},
      S('x', 'Re z', -1.5, 1.5, 0.02, 0.9),
      S('y', 'Im z', -1.5, 1.5, 0.02, 0.6),
      S('e', 'size of the circle', 0.04, 0.5, 0.01, 0.25, 'Shrink it: the true image (orange) settles onto the ideal one (dashed).'),
    ],
    compute({k, x, y, e}) {
      const fn = FN[k];
      const z = k === 2 && Math.hypot(x, y) < 0.06 ? [0.06, 0] : [x, y];
      const w = fn.go(z);
      const d = fn.d(z);
      const ring = arc(O, e, 0, TAU);
      const spokes = [0, 1, 2].map((i) => pol(e, (TAU * i) / 3));
      const col = ['a', 'c', 'd'];
      const R = Math.max(e * abs(d), 0.08);
      const real = ring.map((u) => fn.go(add(z, u))).filter((p) => abs(sub(p, w)) < 30);
      return {
        panels: [
          P('Near z', ...fit([O, z, ...ring.map((u) => add(z, u))], 0.7), [
            L([O, z], {c: 'muted', dash: 1, w: 1}),
            F(ring.map((u) => add(z, u)), 'a', {fo: 0.12}),
            spokes.map((u, i) => A(z, add(z, u), {c: col[i]})),
            D(z, 'z', {r: 3}),
          ]),
          P('Near f(z)', ...fit([w, add(w, [2.2 * R, 2.2 * R]), sub(w, [2.2 * R, 2.2 * R])], 0.35), [
            L(real, {c: 'b', closed: true, w: 2}),
            L(arc(w, e * abs(d), 0, TAU), {c: 'muted', dash: 1}),
            spokes.map((u, i) => [A(w, add(w, u), {c: col[i], o: 0.3}), A(w, add(w, mul(d, u)), {c: col[i]})]),
            abs(d) > 0.02 ? ANG(w, 0, arg(d), R * 0.55, 'twist', {c: 'ink'}) : [],
            D(w, '', {r: 3}),
          ]),
        ],
        stats: [['z', fz(z)], ['f′(z)', fz(d)], ['amplification |f′|', f(abs(d))], ['twist arg f′', fdeg(arg(d))]],
        note: abs(d) < 0.02 ? 'f′ = 0 here: a critical point. The circle is crushed far more than usual, and the twist has no meaning.' : 'The pale arrows are the originals, carried over without change. The bold ones have been amplified and twisted.',
      };
    },
  },

  realDerivative: {
    title: 'The real derivative, seen as an amplitwist',
    subtitle: 'Forget the slope: ask how the map stretches a tiny arrow on the line',
    fig: '4.6, 4.7 and 4.17',
    formula: '$df=f^{\\prime}(x)\\,dx,\\qquad f(x)=\\tfrac12x^3-\\tfrac32x+2.2$',
    params: [
      S('x', 'x', -1.6, 2, 0.01, 1.4, 'At x = ±1 the arrow is crushed to nothing.'),
      S('e', 'dx', 0.02, 0.5, 0.01, 0.3),
    ],
    compute({x, e}) {
      const g = (s) => 0.5 * s ** 3 - 1.5 * s + 2.2;
      const y = g(x);
      const d = 1.5 * x * x - 1.5;
      return {
        panels: [
          P('Graph: f′ is a slope', [-2.2, 2.8], [-0.5, 4.5], [
            graph(g, -2.2, 2.4, {c: 'ink', w: 2}),
            L([[x, 0], [x, y], [0, y]], {c: 'muted', dash: 1, w: 1}),
            L([[x + e, 0], [x + e, g(x + e)], [0, g(x + e)]], {c: 'muted', dash: 1, w: 1}),
            A([x, 0], [x + e, 0], {c: 'a', w: 3}),
            A([0, y], [0, g(x + e)], {c: 'b', w: 3}),
            L([[x - 1, y - d], [x + 1, y + d]], {c: 'c', w: 1.2}),
            D([x, y], '', {r: 3.5}),
          ]),
          P('Mapping: f′ is an amplitwist', [-2.2, 4.8], [-1.8, 3.2], [
            L([[-9, 2], [9, 2]], {w: 1.2}),
            L([[-9, 0], [9, 0]], {w: 1.2}),
            L([[x, 2], [y, 0]], {c: 'muted', dash: 1, w: 1}),
            L([[x + e, 2], [g(x + e), 0]], {c: 'muted', dash: 1, w: 1}),
            A([x, 2], [x + e, 2], {c: 'a', w: 3}),
            A([y, 0], [y + e * d, 0], {c: 'b', w: 3}),
            D([x, 2], 'x', {at: [0, -1], r: 3}),
            D([y, 0], 'f(x)', {at: [0, 1], r: 3}),
            d < -0.05 ? ANG([y, 0], 0, Math.PI, 0.5, 'rotate π', {c: 'd'}) : [],
          ], {axes: false}),
        ],
        stats: [['f′(x)', f(d)], ['amplification', f(Math.abs(d))], ['twist', Math.abs(d) < 0.01 ? 'none' : d > 0 ? '0' : 'π'], ['true df', f(g(x + e) - y, 3)], ['f′ dx', f(d * e, 3)]],
        note: 'On the real line there are just two possible twists, 0 and π, and they appear as the sign of f′. In the plane every angle is possible.',
      };
    },
  },

  blobMap: {
    title: 'Big circle to strange shape, tiny circle to tiny circle',
    subtitle: 'The same analytic map, looked at on three scales',
    fig: '4.11',
    formula: '$f(z)=z+0.18z^2+0.1iz^3+0.05z^4$',
    params: [
      S('r', 'radius of the inner circle', 0.05, 1.2, 0.01, 0.35, 'Watch the shape get rounder as it shrinks.'),
      S('x', 'move the centre: x', -0.6, 0.6, 0.01, 0.2),
      S('y', 'move the centre: y', -0.6, 0.6, 0.01, 0.3),
    ],
    compute({r, x, y}) {
      const go = (z) => add(z, scale(C.ipow(z, 2), 0.18), mul([0, 0.1], C.ipow(z, 3)), scale(C.ipow(z, 4), 0.05));
      const c = [x, y];
      const w = go(c);
      const ring = (s, o = O) => arc(o, s, 0, TAU, 160);
      const rs = ring(r, c).map((z) => abs(sub(go(z), w)));
      const scene = (g) => [
        F(ring(1.4).map(g), 'a', {fo: 0.1, w: 2.2}),
        [0.5, 1].map((s) => L(ring(s).map(g), {c: 'a', dash: 1, w: 1})),
        C.range(12).map((k) => L(C.sample((s) => g(pol(s, (TAU * k) / 12)), 0, 1.4, 40), {c: 'muted', w: 0.8})),
        F(ring(r, c).map(g), 'b', {w: 2.2}),
        C.range(3).map((k) => A(g(c), g(add(c, pol(r, (TAU * k) / 3))), {c: 'b', w: 1.4})),
      ];
      return {
        panels: [PO('z-plane', 2.2, scene((z) => z)), PO('w-plane', 2.2, scene(go))],
        stats: [['longest ÷ shortest radius of the image', f(Math.max(...rs) / Math.min(...rs), 3)], ['perfect circle', '1']],
        note: 'The ratio tends to 1 as the radius tends to 0, wherever you place the centre.',
      };
    },
  },

  simpleTwists: {
    title: 'Amplitwists you can read off',
    subtitle: 'Translation, multiplication by a constant, and conjugation',
    fig: '4.12 and 4.13',
    formula: '$(z+c)^{\\prime}=1,\\qquad(Az)^{\\prime}=A,\\qquad(\\bar z)^{\\prime}\\text{ does not exist}$',
    params: [
      {key: 'k', label: 'mapping', default: 1, options: [{value: 0, label: 'z + c'}, {value: 1, label: 'Az'}, {value: 2, label: 'conjugate'}]},
      S('p', 'direction of the arrow', 0, 360, 1, 30, '', DEG),
      S('a', '|A|', 0.4, 2, 0.01, 1.5, 'Used by Az only.'),
      S('t', 'arg A', 0, 180, 1, 70, 'Used by Az only.', {unit: '°'}),
    ],
    compute({k, p, a, t}) {
      const z = [1.2, 0.7];
      const e = pol(0.7, rad(p));
      const Am = pol(a, rad(t));
      const go = [(q) => add(q, [-2.4, 0.6]), (q) => mul(Am, q), conj][k];
      const turn = wrap(arg(sub(go(add(z, e)), go(z))) - rad(p));
      const w = go(z);
      return {
        panels: [PO('z-plane and w-plane drawn together', 3, [
          k === 1 ? [L([O, z], {c: 'muted', dash: 1, w: 1}), L([O, w], {c: 'muted', dash: 1, w: 1})] : L([z, w], {c: 'muted', dash: 1, w: 1}),
          F(arc(z, 0.7, 0, TAU), 'a', {fo: 0.1, w: 1}),
          F(arc(z, 0.7, 0, TAU).map(go), 'b', {fo: 0.1, w: 1}),
          A(z, add(z, e), {c: 'a', w: 3}),
          A(w, add(w, e), {c: 'muted', o: 0.6}),
          A(w, go(add(z, e)), {c: 'b', w: 3}),
          Math.abs(turn) > 0.03 ? ANG(w, rad(p), rad(p) + turn, 0.45, '', {c: 'd'}) : [],
          D(z, 'z', {r: 3}),
          D(w, ['z + c', 'Az', 'z̄'][k], {r: 3}),
        ])],
        stats: [['amplification', f(k === 1 ? a : 1)], ['angle this arrow turns through', fdeg(turn)], ['same for every arrow?', k === 2 ? 'no: it is −2φ' : 'yes']],
        note: k === 2
          ? 'Turn the arrow: the rotation it needs changes with its direction. No single twist works, so conjugation has no complex derivative anywhere.'
          : 'Turn the arrow: the rotation stays the same. That common rotation is the twist.',
      };
    },
  },

  sphereAngles: {
    title: 'Conformal on the plane means conformal on the sphere',
    subtitle: 'Follow two curves from sphere to plane, through f, and back up to a sphere',
    fig: '4.16',
    formula: '$\\Sigma\\xrightarrow{\\text{stereographic}}\\mathbb C\\xrightarrow{\\;f\\;}\\mathbb C\\xrightarrow{\\text{stereographic}}\\Sigma$',
    params: [
      {key: 'k', label: 'function f', default: 2, options: fnOptions},
      S('h', 'angle φ', 10, 170, 1, 55, '', {unit: '°'}),
      S('t', 'turn the pair', 0, 360, 1, 20, '', DEG),
      S('yaw', 'turn the view', 0, 360, 1, 265, '', DEG),
    ],
    compute({k, h, t, yaw}) {
      const fn = FN[k];
      const cam = camera(rad(yaw), rad(28));
      const p = fn.at;
      const dirs = [rad(t), rad(t + h)];
      const ray = (a) => C.sample((s) => add(p, pol(s, a)), -0.7, 0.7, 90);
      const angle = (g) => {
        const base = toSphere(g(p));
        const u = dirs.map((a) => v3.unit(v3.add(toSphere(g(add(p, pol(1e-5, a)))), v3.scale(base, -1))));
        return Math.acos(Math.max(-1, Math.min(1, v3.dot(...u))));
      };
      const scene = (g) => [
        globe(cam, {lat: 3, lon: 6}),
        dirs.map((a, i) => onSphere(cam, ray(a).map((z) => toSphere(g(z))), {c: 'ab'[i], w: 2.8})),
        spot(cam, toSphere(g(p)), '', {r: 4.5}),
        spot(cam, [0, 0, 1], '∞', {at: [0, -1], r: 3}),
      ];
      const id = (z) => z;
      return {
        panels: [PO('z-sphere', 1.25, scene(id), {axes: false}), PO('w-sphere', 1.25, scene(fn.go), {axes: false})],
        stats: [['angle on the z-sphere', fdeg(angle(id), 1)], ['angle on the w-sphere', fdeg(angle(fn.go), 1)]],
        note: 'Stereographic projection is conformal, so each of the three steps keeps the angle. This lets us ask whether a map is conformal even at ∞.',
      };
    },
  },

  crushing: {
    title: 'Critical points crush',
    subtitle: 'Near 0, zᵐ shrinks a small disc far more than any amplification could',
    formula: '$f(z)-f(p)\\approx c\\,(z-p)^m\\quad\\text{(critical point of order }m-1)$',
    params: [
      S('m', 'power m', 1, 5, 1, 2, 'm = 1 is an ordinary point.'),
      S('e', 'radius ε of the disc', 0.1, 1, 0.01, 0.6),
      S('h', 'angle between the two rays', 10, 120, 1, 40, '', {unit: '°'}),
    ],
    compute({m, e, h}) {
      const a = rad(h);
      const scene = (R, q) => [
        F(arc(O, R, 0, TAU), 'a', {fo: 0.15}),
        [0, a].map((s, i) => L([O, pol(1.3, s * q)], {c: 'bc'[i], w: 2.2})),
        ANG(O, 0, a * q, 0.35, q === 1 ? 'φ' : `${q}φ`, {c: 'd'}),
        D(O, '', {r: 3}),
      ];
      return {
        panels: [PO('Near the critical point', 1.25, scene(e, 1)), PO('Its image', 1.25, scene(e ** m, m))],
        stats: [['radius', `${f(e)} → ${f(e ** m, 3)}`], ['shrink factor', f(e ** (m - 1), 3)], ['angle', `${h}° → ${h * m}°`], ['preimages of each nearby point', f(m)]],
        note: m === 1 ? 'At an ordinary point the shrink factor settles to a nonzero constant and angles are kept.' : `The shrink factor itself tends to 0 with ε. Angles are multiplied by ${m}, and 0 is a branch point of the inverse.`,
      };
    },
  },
};

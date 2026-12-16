import * as C from './cx';
import {L, A, D, T, F, CIR, ANG, P, PO, arc, S, DEG, camera, surface} from './draw';

const {add, sub, mul, scale, abs, arg, pol, rad, f, fz, fdeg, TAU, O} = C;

const FUNCS = [
  {label: 'z²', go: (z) => mul(z, z), h: 5},
  {label: 'z³', go: (z) => C.ipow(z, 3), h: 8},
  {label: '1/z', go: (z) => C.div([1, 0], abs(z) < 1e-6 ? [1e-6, 0] : z), h: 3},
  {label: 'eᶻ', go: C.exp, h: 5},
  {label: 'cos z', go: C.cos, h: 4},
];

const VIEW = [
  S('yaw', 'turn the view', 0, 360, 1, 25, 'Rotate the surface about its vertical axis.', DEG),
];
const TILT = rad(28);

/** The base plane drawn as a tilted square with real and imaginary axes. */
const floor = (cam, h) => [
  F([cam.at(-h, -h, 0), cam.at(h, -h, 0), cam.at(h, h, 0), cam.at(-h, h, 0)], 'muted', {fo: 0.1, w: 0.8}),
  A(cam.at(-h, 0, 0), cam.at(h * 1.1, 0, 0), {c: 'muted', w: 1}),
  A(cam.at(0, -h, 0), cam.at(0, h * 1.1, 0), {c: 'muted', w: 1}),
  T(cam.at(h * 1.2, 0, 0), 'Re', {c: 'muted', size: 12}),
  T(cam.at(0, h * 1.2, 0), 'Im', {c: 'muted', size: 12}),
];

/** Both loops of |z² − 1| = k, as square roots of the circle w = 1 + k e^{iφ}. */
function cassinian(k) {
  const turn = C.sample((s) => add([1, 0], pol(k, s)), 0, TAU, 160);
  const args = C.unwrap(turn);
  const half = turn.map((w, i) => pol(Math.sqrt(abs(w)), args[i] / 2));
  return [half, half.map((z) => scale(z, -1))];
}

/** Chapter 2, sections 2.1–2.2 (mappings, modular surfaces, polynomials). */
export const CH2_MAPPINGS = {
  mapping: {
    title: 'A complex function moves the plane',
    subtitle: 'Choose f, slide the shapes about on the left, watch their images on the right',
    fig: '2.1',
    formula: '$w=f(z)=u(x,y)+i\\,v(x,y)$',
    params: [
      {key: 'k', label: 'function f', default: 0, options: FUNCS.map(({label}, value) => ({label, value}))},
      S('s', 'morph', 0, 1, 0.01, 1, '0 shows z itself, 1 shows f(z).', {ms: 4000}),
      S('x', 'move shapes: x', -1.5, 1.5, 0.02, 0.5),
      S('y', 'move shapes: y', -1.5, 1.5, 0.02, 0.4),
    ],
    compute({k, s, x, y}) {
      const fn = FUNCS[k];
      const c = [x, y];
      const sq = 0.7;
      const ks = [-1, -0.5, 0, 0.5, 1].map((q) => q * sq);
      const lines = ks.flatMap((q) => [
        {pts: C.sample((r) => add(c, [r, q]), -sq, sq, 40), c: 'a'},
        {pts: C.sample((r) => add(c, [q, r]), -sq, sq, 40), c: 'b'},
      ]);
      const disc = arc(add(c, [0.35, 0.35]), 0.22, 0, TAU, 60);
      const go = (z) => C.lerp(z, fn.go(z), s);
      const cut = (pts) => (pts.some((z) => abs(z) > 60) ? [] : pts);
      return {
        panels: [
          PO('z-plane', 3, [lines.map((l) => L(l.pts, {c: l.c, w: 1.4})), F(disc, 'c', {fo: 0.5}), D(c, 'z')]),
          PO('w-plane', fn.h, [lines.map((l) => L(l.pts.map(go), {c: l.c, w: 1.4})), F(cut(disc.map(go)), 'c', {fo: 0.5}), D(go(c), s > 0.99 ? 'w' : '')]),
        ],
        stats: [['z', fz(c)], ['w = f(z)', k === 2 && abs(c) < 1e-6 ? '∞' : fz(fn.go(c))]],
        note: 'Horizontal lines are blue and vertical lines are orange. Away from a few special points, small squares stay almost square.',
      };
    },
  },

  modularSurface: {
    title: 'The modular surface',
    subtitle: 'Plot the length |f(z)| as a height above each point z',
    fig: '2.2 and 2.3',
    formula: '$\\text{height above }z=|z^n|=|z|^n$',
    params: [
      S('n', 'power n', 1, 4, 1, 2, 'n = 1 is a cone and n = 2 is a paraboloid.'),
      S('t', 'arg z', 0, 360, 1, 20, 'Walk round a circle: the height never changes.', DEG),
      ...VIEW,
    ],
    compute({n, t, yaw}) {
      const cam = camera(rad(yaw), TILT);
      const R = 1.25;
      const z = pol(1, rad(t));
      const H = (r) => r ** n;
      const top = cam.at(z[0], z[1], 1);
      return {
        panels: [P(`Height |z|${['', '', '²', '³', '⁴'][n]}`, [-2.2, 2.2], [-1.1, 2.9], [
          floor(cam, 1.5),
          L(arc(O, 1, 0, TAU, 72).map((p) => cam.at(p[0], p[1], 0)), {c: 'muted', dash: 1, w: 1}),
          surface(cam, (r, a) => [r * Math.cos(a), r * Math.sin(a), H(r)], [0, R, 10], [0, TAU, 36], (a, b, h) => h / 2.4),
          L(arc(O, 1, 0, TAU, 72).map((p) => cam.at(p[0], p[1], 1)), {c: 'b', w: 2}),
          L([cam.at(z[0], z[1], 0), top], {c: 'b', w: 2.4}),
          D(cam.at(z[0], z[1], 0), 'z', {at: [0, 1]}),
          D(top, '|f(z)|', {c: 'b', at: [1, -0.4]}),
        ], {axes: false})],
        stats: [['|z|', '1'], ['height |z|ⁿ', '1'], ['arg f(z)', `${f((n * t) % 360)}°`]],
        note: 'The surface shows only half the story: it records |f(z)| and forgets the angle of f(z).',
      };
    },
  },

  powerMap: {
    title: 'The power mapping',
    subtitle: 'Angles at 0 are multiplied by n and distances are raised to the nth power',
    fig: '2.4',
    formula: '$z=re^{i\\theta}\\;\\mapsto\\;z^n=r^ne^{in\\theta}$',
    params: [
      S('n', 'power n', 2, 5, 1, 3, 'Positive integer power.'),
      S('w', 'sector width', 10, 120, 1, 45, 'Once the width passes 360°/n the image overlaps itself.', {unit: '°'}),
      S('r', 'r', 0.2, 1.25, 0.01, 1.1, 'Crossing r = 1 switches shrinking to stretching.'),
      S('q', 'θ, as a share of the sector', 0, 1, 0.01, 0.6),
    ],
    compute({n, w, r, q}) {
      const W = rad(w);
      const z = pol(r, W * q);
      const go = (p) => pol(abs(p) ** n, arg(p) * n);
      const R = 1.25;
      const rays = C.range(7).map((k) => [pol(0.001, (W * k) / 6), pol(R, (W * k) / 6)]);
      const rings = [0.25, 0.5, 0.75, 1, R];
      const h = R ** n * 1.12;
      return {
        panels: [
          PO('z-plane', 1.4, [
            F([O, ...arc(O, R, 0, W)], 'a', {fo: 0.12, w: 0}),
            rays.map((l) => L(l, {c: 'a', w: 1})),
            rings.map((s) => L(arc(O, s, 0, W), {c: 'b', w: s === 1 ? 2.4 : 1})),
            ANG(O, 0, W * q, 0.35, 'θ', {c: 'c'}),
            A(O, z),
            D(z, 'z'),
          ]),
          PO('w-plane, w = zⁿ', h, [
            F([O, ...arc(O, R ** n, 0, Math.min(W * n, TAU))], 'a', {fo: 0.12, w: 0}),
            rays.map((l) => L([O, go(l[1])], {c: 'a', w: 1})),
            rings.map((s) => L(arc(O, s ** n, 0, W * n), {c: 'b', w: s === 1 ? 2.4 : 1})),
            ANG(O, 0, W * q * n, 0.3 * h, 'nθ', {c: 'c'}),
            A(O, go(z)),
            D(go(z), 'zⁿ'),
          ]),
        ],
        stats: [['r → rⁿ', `${f(r)} → ${f(r ** n)}`], ['θ → nθ', `${f(w * q)}° → ${f(w * q * n)}°`], ['image sector', `${f(w * n)}°`]],
        note: w * n > 360 ? 'The image now covers some points more than once: the mapping is no longer one-to-one on this sector.' : 'The thick orange arc is the unit circle, which maps to itself.',
      };
    },
  },

  rootsTravel: {
    title: 'Why there are n different nth roots',
    subtitle: 'Send z once round its circle: zⁿ laps its own circle n times',
    fig: '2.5 and 2.6',
    formula: '$z^n=c=Re^{i\\phi}\\;\\Longleftrightarrow\\; z=\\sqrt[n]{R}\\,e^{i(\\phi+2\\pi k)/n}$',
    params: [
      S('s', 'journey of z', 0, 1, 0.005, 0.5, 'One full turn around the left circle.', {loop: true, ms: 9000}),
      S('n', 'n', 2, 7, 1, 3, 'Number of roots.'),
      S('p', 'φ = arg c', 0, 350, 1, 125, 'φ = 0 with R = 1 gives the roots of unity.', {unit: '°'}),
      S('R', 'R = |c|', 0.3, 2.5, 0.05, 1.5),
    ],
    compute({s, n, p, R}) {
      const r = R ** (1 / n);
      const a0 = rad(p) / n;
      const roots = C.range(n).map((k) => pol(r, a0 + (TAU * k) / n));
      const c = pol(R, rad(p));
      const z = pol(r, a0 + TAU * s);
      const legs = C.range(n).filter((k) => s * n > k).map((k) => ({k, from: k / n, to: Math.min(s, (k + 1) / n)}));
      const colour = (k) => 'abcd'[k % 4];
      return {
        panels: [
          PO('z-plane', Math.max(1.6, r * 1.35), [
            CIR(O, r, {dash: 1, w: 1}),
            L(roots, {closed: true, w: 1.6}),
            legs.map((l) => L(arc(O, r, a0 + TAU * l.from, a0 + TAU * l.to), {c: colour(l.k), w: 3})),
            roots.map((w, k) => D(w, `z_{${k}}`, {open: 1})),
            A(O, z, {w: 1.4}),
            D(z, ''),
          ]),
          PO('w-plane, w = zⁿ', R * 1.5, [
            // Each lap is drawn on a slightly larger circle so that laps stay visible.
            legs.map((l) => L(arc(O, R * (1 + 0.035 * l.k), rad(p) + TAU * n * l.from, rad(p) + TAU * n * l.to, 60), {c: colour(l.k), w: 2.4})),
            ANG(O, 0, rad(p), R * 0.3, 'φ', {c: 'c'}),
            L([O, c], {c: 'muted', dash: 1, w: 1}),
            A(O, C.ipow(z, n), {w: 1.4}),
            D(c, 'c', {open: 1}),
            D(C.ipow(z, n), ''),
          ]),
        ],
        stats: [['turn of z', fdeg(TAU * s)], ['turn of zⁿ', fdeg(TAU * s * n)], ['arrivals at c', f(Math.floor(s * n + 1e-9))], ['|root|', f(r, 3)]],
        note: 'Every completed lap on the right marks another corner of the regular n-gon on the left.',
      };
    },
  },

  cubicRoots: {
    title: 'The cubic, solved in one picture',
    subtitle: 'Add each cube root s to its partner t = p/s; the sums are the solutions',
    fig: '2.7',
    formula: '$x^3=3px+2q,\\quad s^3=q+\\sqrt{q^2-p^3},\\quad st=p,\\quad x=s+t$',
    params: [
      S('p', 'p', 0.3, 3, 0.05, 2, ''),
      S('q', 'q', -5, 5, 0.05, -1.5, 'Watch what happens as q² passes p³.'),
    ],
    compute({p, q}) {
      const {S: S3, T: T3, s, t, x} = C.cardano(p, q);
      const d = q * q - p ** 3;
      const h = C.nice(Math.max(...x.map(abs), ...s.map(abs), ...t.map(abs)));
      return {
        panels: [
          PO('z-plane: s (blue) + t (orange) = x', h, [
            CIR(O, Math.sqrt(p), {dash: 1, w: 1}),
            s.map((z, k) => [L([z, x[k], t[k]], {c: 'muted', dash: 1, w: 1}), A(O, z, {c: 'a'}), A(O, t[k], {c: 'b', dash: 1})]),
            x.map((z, k) => D(z, `x_{${k}}`, {c: 'd', at: [0, 1], r: 5})),
          ]),
          PO('w-plane: the cubes s³ and t³', C.nice(Math.max(abs(S3), abs(T3))), [
            CIR(O, p ** 1.5, {dash: 1, w: 1}),
            A(O, S3, {c: 'a'}),
            A(O, T3, {c: 'b', dash: 1}),
            D(S3, 's³', {c: 'a'}),
            D(T3, 't³', {c: 'b'}),
            D([q, 0], 'q', {open: 1, at: [0, -1]}),
          ]),
        ],
        stats: [['q² − p³', f(d)], ['solutions', x.map((z) => (Math.abs(z[1]) < 1e-6 ? f(z[0]) : fz(z))).join(' ;  ')]],
        note: d < 0
          ? 's and t are conjugates on the circle of radius √p, so all three sums are real: solving the cubic means trisecting φ.'
          : 's³ and t³ are real and different: one sum is real and the other two are conjugates.',
      };
    },
  },

  focalCurves: {
    title: 'Two foci, two families',
    subtitle: 'Hold the sum of distances fixed, or hold the product fixed',
    fig: '2.8',
    formula: '$r_1+r_2=\\text{const (ellipse)}\\qquad r_1r_2=\\text{const (Cassinian curve)}$',
    params: [
      {key: 'm', label: 'rule', default: 1, options: [{value: 0, label: 'Sum: ellipse'}, {value: 1, label: 'Product: Cassinian'}]},
      S('k', 'size', 0.3, 2.5, 0.01, 1.2, 'Sum = 2 + size, or product = size.'),
      S('t', 'position of z', 0, 360, 1, 60, '', DEG),
    ],
    compute({m, k, t}) {
      const [a1, a2] = [[-1, 0], [1, 0]];
      const ell = (q) => {
        const A0 = (2 + q) / 2;
        return (s) => [A0 * Math.cos(s), Math.sqrt(A0 * A0 - 1) * Math.sin(s)];
      };
      const family = [0.4, 0.8, 1, 1.5, 2.2];
      const loops = cassinian(k);
      // For k > 1 the two half-journeys join into a single curve.
      const path = k > 1 ? [...loops[0], ...loops[1]] : loops[0];
      const z = m === 0 ? ell(k)(rad(t)) : path[Math.min(path.length - 1, Math.round((t / 360) * (path.length - 1)))];
      const [r1, r2] = [abs(sub(z, a1)), abs(sub(z, a2))];
      return {
        panels: [P(m === 0 ? 'Ellipses' : 'Cassinian curves', [-2.8, 2.8], [-2, 2], [
          family.map((q) => (m === 0 ? L(C.sample(ell(q), 0, TAU, 90), {c: 'muted', w: 0.9, dash: 1}) : cassinian(q).map((c) => L(c, {c: 'muted', w: 0.9, dash: 1})))),
          m === 0 ? L(C.sample(ell(k), 0, TAU, 120), {c: 'd', w: 2.6}) : loops.map((c) => L(c, {c: 'd', w: 2.6})),
          A(a1, z, {c: 'a', label: 'r_{1}'}),
          A(a2, z, {c: 'b', label: 'r_{2}'}),
          D(a1, 'a_{1}', {open: 1, at: [0, 1]}),
          D(a2, 'a_{2}', {open: 1, at: [0, 1]}),
          D(z, 'z'),
        ])],
        stats: [['r₁', f(r1)], ['r₂', f(r2)], ['r₁ + r₂', f(r1 + r2)], ['r₁ · r₂', f(r1 * r2)]],
        note: m === 0 ? 'Planets follow the first family.' : 'Below size 1 the curve is two separate loops, at 1 it is a figure eight, above 1 it is one loop.',
      };
    },
  },

  cassiniSquare: {
    title: 'Squaring untangles the Cassinian curves',
    subtitle: 'z ↦ z² turns the whole family into circles centred at 1',
    fig: '2.9',
    formula: '$|(z-1)(z+1)|=k\\;\\Longleftrightarrow\\;|z^2-1|=k$',
    params: [
      S('k', 'constant k', 0.2, 2.5, 0.01, 1, 'k = 1 gives the figure eight (Bernoulli’s lemniscate).'),
      S('t', 'position of w on its circle', 0, 360, 1, 70, 'One lap on the right is half of the picture on the left.', DEG),
    ],
    compute({k, t}) {
      const loops = cassinian(k);
      const w = add([1, 0], pol(k, rad(t)));
      const z = loops[0][Math.round((t / 360) * 160)];
      return {
        panels: [
          P('z-plane', [-2.1, 2.1], [-1.7, 1.7], [
            loops.map((c, i) => L(c, {c: 'ad'[i], w: 2.4})),
            D([1, 0], '1', {at: [0, 1]}),
            D([-1, 0], '−1', {at: [0, 1]}),
            A(O, z, {c: 'b'}),
            D(z, 'z', {c: 'b'}),
            D(scale(z, -1), '−z', {c: 'b', open: 1}),
          ]),
          P('w-plane, w = z²', [-2.2, 4.2], [-2.6, 2.6], [
            CIR([1, 0], k, {c: 'a', w: 2.4}),
            L([[1, 0], w], {c: 'muted', dash: 1}),
            A(O, w, {c: 'b'}),
            D([1, 0], '1', {at: [0, 1]}),
            D(w, 'w', {c: 'b'}),
          ]),
        ],
        stats: [['|z − 1|·|z + 1|', f(abs(sub(z, [1, 0])) * abs(add(z, [1, 0])))], ['|w − 1|', f(k)], ['arg w = 2 arg z', fdeg(arg(w))]],
        note: 'For k < 1 the circle misses 0 and its two square roots are separate loops. For k > 1 it surrounds 0 and they join up.',
      };
    },
  },

  cassiniSurface: {
    title: 'Cassinian curves as contour lines',
    subtitle: 'Flood the modular surface of (z − 1)(z + 1) to a chosen depth',
    fig: '2.10',
    formula: '$\\text{height}=|(z-1)(z+1)|=|z^2-1|$',
    params: [S('k', 'water level k', 0.05, 2.4, 0.01, 1, 'At k = 1 the two pools just touch, over z = 0.'), ...VIEW],
    compute({k, yaw}) {
      const cam = camera(rad(yaw), rad(32));
      // Parametrise by level (u) and by angle on the circle |w − 1| = u, once for each square root.
      const sheet = (sign) => surface(cam, (u, a) => {
        const w = add([1, 0], pol(u, a));
        const z = scale(C.sqrt(w), sign);
        return [z[0], z[1], u];
      }, [0, 2.4, 16], [-Math.PI, Math.PI, 32], (x, y, h) => h / 3.2);
      // Interleave the sheets by depth: the one lying further from the camera is drawn first.
      const far = Math.sin(rad(yaw)) >= 0 ? 1 : -1;
      const ring = cassinian(k).map((c) => L(c.map((z) => cam.at(z[0], z[1], k)), {c: 'b', w: 2.8}));
      return {
        panels: [
          P('Modular surface', [-2.9, 2.9], [-1.8, 3.4], [
            floor(cam, 1.9),
            cassinian(k).map((c) => F(c.map((z) => cam.at(z[0], z[1], 0)), 'b', {fo: 0.15, dash: 1, w: 1.4})),
            sheet(far),
            sheet(-far),
            ring,
            D(cam.at(1, 0, 0), '1', {at: [0, 1]}),
            D(cam.at(-1, 0, 0), '−1', {at: [0, 1]}),
          ], {axes: false}),
          P('Seen from above', [-2.1, 2.1], [-1.9, 1.9], [cassinian(k).map((c) => F(c, 'b', {w: 2.6})), D([1, 0], '1', {at: [0, 1]}), D([-1, 0], '−1', {at: [0, 1]})]),
        ],
        stats: [['level k', f(k)], ['pools', k < 1 ? '2' : '1']],
        note: 'The surface touches the plane only at the roots ±1, and far away it looks like the paraboloid |z|².',
      };
    },
  },

  torusSection: {
    title: 'The spiric sections of Perseus',
    subtitle: 'Slice a torus with a plane parallel to its axis',
    fig: '2.11',
    formula: '$\\left(\\sqrt{x^2+d^2}-R\\right)^2+z^2=r^2$',
    params: [
      S('d', 'distance d of the plane from the axis', 0, 2.2, 0.01, 0.7, 'When d equals r the slice is a Cassinian curve.'),
      S('r', 'tube radius r', 0.3, 1, 0.01, 0.7, 'The centre circle of the tube has radius R = 1.4.'),
      S('yaw', 'turn the view', 0, 360, 1, 35, '', DEG),
    ],
    compute({d, r, yaw}) {
      const R = 1.4;
      const cam = camera(rad(yaw), rad(35));
      const xs = C.sample((x) => x, -2.6, 2.6, 1040);
      const z2 = (x) => r * r - (Math.hypot(x, d) - R) ** 2;
      // Collect the runs of x where the plane really meets the torus.
      const runs = [];
      let run = [];
      for (const x of xs) {
        if (z2(x) >= 0) run.push(x);
        else if (run.length) {
          runs.push(run);
          run = [];
        }
      }
      const loops = runs.map((q) => [...q.map((x) => [x, Math.sqrt(z2(x))]), ...q.slice().reverse().map((x) => [x, -Math.sqrt(z2(x))])]);
      const spiric = Math.abs(d - r) < 0.006;
      return {
        panels: [
          P('Torus and slice', [-2.7, 2.7], [-2.1, 2.1], [
            surface(cam, (u, v) => [(R + r * Math.cos(v)) * Math.cos(u), (R + r * Math.cos(v)) * Math.sin(u), r * Math.sin(v)], [0, TAU, 44], [0, TAU, 16], (x, y, z) => 0.3 + (0.4 * z) / r),
            loops.map((q) => L(q.map(([x, z]) => cam.at(x, d, z)), {closed: true, c: 'b', w: 2.8})),
          ], {axes: false}),
          P('The slice, seen face on', [-2.7, 2.7], [-2.1, 2.1], [loops.map((q) => F(q, 'b', {w: 2.6}))]),
        ],
        stats: [['d', f(d)], ['r', f(r)], ['curve', spiric ? 'Cassinian' : loops.length > 1 ? 'two loops' : loops.length ? 'one loop' : 'plane misses']],
        note: spiric ? 'd = r: this slice satisfies r₁·r₂ = 2Rr, with foci at distance R from the centre.' : 'Match d to r to land on a true Cassinian curve.',
      };
    },
  },
};

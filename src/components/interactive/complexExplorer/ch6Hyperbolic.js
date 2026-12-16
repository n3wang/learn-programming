import * as C from './cx';
import {L, A, D, T, F, CIR, ANG, P, PO, arc, S, DEG, camera, surface, right} from './draw';
import {mob, inverse, curves, patch, chevron, polygon, onSphere, globe, v3, ONE, neg, sdiv, clamp, unit, swap, hSeg, hLine, hCircle, hDist, hLerp} from './geom';

const {add, sub, mul, scale, conj, abs, arg, pol, rad, f, fz, fdeg, TAU, O, I} = C;

const YAW = (d) => S('yaw', 'turn the view', 0, 360, 1, d, '', DEG);
const BASE = L([[-30, 0], [30, 0]], {w: 2.6});
/** Beltrami–Poincaré map from the upper half-plane to the unit disc, D(z) = (iz + 1)/(z + i). */
const CAYLEY = [I, ONE, ONE, I];
const UP = (title, w, h, items) => P(title, [-w, w], [-0.12 * h, h], [F([[-30, 0], [30, 0], [30, -9], [-30, -9]], 'muted', {fo: 0.25, w: 0}), items, BASE], {axes: false});
const RIM = [CIR(O, 1, {c: 'ink', w: 2.6})];

/** Pseudosphere: radius X = e^{−σ} at distance σ from the rim, and its height. */
const X = (s) => Math.exp(-s);
const hgt = (s) => Math.acosh(Math.exp(s)) - Math.sqrt(1 - Math.exp(-2 * s));
const pseudo = (s, t) => [X(s) * Math.cos(t), X(s) * Math.sin(t), hgt(s)];

/** Chapter 6, section 6.3 (hyperbolic geometry). */
export const CH6_HYPERBOLIC = {
  tractrix: {
    title: 'The tractrix and the pseudosphere',
    subtitle: 'Drag a weight on a rope of length R, then spin its path',
    fig: '6.2, 6.18 and 6.19',
    formula: '$X=Re^{-\\sigma/R},\\qquad\\mathcal K=-\\dfrac1{r\\,\\tilde r}=-\\dfrac1{R^2}$',
    params: [S('s', 'distance σ dragged', 0.02, 2.4, 0.01, 0.9, '', {ms: 6000}), YAW(30)],
    compute({s, yaw}) {
      const cam = camera(rad(yaw), rad(22));
      const at = (q) => [X(q), hgt(q)];
      const p = at(s);
      const pull = [0, Math.acosh(Math.exp(s))];
      // Principal radii: along the tractrix, and from P to the axis at right angles to the surface.
      const r1 = Math.sqrt(1 - p[0] ** 2) / p[0];
      const r2 = p[0] / Math.sqrt(1 - p[0] ** 2);
      return {
        panels: [
          P('Pulling the weight up the axis', [-1.1, 2.3], [-0.4, 3], [
            L([[0, -1], [0, 9]], {c: 'muted', dash: 1}),
            L(C.sample(at, 0, 3.2, 90), {c: 'muted', w: 1.2}),
            L(C.sample(at, 0, s, 60), {c: 'a', w: 2.8}),
            F([[0, p[1]], p, pull], 'b', {fo: 0.15, w: 0}),
            L([[0, p[1]], p], {c: 'muted', w: 1.2}),
            L([p, pull], {c: 'b', w: 2.4}),
            T(C.mid(p, pull), 'R', {c: 'b', push: 0.7}),
            T([p[0] / 2, p[1]], 'X', {push: -Math.PI / 2}),
            D(p, 'weight', {at: [1, 0.2]}),
            D(pull, 'puller', {at: [-1, -0.3]}),
          ], {axes: false}),
          P('The pseudosphere', [-1.5, 1.5], [-0.6, 2.4], [
            surface(cam, pseudo, [0, 2.8, 16], [0, TAU, 32], (x, y, z) => 0.16 + 0.12 * z),
            L(C.sample((t) => cam.at(...pseudo(s, t)), 0, TAU, 72), {c: 'b', w: 2.4}),
          ], {axes: false}),
        ],
        stats: [['X = e^−σ', f(p[0], 3)], ['radius of curvature 1', f(r1, 3)], ['radius of curvature 2', f(r2, 3)], ['𝒦 = −1/(r·r̃)', f(-1 / (r1 * r2), 3)]],
        note: 'The rope is always tangent to the path. As one radius of curvature grows the other shrinks, and their product never changes: 𝒦 = −1 everywhere.',
      };
    },
  },

  pseudosphereMap: {
    title: 'A conformal map of the pseudosphere',
    subtitle: 'Equal discs up the trumpet become growing discs up the plane',
    fig: '6.20',
    formula: '$y=\\dfrac1X=e^{\\sigma},\\qquad d\\hat s=\\dfrac{ds}{y}$',
    params: [
      S('x', 'angle x round the axis', 0, 6.2, 0.02, 4.4),
      S('s', 'height σ of the marked disc', 0.1, 1.9, 0.01, 0.8),
      YAW(0),
    ],
    compute({x, s, yaw}) {
      const cam = camera(rad(yaw), rad(24));
      const e = 0.14;
      const disc = (c) => arc(O, 1, 0, TAU, 40).map((u) => {
        // A disc of true radius e about (x, y) is, to first order, a circle of radius e·y on the map.
        const y = Math.exp(c);
        return [x + e * y * u[0], y * (1 + e * u[1])];
      });
      const lift = ([a, y]) => cam.at(...pseudo(Math.max(0, Math.log(y)), a));
      const chain = C.range(8).map((k) => 0.16 + 0.27 * k);
      const back = cam.see([Math.cos(x), Math.sin(x), 0]).depth > 0.15;
      return {
        panels: [
          P('On the surface', [-1.5, 1.5], [-0.6, 2.2], [
            surface(cam, pseudo, [0, 2.6, 16], [0, TAU, 32], (p, q, z) => 0.14 + 0.1 * z),
            L(C.sample((q) => cam.at(...pseudo(q, x)), 0, 2.6, 50), {c: 'muted', w: 1.4, dash: back}),
            chain.map((c) => F(disc(c).map(lift), 'a', {fo: back ? 0.05 : 0.5, dash: back})),
            F(disc(s).map(lift), 'b', {fo: back ? 0.1 : 0.7, w: 2, dash: back}),
          ], {axes: false}),
          P('On the map', [-0.5, 7.5], [0, 8], [
            F([[0, 1], [TAU, 1], [TAU, 20], [0, 20]], 'muted', {fo: 0.1, w: 1}),
            L([[0, 1], [TAU, 1]], {w: 2.4}),
            T([2.2, 0.6], 'rim of the pseudosphere: y = 1', {size: 12}),
            L([[x, 1], [x, 20]], {c: 'muted', w: 1.2}),
            chain.map((c) => F(disc(c), 'a', {fo: 0.35})),
            F(disc(s), 'b', {fo: 0.6, w: 2}),
          ]),
        ],
        stats: [['X', f(Math.exp(-s), 3)], ['y = 1/X', f(Math.exp(s))], ['radius on the map ÷ y', f(e)]],
        note: 'The strip has two faults: it stops at the rim, and its two sides are the same curve. Beltrami removed both by declaring the whole half-plane y > 0, with this ruler, to be the hyperbolic plane.',
      };
    },
  },

  hLength: {
    title: 'The shortest road bends upwards',
    subtitle: 'Compare h-lengths of different paths between a and b',
    fig: '6.21, 6.22 and 6.23',
    formula: '$d\\hat s=\\dfrac{|dz|}{y},\\qquad\\text{h-line}=\\text{semicircle centred on the horizon, or vertical line}$',
    params: [
      S('m', 'bend of the path', -0.6, 2.2, 0.01, 0.2, '0 is straight and 1 is the h-line.'),
      S('y', 'height of b', 0.2, 2.6, 0.01, 0.7),
      S('x', 'distance across', 0.4, 4, 0.01, 2.6),
    ],
    compute({m, y, x}) {
      const [a, b] = [[-x / 2, 0.7], [x / 2, y]];
      const c = (b[0] ** 2 + b[1] ** 2 - a[0] ** 2 - a[1] ** 2) / (2 * (b[0] - a[0]));
      const R = abs(sub(a, [c, 0]));
      const [t0, t1] = [arg(sub(a, [c, 0])), arg(sub(b, [c, 0]))];
      const geo = (s) => add([c, 0], pol(R, t0 + (t1 - t0) * s));
      const path = C.sample((s) => {
        const [p, q] = [C.lerp(a, b, s), geo(s)];
        const z = C.lerp(p, q, m);
        return [z[0], Math.max(0.03, z[1])];
      }, 0, 1, 300);
      let len = 0;
      for (let k = 1; k < path.length; k++) len += (2 * abs(sub(path[k], path[k - 1]))) / (path[k][1] + path[k - 1][1]);
      const best = Math.acosh(1 + abs(sub(a, b)) ** 2 / (2 * a[1] * b[1]));
      const ruler = C.range(7).map((k) => 2 ** (2 - k));
      return {
        panels: [UP('The upper half-plane', 3.2, 4, [
          ruler.map((h) => L([[-30, h], [30, h]], {c: 'muted', w: 0.7, dash: 1})),
          ruler.slice(0, 6).map((h) => F(arc([-2.75, h * 0.72], h * 0.24, 0, TAU), 'muted', {w: 0.8})),
          L(arc([c, 0], R, 0, Math.PI), {c: 'c', w: 1.4, dash: 1}),
          L(path, {c: 'b', w: 3}),
          D(a, 'a', {at: [-1, -0.3]}),
          D(b, 'b', {at: [1, -0.3]}),
        ])],
        stats: [['h-length of your path', f(len, 3)], ['shortest possible', f(best, 3)], ['extra', `${f((len / best - 1) * 100, 1)}%`]],
        note: 'The grey discs all have the same h-size, and the dashed lines are equally spaced. Near the horizon everything is far apart, so it pays to climb, travel, and come down.',
      };
    },
  },

  hParallels: {
    title: 'Many lines through p miss L',
    subtitle: 'Two asymptotic lines mark the edge of a whole fan of ultra-parallels',
    fig: '6.24, 6.25 and 6.26',
    formula: '$\\tan(\\Pi/2)=e^{-D}\\qquad\\text{(Bolyai–Lobachevsky)}$',
    params: [
      S('D', 'h-distance D from p to L', 0.05, 2.5, 0.01, 1, 'Small D: almost Euclidean.'),
      S('t', 'direction of the test line', 1, 179, 1, 75, 'Measured from the perpendicular M.', {unit: '°'}),
    ],
    compute({D: d, t}) {
      const p = [-Math.tanh(d), 1 / Math.cosh(d)];
      const Pi = 2 * Math.atan(Math.exp(-d));
      const radial = arg(p); // M is the unit circle, so its tangent at p points along radial − 90°
      const line = (dirA) => {
        // h-line through p whose tangent there has direction dirA
        const s = Math.sin(dirA);
        const co = Math.cos(dirA);
        if (Math.abs(co) < 1e-3) return {c: null, pts: [[p[0], 0], [p[0], 30]]};
        const c = p[0] + (p[1] * s) / co;
        const r = abs(sub(p, [c, 0]));
        return {c, r, pts: arc([c, 0], r, 0, Math.PI, 160)};
      };
      const test = line(radial - Math.PI / 2 + rad(t));
      const inside = (v) => (v.c === null ? false : Math.abs(v.c) < v.r);
      const asym = [Pi, -Pi].map((q) => line(radial - Math.PI / 2 + q));
      const meets = inside(test);
      const gap = Math.PI - 2 * Pi;
      const fan = C.range(7).map((k) => line(radial - Math.PI / 2 + Pi + (gap * (k + 1)) / 8));
      return {
        panels: [UP('L is the vertical line', 3, 3.4, [
          fan.map((l) => L(l.pts, {c: 'muted', w: 0.9, dash: 1})),
          L([[0, 0], [0, 30]], {c: 'a', w: 2.8}),
          L(arc(O, 1, 0, Math.PI), {c: 'muted', w: 1.6, dash: 1}),
          asym.map((l) => L(l.pts, {c: 'd', w: 2})),
          L(test.pts, {c: meets ? 'b' : 'c', w: 2.8}),
          ANG(p, radial - Math.PI / 2, radial - Math.PI / 2 + Pi, 0.42, 'Π', {c: 'd'}),
          D(p, 'p', {at: [-1, -0.4]}),
          D([0, 1], 'q', {at: [1, -0.6]}),
          T([0.22, 3.1], 'L', {c: 'a'}),
        ])],
        stats: [['angle of parallelism Π', fdeg(Pi, 1)], ['2 arctan(e^−D)', fdeg(2 * Math.atan(Math.exp(-d)), 1)], ['test line', meets ? 'meets L' : 'misses L'], ['fan of ultra-parallels', fdeg(gap, 1)]],
        note: 'Purple lines are asymptotic to L: they meet it only on the horizon. Every line between them (dashed) is ultra-parallel and misses L completely. As D → 0 the fan closes and Euclid is recovered.',
      };
    },
  },

  hMotions: {
    title: 'The three direct motions of the hyperbolic plane',
    subtitle: 'The same motion in the half-plane and in the disc',
    fig: '6.27, 6.28, 6.29, 6.30, 6.37 and 6.38',
    formula: '$M(z)=\\dfrac{az+b}{cz+d},\\qquad a,b,c,d\\text{ real},\\;ad-bc=1$',
    params: [
      {key: 'k', label: 'motion', default: 0, options: ['h-rotation', 'limit rotation', 'h-translation'].map((label, value) => ({value, label}))},
      S('t', 'apply the motion (times)', -3, 3, 0.02, 0, 'All the black tiles have the same h-size.', {ms: 8000}),
      S('q', 'size of the motion', 0.3, 1, 0.01, 0.6),
    ],
    compute({k, t, q}) {
      const step = k === 0 ? (TAU / 6) * (q / 0.6) : q * 1.2;
      const [p, r] = k === 0 ? [[0, 1.3], [0, -1.3]] : [[-1.2, 0], [1.2, 0]];
      const back = inverse([ONE, neg(p), ONE, neg(r)]);
      // (u, v): u runs along the flow. Rotation: angle; limit rotation: shift; translation: log-distance.
      const go = ([u, v]) => (k === 0 ? mob(back, C.exp([v, u])) : k === 1 ? sdiv([-1, 0], [u, v]) : mob(back, C.exp([u, v])));
      const flow = k === 0
        ? [-2.2, -1.5, -1, -0.65, -0.4, -0.22].map((v) => C.sample((u) => [u, v], 0, TAU, 240))
        : k === 1
          ? [0.3, 0.6, 1, 1.6, 2.6].map((v) => C.sample((u) => [Math.tan(u), v], -1.555, 1.555, 240))
          : [-0.35, -0.8, -Math.PI / 2, -2.35, -2.8].map((v) => C.sample((u) => [u, v], -7, 7, 240));
      const [v0, dv] = k === 0 ? [-1, 0.35] : k === 1 ? [1, 0.6] : [-Math.PI / 2 - 0.2, 0.4];
      const u0 = k === 0 ? 0.6 : k === 1 ? -step / 4 : -step / 4;
      const tile = (n) => polygon([[0, 0], [1, 0], [1, 1], [0, 1]].map(([a, b]) => [u0 + (n + t) * step + (a * step) / 2, v0 + b * dv]), 12);
      const wall = (u) => (k === 0 ? C.sample((s) => [s < 0 ? u : u + Math.PI, Math.abs(Math.abs(s) - 7) * -1], -7, 7, 240) : k === 1 ? C.sample((v) => [u, Math.exp(v)], -5, 5, 160) : C.sample((v) => [u, v], -Math.PI + 1e-3, -1e-3, 120));
      const n = k === 0 ? Math.max(1, Math.min(6, Math.floor(TAU / step + 1e-6))) : 7;
      const D2 = (z) => mob(CAYLEY, z);
      const scene = (g, lim) => [
        flow.map((l) => [curves(l.map(g), {c: 'a', w: 1.3}, lim), [0.35, 0.65].map((s) => chevron(l.map(g), s, 'a'))]),
        [u0, u0 + step / 2].map((u, i) => curves(wall(u).map(g), {c: 'bc'[i], w: 2, dash: 1}, lim)),
        C.range(n).map((j) => patch(tile(j - (k === 0 ? 0 : 3)).map(g), j === (k === 0 ? 0 : 3) ? 'b' : 'ink', {fo: 0.7}, lim)),
      ];
      const marks = [[[0, 1.3]], [O], [p, r]][k];
      return {
        panels: [
          UP('Half-plane', 3.1, 4.6, [scene(go, 14), marks.map((z) => D(z, '', {c: 'd', r: 5}))]),
          PO('Disc', 1.12, [scene((u) => D2(go(u)), 5), RIM, marks.map((z) => D(D2(z), '', {c: 'd', r: 5}))], {axes: false}),
        ],
        stats: [['fixed points', ['one inside the plane', 'one on the horizon', 'two on the horizon'][k]], ['Möbius type', ['elliptic', 'parabolic', 'hyperbolic'][k]], ['amount', k === 0 ? `${f(C.deg(step))}°` : k === 1 ? 'no invariant size' : `${f(step)} along the axis`]],
        note: ['The mirrors (dashed) cross at the centre. Every point moves on an h-circle.', 'The mirrors meet only on the horizon. Points move along horocycles: circles touching the horizon.', 'The mirrors do not meet at all. Points move along curves equidistant from the one h-line that is preserved.'][k],
      };
    },
  },

  hTriangle: {
    title: 'Hyperbolic triangles run out of angle',
    subtitle: 'The bigger the triangle, the smaller its angles; the shortfall is its area',
    fig: '6.33 and 6.34',
    formula: '$\\mathcal A(T)=\\pi-(\\alpha+\\beta+\\gamma)\\;<\\;\\pi$',
    params: [
      S('r', 'h-distance of the corners from the centre', 0.1, 7, 0.02, 1.6, 'The area can never reach π.', {ms: 6000}),
      S('a', 'spread', 60, 160, 1, 120, '', {unit: '°'}),
      S('s', 'move the whole triangle', 0, 1.8, 0.01, 0, 'An h-translation changes nothing you can measure.'),
    ],
    compute({r, a, s}) {
      const M = swap([-Math.tanh(s / 2), 0]);
      const R = Math.tanh(r / 2);
      const V0 = [pol(R, Math.PI / 2), pol(R, Math.PI / 2 + rad(a)), pol(R, Math.PI / 2 - rad(a) * 0.9)];
      const go = (z) => neg(mob(M, z));
      const V = V0.map(go);
      const ang = V0.map((v, i) => {
        const [p, q] = [V0[(i + 1) % 3], V0[(i + 2) % 3]].map((z) => mob(swap(v), z));
        const d = Math.abs(arg(C.div(p, q)));
        return d;
      });
      const sum = ang[0] + ang[1] + ang[2];
      const side = (i) => hDist(V0[i], V0[(i + 1) % 3]);
      return {
        panels: [PO('The hyperbolic disc', 1.12, [
          V.map((v, i) => L(hLine(v, V[(i + 1) % 3]), {c: 'muted', w: 1, dash: 1})),
          F(V.flatMap((v, i) => hSeg(v, V[(i + 1) % 3])), 'b', {w: 2.6}),
          RIM,
          V.map((v, i) => D(v, 'αβγ'[i], {r: 3.5, at: [-v[0], v[1]]})),
        ], {axes: false})],
        stats: [['angles', ang.map((x) => fdeg(x, 1)).join(', ')], ['sum', fdeg(sum, 1)], ['area = π − sum', f(Math.PI - sum, 3)], ['sides', [0, 1, 2].map((i) => f(side(i))).join(', ')]],
        note: 'There are no similar triangles of different sizes here: the angles fix the area, and in fact the whole triangle. When all three corners reach the horizon the angles are 0 and the area is π.',
      };
    },
  },

  discModel: {
    title: 'From half-plane to disc',
    subtitle: 'The same hyperbolic plane drawn on two different maps',
    fig: '6.35 and 6.36',
    formula: '$D(z)=\\dfrac{iz+1}{z+i},\\qquad d\\hat s=\\dfrac{ds}{y}\\;\\longleftrightarrow\\;d\\hat s=\\dfrac{2\\,ds}{1-|z|^2}$',
    params: [
      S('x', 'centre a: x', -2, 2, 0.01, 0.6),
      S('y', 'centre a: y', 0.2, 3, 0.01, 1.2),
      S('r', 'h-radius of the circle', 0.1, 1.6, 0.01, 0.8),
    ],
    compute({x, y, r}) {
      const a = [x, y];
      const D2 = (z) => mob(CAYLEY, z);
      const circle = hCircle(D2(a), r);
      const back = inverse(CAYLEY);
      const h0 = C.range(7).map((k) => arc([(k - 3) * 0.9, 0], 0.9, 1e-3, Math.PI - 1e-3, 80));
      const vert = C.sample((s) => [x, Math.exp(s)], -6, 6, 120);
      const horo = arc([-1.6, 0.5], 0.5, -Math.PI / 2 + 0.01, (3 * Math.PI) / 2 - 0.01, 90);
      const equi = C.sample((s) => [0.9 + 0.7 * Math.exp(s), Math.exp(s)], -6, 5, 120);
      const scene = (g, lim) => [
        h0.map((l) => curves(l.map(g), {c: 'muted', w: 1}, lim)),
        curves(vert.map(g), {c: 'a', w: 2.4}, lim),
        curves(equi.map(g), {c: 'd', w: 2, dash: 1}, lim),
        curves(horo.map(g), {c: 'c', w: 2.4}, lim),
      ];
      return {
        panels: [
          UP('Half-plane', 3, 4.4, [scene((z) => z, 20), F(circle.map((z) => mob(back, z)), 'b', {w: 2.4}), D(a, 'a', {r: 3.5})]),
          PO('Disc', 1.12, [scene(D2, 5), F(circle, 'b', {w: 2.4}), RIM, D(D2(a), 'a', {r: 3.5})], {axes: false}),
        ],
        stats: [['a', fz(a)], ['D(a)', fz(D2(a))], ['half-plane scale 1/y', f(1 / y)], ['disc scale 2/(1−|z|²)', f(2 / (1 - abs(D2(a)) ** 2))]],
        note: 'Blue: an h-line. Orange: an h-circle, whose h-centre a is not its Euclidean centre. Green: a horocycle. Purple: a curve at constant distance from an h-line.',
      };
    },
  },

  discMotionType: {
    title: 'Half-turn, then rotate: what is the result?',
    subtitle: 'Apply M again and again to the flag at the centre',
    fig: '6.39',
    formula: '$M_a^{\\phi}(z)=e^{i\\phi}\\,\\dfrac{z-a}{\\bar az-1}$',
    params: [
      S('r', '|a|', 0, 0.95, 0.01, 0.5, 'M sends a to the centre.'),
      S('p', 'φ', 0, 360, 1, 110, 'The type changes when |a| = |cos(φ/2)|.', DEG),
      S('n', 'number of times', 0, 12, 1, 6),
    ],
    compute({r, p, n}) {
      const a = pol(r, rad(200));
      const e = pol(1, rad(p));
      const M = [e, neg(mul(e, a)), conj(a), [-1, 0]];
      const edge = Math.abs(Math.cos(rad(p) / 2));
      const type = r < edge - 0.004 ? 0 : r > edge + 0.004 ? 2 : 1;
      const flag = polygon([[0, 0], [0.22, 0], [0.22, 0.1], [0.06, 0.1], [0.06, 0.3], [0, 0.3]], 5);
      const images = [flag];
      for (let k = 0; k < n; k++) images.push(images[k].map((z) => mob(M, z)));
      const fixed = r < 1e-6 ? [O] : (() => {
        const [A2, B2, C2] = [conj(a), neg(add(ONE, e)), mul(e, a)];
        const q = C.sqrt(sub(mul(B2, B2), scale(mul(A2, C2), 4)));
        return [add(neg(B2), q), sub(neg(B2), q)].map((z) => C.div(z, scale(A2, 2)));
      })();
      return {
        panels: [PO('The hyperbolic disc', 1.12, [
          [0.4, 0.8, 1.6, 2.6].map((R) => L(hCircle(O, R), {c: 'muted', w: 0.7, dash: 1})),
          type === 2 ? L(hLine(scale(fixed[0], 0.9999), scale(fixed[1], 0.9999)), {c: 'd', w: 1.4, dash: 1}) : [],
          images.map((q, k) => F(q, k === 0 ? 'b' : 'a', {fo: k === 0 ? 0.8 : 0.25 + (0.5 * k) / (n + 1)})),
          L(images.map((q) => q[0]), {c: 'muted', w: 1}),
          RIM,
          D(a, 'a', {c: 'c', r: 3.5}),
          fixed.filter((z) => abs(z) < 1.0001).map((z) => D(z, '', {c: 'd', r: 4.5})),
        ], {axes: false})],
        stats: [['type', ['h-rotation', 'limit rotation', 'h-translation'][type]], ['|a|', f(r)], ['|cos(φ/2)|', f(edge)], ['trace²/det', f((4 * Math.sin(rad(p) / 2) ** 2) / (1 - r * r))]],
        note: 'M_a is a half-turn that swaps a with 0, and it is followed by a turn of φ about 0. With φ = 180° and any a ≠ 0 the result is a pure translation.',
      };
    },
  },

  hemisphereModel: {
    title: 'Three maps in one picture',
    subtitle: 'A vertical semicircle on the hemisphere, and its two shadows on the disc',
    fig: '6.40 and 6.42',
    formula: '$d\\hat s=\\dfrac{ds}{Z}\\;\\text{ on the hemisphere }X^2+Y^2+Z^2=1,\\;Z>0$',
    params: [
      S('a', 'one end on the horizon', 0, 360, 1, 200, '', DEG),
      S('w', 'angle to the other end', 20, 180, 1, 120, '', {unit: '°'}),
      S('s', 'move the point', -2.5, 2.5, 0.01, 0.5, 'Measured in h-distance.'),
      YAW(0),
    ],
    compute({a, w, s, yaw}) {
      const cam = camera(rad(yaw), rad(30));
      const [p, q] = [pol(1, rad(a)), pol(1, rad(a + w))];
      const m = C.mid(p, q);
      const h = Math.sqrt(Math.max(0, 1 - abs(m) ** 2));
      const u = scale(sub(q, p), 1 / 2);
      const at = (t) => [...add(m, scale(u, Math.tanh(t))), h / Math.cosh(t)];
      const flat = (z) => cam.at(z[0], z[1], 0);
      const ball = at(s);
      const down = [ball[0] / (1 + ball[2]), ball[1] / (1 + ball[2])];
      const path = C.sample((t) => at(t), -6, 6, 120);
      const poincare = path.map(([x, y, z]) => [x / (1 + z), y / (1 + z)]);
      const unitDisc = arc(O, 1, 0, TAU);
      return {
        panels: [
          P('Hemisphere over the disc', [-1.5, 1.5], [-1.4, 1.3], [
            surface(cam, (c, l) => [Math.sin(c) * Math.cos(l), Math.sin(c) * Math.sin(l), Math.cos(c)], [0, Math.PI / 2, 8], [0, TAU, 32], () => 0.02),
            F(unitDisc.map(flat), 'muted', {fo: 0.15, w: 2}),
            L(poincare.map(flat), {c: 'c', w: 2.4}),
            L([flat(p), flat(q)], {c: 'd', w: 2.4}),
            L(path.map((v) => cam.at(...v)), {c: 'b', w: 3}),
            L([cam.at(0, 0, -1), cam.at(...ball)], {c: 'muted', dash: 1, w: 1}),
            L([cam.at(...ball), flat(ball)], {c: 'muted', dash: 1, w: 1}),
            D(cam.at(0, 0, -1), 'S', {r: 3, at: [0, 1]}),
            D(cam.at(...ball), '', {c: 'b'}),
            D(flat(down), '', {c: 'c'}),
            D(flat(ball), '', {c: 'd'}),
          ], {axes: false}),
          PO('The disc from above', 1.12, [L([p, q], {c: 'd', w: 2.4}), L(poincare, {c: 'c', w: 2.4}), RIM, D(down, '', {c: 'c'}), D([ball[0], ball[1]], '', {c: 'd'})], {axes: false}),
        ],
        stats: [['height Z', f(ball[2], 3)], ['Poincaré point', fz(down)], ['projective point', fz([ball[0], ball[1]])]],
        note: 'Green: projected from the south pole S, which preserves angles (the Beltrami–Poincaré disc). Purple: projected straight down, which makes h-lines straight but distorts angles (the projective, or Klein, model).',
      };
    },
  },

  hyperbolicSpace: {
    title: 'Hyperbolic space',
    subtitle: 'Stand at p above the horizon ℂ: geodesics, an h-plane, and balls of equal size',
    fig: '6.41',
    formula: '$d\\hat s=\\dfrac{\\sqrt{dX^2+dY^2+dZ^2}}{Z},\\qquad Z>0$',
    params: [
      S('h', 'height of p', 0.3, 1.6, 0.01, 1),
      S('r', 'radius of the hemisphere', 0.5, 1.6, 0.01, 1.1, 'A hemisphere centred on ℂ is an h-plane.'),
      S('e', 'h-radius of the balls', 0.1, 0.45, 0.01, 0.3),
      YAW(25),
    ],
    compute({h, r, e, yaw}) {
      const cam = camera(rad(yaw), rad(20));
      const g = 2.4;
      const ball = (z) => {
        // An h-ball centred at height z is a Euclidean ball whose centre sits a little higher.
        const c = z * Math.cosh(e);
        return F(arc(cam.at(-1.9, 0.9, c), z * Math.sinh(e), 0, TAU, 40), 'b', {fo: 0.35});
      };
      const heights = C.range(9).map((k) => 1.75 * Math.exp(-2 * e * k)).filter((z) => z > 0.02);
      const lines = C.range(8).flatMap((j) => [0.35, 1.1].map((slope) => {
        const a = (TAU * j) / 8;
        const c = h * slope;
        const R = Math.hypot(h, c);
        const t0 = Math.PI - Math.atan2(h, c);
        return C.sample((t) => {
          const x = c + R * Math.cos(t);
          return cam.at(x * Math.cos(a), x * Math.sin(a), R * Math.sin(t));
        }, t0, 0, 40);
      }));
      return {
        panels: [P('The half-space Z > 0', [-3.2, 3.2], [-1.3, 2.4], [
          F([[-g, -g], [g, -g], [g, g], [-g, g]].map(([x, y]) => cam.at(x, y, 0)), 'muted', {fo: 0.12, w: 1.2}),
          surface(cam, (c, l) => [1.1 + r * 0.8 * Math.sin(c) * Math.cos(l), -0.5 + r * 0.8 * Math.sin(c) * Math.sin(l), r * 0.8 * Math.cos(c)], [0, Math.PI / 2, 7], [0, TAU, 28], () => 0.15, 'c'),
          lines.map((l) => L(l, {c: 'a', w: 1.3})),
          L([cam.at(0, 0, 0), cam.at(0, 0, 3)], {c: 'a', w: 2}),
          heights.map(ball),
          D(cam.at(0, 0, h), 'p', {r: 4.5, at: [1, -0.5]}),
          T(cam.at(g * 0.75, -g * 0.85, 0), 'horizon ℂ', {size: 12, c: 'muted'}),
        ], {axes: false})],
        stats: [['angle sum on the hemisphere', 'less than 180°'], ['geometry of a level plane Z = const', 'Euclidean'], ['balls shown', 'all the same h-size']],
        note: 'Every direct motion of this space is settled by what it does to the horizon, and there it is a Möbius transformation. All of them occur, loxodromic ones included.',
      };
    },
  },
};

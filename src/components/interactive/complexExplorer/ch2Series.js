import * as C from './cx';
import {L, A, D, T, F, CIR, ANG, P, PO, arc, graph, fit, S, DEG, camera, surface} from './draw';

const {add, sub, mul, scale, abs, arg, pol, rad, f, fz, fdeg, TAU, O} = C;

const sum = (n, term) => C.range(n + 1).reduce((s, k) => s + term(k), 0);
/** Binomial coefficients of (1 + X)^m. */
const binom = (m, n) => {
  const c = [1];
  for (let k = 1; k <= n; k++) c.push((c[k - 1] * (m - k + 1)) / k);
  return c;
};

/** A "T" built from grid cells, used to follow one shape through a mapping. */
const tee = (x, y, u) => [[0, 0], [1, 0], [1, 2], [2, 2], [2, 3], [-1, 3], [-1, 2], [0, 2]].map(([a, b]) => [x + a * u, y + b * u]);
/** Subdivide a closed polygon so that its image under a mapping is smooth. */
const dense = (pts, n = 10) => pts.flatMap((a, i) => C.range(n).map((k) => C.lerp(a, pts[(i + 1) % pts.length], k / n)));

/** Chapter 2, sections 2.3–2.5 (power series, exponential, cosine and sine). */
export const CH2_SERIES = {
  realSeries: {
    title: 'The mystery of 1/(1 + x²)',
    subtitle: 'Both series give up at x = ±1, but only one function has a reason to',
    fig: '2.12',
    formula: '$\\frac1{1-x^2}=\\sum x^{2j}\\qquad \\frac1{1+x^2}=\\sum(-1)^jx^{2j}\\qquad(-1<x<1)$',
    params: [S('n', 'highest power 2n', 0, 20, 1, 4, 'n = number of terms after the first.')],
    compute({n}) {
      const view = [[-2, 2], [-1, 4]];
      const wall = [-1, 1].map((x) => L([[x, -1], [x, 4]], {c: 'muted', dash: 1, w: 1}));
      const band = F([[-1, -1], [1, -1], [1, 4], [-1, 4]], 'c', {fo: 0.07, w: 0});
      const G = (x) => 1 / (1 - x * x);
      const H = (x) => 1 / (1 + x * x);
      const g = (x) => sum(n, (k) => x ** (2 * k));
      const h = (x) => sum(n, (k) => (-1) ** k * x ** (2 * k));
      const e = 0.9;
      return {
        panels: [
          P('1/(1 − x²) blows up at ±1', ...view, [
            band, wall,
            graph(G, -0.97, 0.97, {c: 'a', w: 2.6}),
            graph(G, 1.02, 2, {c: 'a', w: 2.6}),
            graph(G, -2, -1.02, {c: 'a', w: 2.6}),
            graph(g, -2, 2, {c: 'b', dash: 1}),
          ], {ratio: 1.1}),
          P('1/(1 + x²) is perfectly smooth', ...view, [band, wall, graph(H, -2, 2, {c: 'a', w: 2.6}), graph(h, -2, 2, {c: 'b', dash: 1})], {ratio: 1.1}),
        ],
        stats: [
          ['error at x = 0.9, left', f(Math.abs(G(e) - g(e)), 3)],
          ['error at x = 0.9, right', f(Math.abs(H(e) - h(e)), 3)],
          ['right series at x = 1.1', f(h(1.1), 2)],
        ],
        note: 'Blue is the function and dashed orange is its polynomial. Add terms: the fit improves inside the band and gets wilder outside it.',
      };
    },
  },

  convergenceDisc: {
    title: 'The disc of convergence',
    subtitle: 'The series about k converges out to the nearest singularity, real or not',
    fig: '2.13 and 2.17',
    formula: '$R=\\text{distance from }k\\text{ to the nearest singularity}$',
    params: [
      {
        key: 'g', label: 'function', default: 1,
        options: [{value: 0, label: '1/(1 − z²)'}, {value: 1, label: '1/(1 + z²)'}, {value: 2, label: '1/(1 + z³)'}],
      },
      S('x', 'Re k', -2, 2, 0.02, 0.4, 'Centre of the expansion.'),
      S('y', 'Im k', -2, 2, 0.02, 0, 'Move the centre off the real axis too.'),
    ],
    compute({g, x, y}) {
      const k = [x, y];
      const sing = [
        [[-1, 0], [1, 0]],
        [[0, 1], [0, -1]],
        [pol(1, Math.PI / 3), [-1, 0], pol(1, -Math.PI / 3)],
      ][g];
      const dist = sing.map((s) => abs(sub(s, k)));
      const R = Math.min(...dist);
      const near = sing[dist.indexOf(R)];
      const half = R * R > y * y ? Math.sqrt(R * R - y * y) : 0;
      return {
        panels: [P('Convergent inside, divergent outside', [-4, 4], [-3, 3], [
          F(arc(k, R, 0, TAU, 96), 'c', {fo: 0.14, dash: 1}),
          half ? L([[x - half, 0], [x + half, 0]], {w: 4}) : [],
          L([k, near], {c: 'd', dash: 1}),
          T(C.mid(k, near), 'R', {c: 'd', push: arg(sub(near, k)) + Math.PI / 2}),
          sing.map((s) => C.range(8).map((j) => L([add(s, pol(0.07, (TAU * j) / 8)), add(s, pol(0.22, (TAU * j) / 8))], {c: 'b', w: 2}))),
          D(k, 'k', {at: [1, 1]}),
        ])],
        stats: [['R', f(R, 3)], ['converges for real x in', half ? `(${f(x - half)}, ${f(x + half)})` : 'no interval']],
        note: g === 1
          ? 'On the real axis 1/(1 + x²) looks harmless. The obstacles are at ±i, just off the axis you were looking along.'
          : 'The bold segment is all that a real-variable calculation can see of the disc.',
      };
    },
  },

  volcanoes: {
    title: 'Twin volcanoes',
    subtitle: 'The modular surface of 1/(1 + z²), with the real graph as one slice of it',
    fig: '2.14',
    formula: '$\\text{height}=\\left|\\dfrac{1}{1+z^2}\\right|$',
    params: [
      S('yaw', 'turn the view', 0, 360, 1, 35, '', DEG),
      S('y', 'slice at Im z', 0, 1.8, 0.01, 0, 'Slide the slice off the real axis towards the volcano at i.'),
    ],
    compute({yaw, y}) {
      const cam = camera(rad(yaw), rad(26));
      const top = 3;
      const h = (a, b) => Math.min(top, 1 / Math.max(1e-6, abs(add([1, 0], mul([a, b], [a, b])))));
      const w = 2;
      const slice = C.sample((x) => [x, h(x, y)], -w, w, 160);
      return {
        panels: [
          P('Modular surface (cut off at height 3)', [-3.1, 3.1], [-1.6, 3.4], [
            F([cam.at(-w, -w, 0), cam.at(w, -w, 0), cam.at(w, w, 0), cam.at(-w, w, 0)], 'muted', {fo: 0.1, w: 0.8}),
            surface(cam, (a, b) => [a, b, h(a, b)], [-w, w, 40], [-w, w, 40], (a, b, c) => c / 3.4),
            L(slice.map(([x, c]) => cam.at(x, y, c)), {c: 'b', w: 2.8}),
            T(cam.at(w * 1.2, 0, 0), 'Re', {c: 'muted', size: 12}),
            T(cam.at(0, w * 1.2, 0), 'Im', {c: 'muted', size: 12}),
          ], {axes: false}),
          P('The slice on its own', [-2, 2], [-0.3, 3.2], [L(slice, {c: 'b', w: 2.6})], {ratio: 1}),
        ],
        stats: [['height above iy', h(0, y) >= top ? '≥ 3' : f(h(0, y))], ['slice', y === 0 ? 'the real graph 1/(1+x²)' : `Im z = ${f(y)}`]],
        note: 'The smooth hump you meet on the real axis is the saddle between two volcanoes at ±i.',
      };
    },
  },

  partialSums: {
    title: 'What convergence looks like',
    subtitle: 'Partial sums of 1 + a + a² + … spiral in on A = 1/(1 − a)',
    fig: '2.15',
    formula: '$|A-P_n(a)|<\\epsilon\\;\\text{ for every }n>N$',
    params: [
      S('n', 'terms shown', 1, 40, 1, 16, 'Index n of the last partial sum.'),
      S('r', '|a|', 0.3, 1.1, 0.01, 0.8, 'Past |a| = 1 the sums run away.'),
      S('t', 'arg a', 10, 350, 1, 50, '', {unit: '°'}),
      S('e', 'tolerance ε', 0.05, 1, 0.01, 0.35, 'Radius of the target disc.'),
    ],
    compute({n, r, t, e}) {
      const a = pol(r, rad(t));
      const A0 = C.div([1, 0], sub([1, 0], a));
      const sums = [[1, 0]];
      for (let k = 1; k <= n; k++) sums.push(add(sums[k - 1], C.ipow(a, k)));
      const gap = (k) => r ** (k + 1) * abs(A0);
      const N = r < 1 ? Math.max(0, Math.ceil(Math.log(e / abs(A0)) / Math.log(r)) - 1) : null;
      const err = abs(sub(sums[n], A0));
      const m = Math.max(0, n - 6);
      const zoom = Math.max(0.02, gap(m) * 1.25);
      const view = (c, h) => [[c[0] - h, c[0] + h], [c[1] - h, c[1] + h]];
      const big = Math.max(1.2, e * 1.1, abs(sub([1, 0], A0)) * 1.2, r >= 1 ? err * 1.1 : 0);
      return {
        panels: [
          P('All the partial sums', ...view(A0, big), [
            F(arc(A0, e, 0, TAU, 72), 'c', {fo: 0.15}),
            L(sums, {c: 'muted', w: 0.9}),
            sums.map((z, k) => D(z, k < 3 ? `P_{${k}}` : '', {c: 'a', r: 2.6})),
            D(A0, 'A', {open: 1, c: 'b'}),
          ]),
          P('Magnified: the last few steps', ...view(A0, zoom), [
            sums.slice(m, -1).map((z, k) => A(z, sums[m + k + 1], {c: 'a', w: 1.6})),
            A(sums[m], sums[n], {c: 'd', w: 2.6, label: 'P_{n} − P_{m}'}),
            D(A0, 'A', {open: 1, c: 'b'}),
            D(sums[m], `P_{${m}}`),
            D(sums[n], `P_{${n}}`),
          ]),
        ],
        stats: [['A', fz(A0)], ['|A − Pₙ|', f(err, 4)], ['inside ε from n =', N === null ? 'never' : String(N)]],
        note: r < 1
          ? 'The direct (purple) step can never be longer than the sum of the blue steps. That is why absolute convergence forces convergence.'
          : 'With |a| ≥ 1 the steps do not shrink and the sums never settle.',
      };
    },
  },

  ringOfDoubt: {
    title: 'Closing the ring of doubt',
    subtitle: 'Each tested point settles a whole disc or a whole exterior',
    fig: '2.16',
    formula: '$P(a)\\text{ converges}\\Rightarrow\\text{converges for }|z|<|a|,\\qquad P(d)\\text{ diverges}\\Rightarrow\\text{diverges for }|z|>|d|$',
    params: [
      S('s', 'tests made', 0, 8, 1, 1, 'Each test halves the width of the ring.', {ms: 5000}),
      S('R', 'true radius R (hidden from the tester)', 0.6, 2.2, 0.01, 1.3),
    ],
    compute({s, R}) {
      let lo = 0.4;
      let hi = 2.5;
      for (let k = 0; k < s; k++) {
        const q = (lo + hi) / 2;
        if (q < R) lo = q;
        else hi = q;
      }
      const frame = [[-3, -3], [3, -3], [3, 3], [-3, 3]];
      return {
        panels: [PO('Green: convergent · orange: divergent · white: unknown', 3, [
          F(frame, 'b', {fo: 0.18, w: 0}),
          {t: 'line', pts: arc(O, hi, 0, TAU, 96), closed: true, c: 'paper', fill: true, fo: 1, w: 0},
          CIR(O, hi, {c: 'b', w: 1.6}),
          F(arc(O, lo, 0, TAU, 96), 'c', {fo: 0.28}),
          D(pol(lo, -1), 'a', {c: 'c'}),
          D(pol(hi, 0.5), 'd', {c: 'b'}),
          s === 8 ? CIR(O, R, {c: 'ink', w: 1.6}) : D(pol((lo + hi) / 2, 2.4), 'q?'),
        ], {axes: false})],
        stats: [['converges inside', f(lo, 3)], ['diverges outside', f(hi, 3)], ['ring width', f(hi - lo, 3)]],
        note: 'The ring shrinks to a single circle of radius R. On that circle itself, anything can happen.',
      };
    },
  },

  expSpiral: {
    title: 'The exponential series as a spiral walk',
    subtitle: 'Every leg turns by the same angle, arg z, and the walk ends at distance eˣ and angle y',
    fig: '2.18',
    formula: '$e^z=1+z+\\frac{z^2}{2!}+\\frac{z^3}{3!}+\\cdots=e^x\\angle y$',
    params: [
      S('x', 'x = Re z', -1.5, 1.5, 0.01, 0.8, 'Controls how far from 0 the walk ends.'),
      S('y', 'y = Im z', -3.14, 3.14, 0.01, 0.8, 'Controls the final direction, in radians.'),
      S('n', 'legs', 1, 16, 1, 14),
    ],
    compute({x, y, n}) {
      const z = [x, y];
      const pts = [O];
      let term = [1, 0];
      for (let k = 0; k < n; k++) {
        pts.push(add(pts[k], term));
        term = scale(mul(term, z), 1 / (k + 1));
      }
      const w = C.exp(z);
      const view = fit([...pts, w, [0, 0.6], [0, -0.6]]);
      return {
        panels: [P('The walk', ...view, [
          ANG(O, 0, y, (view[0][1] - view[0][0]) * 0.12, 'y', {c: 'c'}),
          pts.slice(1).map((p, k) => A(pts[k], p, {c: 'ab'[k % 2], w: 2.2, label: ['1', 'z', 'z²/2!', 'z³/3!'][k] ?? ''})),
          A(O, w, {c: 'd', w: 2.6}),
          D(w, 'e^{z}', {c: 'd'}),
        ])],
        stats: [['end of the walk', fz(pts[n], 3)], ['eˣ', f(Math.exp(x), 3)], ['distance reached', f(abs(pts[n]), 3)], ['turn at each corner', fdeg(arg(z))]],
        note: 'Set x = 0 to recover Euler’s formula: the walk ends on the unit circle.',
      };
    },
  },

  expMap: {
    title: 'The exponential mapping',
    subtitle: 'Vertical lines become circles, horizontal lines become rays, sloping lines become spirals',
    fig: '2.19',
    formula: '$e^{x+iy}=e^x\\angle y,\\qquad e^{z+2\\pi i}=e^z$',
    params: [
      S('y', 'y', 0, 6.28, 0.02, 5, 'Climb the dashed line: w runs round a circle and returns every 2π.', {loop: true}),
      S('x', 'x', -1, 1, 0.01, 0.7, 'Move left and w heads straight for 0.'),
      S('m', 'slope of the green line', 0, 6, 0.05, 2.5, 'Any sloping line becomes an equiangular spiral.'),
      S('s', 'morph', 0, 1, 0.01, 1, '0 shows the original grid, 1 shows its image.', {ms: 4000}),
    ],
    compute({x, y, m, s}) {
      const go = (z) => C.lerp(z, C.exp(z), s);
      const top = 5.6;
      const hs = C.range(15).map((k) => 0.4 * k);
      const vs = C.range(11).map((k) => -1 + 0.2 * k);
      const grid = (map) => [
        F(dense([[-1, 0], [0, 0], [0, top], [-1, top]], 60).map(map), 'muted', {fo: 0.22, w: 0}),
        hs.map((q) => L([map([-1, q]), ...(s < 1 ? C.sample((r) => map([r, q]), -1, 1, 8) : []), map([1, q])], {c: 'a', w: 0.8})),
        vs.map((q) => L(C.sample((r) => map([q, r]), 0, top, 90), {c: 'b', w: 0.8})),
        F(dense(tee(0.4, 4.4, 0.2)).map(map), 'ink', {fo: 0.85}),
      ];
      const line = C.sample((r) => [r, m * (r + 1)], -1, 1, 60).filter((z) => z[1] <= top);
      const z = [x, y];
      const id = (p) => p;
      return {
        panels: [
          P('z-plane', [-2, 2], [-1, 7], [
            grid(id), L(line, {c: 'c', w: 2.6}),
            L([[x, 0], [x, TAU]], {c: 'd', dash: 1}),
            L([[-2, TAU], [2, TAU]], {c: 'muted', dash: 1, w: 1}),
            T([-1.5, TAU], '2π', {c: 'muted', push: Math.PI / 2}),
            D(z, 'z', {c: 'd', at: [1, 0]}),
          ]),
          PO('w-plane, w = eᶻ', s < 0.6 ? 6 : 3.2, [
            grid(go), L(line.map(go), {c: 'c', w: 2.6}),
            L(C.sample((r) => go([x, r]), 0, TAU, 90), {c: 'd', dash: 1}),
            D(go(z), 'w', {c: 'd', r: 5}),
          ]),
        ],
        stats: [['z', fz(z)], ['|w| = eˣ', f(Math.exp(x))], ['arg w = y', `${f(y)} rad`], ['w', fz(C.exp(z))]],
        note: 'The shaded left half (x < 0) lands inside the unit circle. The T keeps its shape approximately: small squares go to near-squares.',
      };
    },
  },

  realCompounding: {
    title: 'Growth by many small multiplications',
    subtitle: 'Climb the curve y = eˣ in n equal steps, each multiplying the height by 1 + x/n',
    fig: '2.20',
    formula: '$e^x=\\lim_{n\\to\\infty}\\left(1+\\frac xn\\right)^n$',
    params: [
      S('n', 'steps n', 1, 40, 1, 3, 'More steps follow the curve more closely.'),
      S('x', 'x', 0.2, 2, 0.01, 1.5),
    ],
    compute({n, x}) {
      const pts = C.range(n + 1).map((k) => [(k * x) / n, (1 + x / n) ** k]);
      const y = Math.exp(x);
      return {
        panels: [
          P('The tangent always has a unit base', [-1.6, 2.6], [-0.8, 8], [
            graph(Math.exp, -1.6, 2.6, {c: 'a', w: 2.4}),
            F([[x - 1, 0], [x, 0], [x, y]], 'c'),
            T([x - 0.5, 0], '1', {c: 'c', push: -Math.PI / 2}),
            D([x, y], '', {open: 1}),
          ], {ratio: 1}),
          P('Steps of x/n', [-0.5, 2.6], [-0.8, 8], [
            graph(Math.exp, -0.5, 2.6, {c: 'a', w: 2.4}),
            pts.map((p) => L([[p[0], 0], p], {c: 'b', dash: 1, w: 1})),
            L(pts, {c: 'b', w: 2}),
            pts.map((p) => D(p, '', {c: 'b', r: 3})),
          ], {ratio: 1}),
        ],
        stats: [['(1 + x/n)ⁿ', f((1 + x / n) ** n, 4)], ['eˣ', f(y, 4)], ['ratio', f((1 + x / n) ** n / y, 4)]],
        note: 'Slope equals height, so the triangle under the tangent has base 1. Moving on by δ therefore multiplies the height by about 1 + δ.',
      };
    },
  },

  complexCompounding: {
    title: 'The same idea with a complex rate',
    subtitle: 'Stack n similar triangles; each multiplies by 1 + z/n, which slightly stretches and slightly turns',
    fig: '2.21, 2.22 and 2.23',
    formula: '$e^z=\\lim_{n\\to\\infty}\\left(1+\\frac zn\\right)^n,\\qquad 1+\\epsilon\\approx\\left[1+\\mathrm{Re}(\\epsilon)\\right]\\angle\\,\\mathrm{Im}(\\epsilon)$',
    params: [
      S('n', 'triangles n', 1, 60, 1, 6, 'Watch the tip of the fan approach eᶻ.'),
      S('x', 'x = Re z', -1, 1, 0.01, 0.3, 'Total stretching.'),
      S('y', 'y = Im z', -3.14, 3.14, 0.01, 0.6, 'Total turning, in radians.'),
    ],
    compute({n, x, y}) {
      const z = [x, y];
      const a = add([1, 0], scale(z, 1 / n));
      const pts = C.range(n + 1).map((k) => C.ipow(a, k));
      const w = C.exp(z);
      return {
        panels: [P('Powers of a = 1 + z/n', ...fit([O, ...pts, w, add([1, 0], z)]), [
          pts.slice(1).map((p, k) => F([O, pts[k], p], k % 2 ? 'a' : 'b', {fo: 0.22, w: 0.7})),
          A([1, 0], add([1, 0], z), {c: 'c', label: 'z'}),
          L(pts, {w: 1.6}),
          n <= 12 ? pts.map((p) => D(p, '', {open: 1, r: 3})) : [],
          D([1, 0], '1', {at: [0, 1]}),
          D(pts[n], 'aⁿ', {at: [-1, -0.6]}),
          D(w, 'e^{z}', {c: 'd', r: 5, at: [1, 0.2]}),
        ])],
        stats: [['(1 + z/n)ⁿ', fz(pts[n], 3)], ['eᶻ', fz(w, 3)], ['error', f(abs(sub(pts[n], w)), 4)], ['turn per triangle', fdeg(arg(a), 2)]],
        note: 'Each triangle contributes a turn of about y/n and a stretch of about 1 + x/n. After n of them: angle y and length eˣ.',
      };
    },
  },

  coshSinh: {
    title: 'cosh and sinh',
    subtitle: 'One averages eˣ and e⁻ˣ; the other averages eˣ and −e⁻ˣ',
    fig: '2.24',
    formula: '$\\cosh x=\\dfrac{e^x+e^{-x}}2\\qquad \\sinh x=\\dfrac{e^x-e^{-x}}2$',
    params: [S('x', 'x', -2, 2, 0.01, 1.2, 'The bold curve always passes through the midpoint.')],
    compute({x}) {
      const view = [[-2.2, 2.2], [-5, 6]];
      const panel = (title, sign) => {
        const g = (t) => sign * Math.exp(-t);
        const m = (t) => (Math.exp(t) + g(t)) / 2;
        return P(title, ...view, [
          graph(Math.exp, -2.2, 2.2, {c: 'a', dash: 1}),
          graph(g, -2.2, 2.2, {c: 'b', dash: 1}),
          graph(m, -2.2, 2.2, {c: 'd', w: 3}),
          L([[x, Math.exp(x)], [x, g(x)]], {c: 'muted', w: 1.2}),
          D([x, Math.exp(x)], '', {c: 'a', open: 1}),
          D([x, g(x)], '', {c: 'b', open: 1}),
          D([x, m(x)], '', {c: 'd'}),
        ], {ratio: 1});
      };
      return {
        panels: [panel('cosh x (even)', 1), panel('sinh x (odd)', -1)],
        stats: [['cosh x', f(Math.cosh(x), 3)], ['sinh x', f(Math.sinh(x), 3)], ['cosh² − sinh²', f(Math.cosh(x) ** 2 - Math.sinh(x) ** 2)]],
        note: 'For large x the two curves are nearly the same, because e⁻ˣ has died away.',
      };
    },
  },

  sineSurface: {
    title: 'Sine and sinh are one surface',
    subtitle: 'Cut the modular surface of sin z along different lines',
    fig: '2.25',
    formula: '$|\\sin z|^2=\\sin^2x+\\sinh^2y,\\qquad \\sin(iy)=i\\sinh y$',
    params: [
      S('yaw', 'turn the view', 0, 360, 1, 130, '', DEG),
      S('x', 'cut at Re z', 0, 3.14, 0.01, 0, 'x = 0 shows |sinh y|, and x = π/2 ≈ 1.57 shows cosh y.'),
    ],
    compute({yaw, x}) {
      const cam = camera(rad(yaw), rad(26));
      const Y = 1.7;
      const h = (a, b) => abs(C.sin([a, b]));
      const at = (a, b, c) => cam.at(a - Math.PI / 2, b, c);
      const cut = C.sample((b) => [b, h(x, b)], -Y, Y, 90);
      return {
        panels: [
          P('Modular surface of sin z over 0 ≤ x ≤ π', [-2.9, 2.9], [-1.6, 3.6], [
            F([at(0, -Y, 0), at(Math.PI, -Y, 0), at(Math.PI, Y, 0), at(0, Y, 0)], 'muted', {fo: 0.1, w: 0.8}),
            surface(cam, (a, b) => [a - Math.PI / 2, b, h(a, b)], [0, Math.PI, 24], [-Y, Y, 28], (a, b, c) => c / 3.2),
            L(C.sample((a) => at(a, 0, h(a, 0)), 0, Math.PI, 60), {c: 'c', w: 2.8}),
            L(cut.map(([b, c]) => at(x, b, c)), {c: 'b', w: 2.8}),
            D(at(0, 0, 0), '0', {at: [0, 1]}),
            D(at(Math.PI, 0, 0), 'π', {at: [0, 1]}),
          ], {axes: false}),
          P(`Orange cut: |sin(${f(x)} + iy)|`, [-Y, Y], [-0.3, 3.2], [
            graph((b) => Math.abs(Math.sinh(b)), -Y, Y, {c: 'muted', dash: 1, w: 1.2}),
            graph(Math.cosh, -Y, Y, {c: 'muted', dash: 1, w: 1.2}),
            L(cut, {c: 'b', w: 2.8}),
          ], {ratio: 1}),
        ],
        stats: [['lowest point of the cut, sin x', f(Math.sin(x), 3)], ['height at y = 1', f(h(x, 1), 3)]],
        note: 'The green ridge is the familiar sin x. The cut always lies between the dashed curves |sinh y| and cosh y.',
      };
    },
  },

  cosEllipse: {
    title: 'Cosine sends horizontal lines to ellipses',
    subtitle: 'Two circular motions, opposite in direction and unequal in radius, add up to an ellipse',
    fig: '2.26',
    formula: '$\\cos(t-ic)=\\tfrac12e^{c}e^{it}+\\tfrac12e^{-c}e^{-it}=\\cosh c\\,\\cos t+i\\,\\sinh c\\,\\sin t$',
    params: [
      S('t', 't', 0, 6.28, 0.02, 1, 'z travels right along the line.', {loop: true}),
      S('c', 'c', 0, 1.4, 0.01, 0.6, 'Depth of the line below the real axis. c = 0 flattens the ellipse.'),
    ],
    compute({t, c}) {
      const a = Math.cosh(c);
      const b = Math.sinh(c);
      const p = pol(Math.exp(c) / 2, t);
      const q = pol(Math.exp(-c) / 2, -t);
      const w = add(p, q);
      return {
        panels: [
          P('z-plane: z = t − ic', [-6.8, 6.8], [-4, 4], [
            L([[-6.8, -c], [6.8, -c]], {c: 'a', w: 2.4}),
            L([[-6.8, c], [6.8, c]], {c: 'b', dash: 1, w: 1.4}),
            D([t, -c], 'z', {c: 'a', at: [0, 1]}),
            D([-t, c], '−z', {c: 'b', at: [0, -1]}),
          ]),
          PO('w-plane: w = cos z', 2.5, [
            CIR(O, Math.exp(c) / 2, {c: 'a', dash: 1, w: 1}),
            CIR(O, Math.exp(-c) / 2, {c: 'b', dash: 1, w: 1}),
            L(C.sample((s) => [a * Math.cos(s), b * Math.sin(s)], 0, TAU, 120), {c: 'd', w: 2.6}),
            A(O, p, {c: 'a'}),
            A(p, w, {c: 'b'}),
            D([1, 0], '1', {open: 1, at: [0, 1]}),
            D([-1, 0], '−1', {open: 1, at: [0, 1]}),
            D(w, 'cos z', {c: 'd'}),
          ]),
        ],
        stats: [['cos z', fz(w, 3)], ['half-axes', `${f(a)} and ${f(b)}`], ['distances to ±1', `sum = ${f(abs(sub(w, [1, 0])) + abs(add(w, [1, 0])))}`]],
        note: 'Blue arrow: half of e^(iz). Orange arrow: half of e^(−iz). Since cosh²c − sinh²c = 1, the foci are ±1 for every c.',
      };
    },
  },

  cosGrid: {
    title: 'The whole cosine grid',
    subtitle: 'Horizontal lines become confocal ellipses, vertical lines become confocal hyperbolas',
    fig: '2.27',
    formula: '$\\cos(x+iy)=\\cos x\\cosh y-i\\,\\sin x\\sinh y$',
    params: [
      S('s', 'morph', 0, 1, 0.01, 1, '0 shows the original grid, 1 shows its image.', {ms: 4000}),
      S('x', 'x', 0.05, 3.1, 0.01, 0.8, 'Chooses the hyperbola.'),
      S('y', 'y', -1.5, -0.05, 0.01, -0.8, 'Chooses the ellipse.'),
    ],
    compute({s, x, y}) {
      const go = (z) => C.lerp(z, C.cos(z), s);
      const Y = -1.6;
      const us = C.range(13).map((k) => (Math.PI * k) / 12);
      const vs = C.range(9).map((k) => (Y * k) / 8);
      const draw = (map) => [
        us.map((u) => L(C.sample((v) => map([u, v]), Y, 0, 40), {c: 'a', w: 0.8})),
        vs.map((v) => L(C.sample((u) => map([u, v]), 0, Math.PI, 60), {c: 'b', w: 0.8})),
        F(dense(tee(2.1, -1.3, 0.2)).map(map), 'ink', {fo: 0.85}),
        L(C.sample((v) => map([x, v]), Y, 0, 50), {c: 'a', w: 2.8}),
        L(C.sample((u) => map([u, y]), 0, Math.PI, 70), {c: 'b', w: 2.8}),
      ];
      const z = [x, y];
      return {
        panels: [
          P('z-plane', [-0.5, 3.6], [-2.1, 2], [draw((p) => p), D(z, 'z', {c: 'd', at: [1, 1]})]),
          PO('w-plane, w = cos z', 3.4, [
            s === 1 ? L(C.sample((u) => C.cos([u, y]), 0, TAU, 120), {c: 'b', dash: 1, w: 1.2}) : [],
            s === 1 ? L(C.sample((v) => C.cos([x, v]), Y, -Y, 80), {c: 'a', dash: 1, w: 1.2}) : [],
            draw(go),
            s === 1 ? [D([1, 0], '1', {open: 1, at: [0, 1]}), D([-1, 0], '−1', {open: 1, at: [0, 1]})] : [],
            D(go(z), 'w', {c: 'd', at: [1, -1]}),
          ]),
        ],
        stats: [['cos z', fz(C.cos(z), 3)], ['ellipse half-axes', `${f(Math.cosh(y))}, ${f(Math.abs(Math.sinh(y)))}`], ['hyperbola', `(u/${f(Math.cos(x))})² − (v/${f(Math.sin(x))})² = 1`]],
        note: 'The two families cross at right angles everywhere, just as the original grid lines do.',
      };
    },
  },

  binomialSeries: {
    title: 'Where a root’s power series must stop',
    subtitle: 'Branch points limit convergence even when the function stays finite',
    fig: '2.33 and 2.34',
    formula: '$(1+z)^m=1+mz+\\frac{m(m-1)}{2!}z^2+\\frac{m(m-1)(m-2)}{3!}z^3+\\cdots\\qquad(|z|<1)$',
    params: [
      {key: 'g', label: 'function', default: 0, options: [{value: 0, label: 'cube root of 1 + x'}, {value: 1, label: 'square root of 1 + x²'}]},
      S('n', 'terms after the first', 0, 30, 1, 6),
    ],
    compute({g, n}) {
      const c = binom(g ? 0.5 : 1 / 3, n);
      const exact = (x) => (g ? Math.sqrt(1 + x * x) : Math.cbrt(1 + x));
      const approx = (x) => sum(n, (k) => c[k] * (g ? x * x : x) ** k);
      const pts = g ? [[0, 1], [0, -1]] : [[-1, 0]];
      return {
        panels: [
          P('Function (blue) and polynomial (dashed)', [-2, 2], [-1.5, 2.5], [
            F([[-1, -1.5], [1, -1.5], [1, 2.5], [-1, 2.5]], 'c', {fo: 0.08, w: 0}),
            graph(exact, -2, 2, {c: 'a', w: 2.6}, 240),
            graph(approx, -2, 2, {c: 'b', dash: 1}),
          ]),
          PO('Disc of convergence and branch points', 2, [
            F(arc(O, 1, 0, TAU, 90), 'c', {fo: 0.15, dash: 1}),
            L([[-1, 0], [1, 0]], {w: 4}),
            pts.map((p) => D(p, g ? (p[1] > 0 ? 'i' : '−i') : '−1', {c: 'b', r: 5})),
          ]),
        ],
        stats: [['error at x = 0.8', f(Math.abs(exact(0.8) - approx(0.8)), 4)], ['polynomial at x = 1.5', f(approx(1.5), 2)], ['exact at x = 1.5', f(exact(1.5), 2)]],
        note: g
          ? 'On the real line √(1 + x²) has no flaw at all. Its branch points sit at ±i, at distance 1.'
          : 'Near z = −1 no single-valued branch of the cube root exists, so no power series can reach past it.',
      };
    },
  },
};

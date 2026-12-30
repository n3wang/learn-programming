import {AMBER, BLUE, GRAY, GREEN, INK, RED, circle, dot, line, poly, r, series, sketch, t} from './lib';

const FLUID = [
  ['1 bar', 958, 0.6],
  ['70 bar', 740, 36.5],
  ['155 bar', 594, 102],
];

const voidFraction = (x, S, rv, rl) => (x <= 0 ? 0 : 1 / (1 + S * (rv / rl) * ((1 - x) / x)));

export default {
  void: {
    id: 'hb/ch042/void',
    title: 'A little mass, a lot of room',
    subtitle: 'Steam and water at three pressures',
    formula: '$\\alpha = \\left[1 + S\\frac{\\rho_v}{\\rho_l}\\frac{1-x}{x}\\right]^{-1}$',
    params: [
      {key: 'x', label: 'quality', meaning: 'Vapour share of the mass flow.', min: 0.005, max: 0.8, step: 0.005, default: 0.05},
      {key: 'S', label: 'slip', meaning: 'Vapour speed over liquid speed.', min: 1, max: 6, step: 0.5, default: 1},
      {key: 'p', label: 'pressure case', meaning: '0 = 1 bar, 1 = 70 bar, 2 = 155 bar.', min: 0, max: 2, step: 1, default: 1},
    ],
    compute: ({x, S, p}) => {
      const [name, rl, rv] = FLUID[p];
      const a = voidFraction(x, S, rv, rl);
      const px = (q) => 70 + q * 460;
      const py = (v) => 200 - v * 180;
      const curve = Array.from({length: 161}, (_, i) => [px(i / 200), py(voidFraction(i / 200, S, rv, rl))]);
      return {
        chartType: 'line',
        yLabel: 'void fraction against quality',
        series: series(0.005, 0.8, 30, (q) => voidFraction(q, S, rv, rl), x),
        sketch: sketch([
          line(70, 200, 450, 200, GRAY, {w: 2}),
          line(70, 200, 70, 14, GRAY, {w: 2}),
          line(70, 200, 438, 56, GRAY, {w: 1, dash: true}),
          poly(curve, BLUE, 5),
          dot(px(x), py(a), RED, 9),
          t(450, 222, 'quality x', {a: 'end', z: 16, c: GRAY}),
          t(78, 20, 'void α', {a: 'start', z: 16, c: GRAY}),
          t(625, 70, name, {a: 'end', b: 1, z: 22, c: AMBER}),
          t(625, 112, `α = ${r(100 * a, 0)} %`, {a: 'end', b: 1, z: 26, c: BLUE}),
          t(625, 146, `by mass ${r(100 * x, 1)} %`, {a: 'end', z: 18}),
        ]),
        stats: [
          {label: 'void fraction', value: r(a, 3)},
          {label: 'density ratio', value: r(rl / rv, 0)},
          {label: 'homogeneous friction multiplier', value: r(1 + x * (rl / rv - 1), 1)},
        ],
        note: 'Higher pressure or more slip pulls the curve down toward the diagonal.',
      };
    },
  },
  excursive: {
    id: 'hb/ch042/excursive',
    title: 'Will the flow run away?',
    subtitle: 'An S-shaped boiling curve and a supply through its middle point',
    formula: '$\\text{unstable if } \\Delta p_{system}\\text{ slope} < \\Delta p_{ext}\\text{ slope}$',
    params: [
      {key: 'm', label: 'supply slope', meaning: '0 = constant pressure; very negative = positive-displacement pump.', min: -8, max: 0, step: 0.25, default: 0},
    ],
    compute: ({m}) => {
      const sys = (w) => w * w * w - 6 * w * w + 11 * w;
      const ext = (w) => 6 + m * (w - 2);
      const stable = m < -1;
      const others = m > -1 ? [2 - Math.sqrt(1 + m), 2 + Math.sqrt(1 + m)] : [];
      const px = (w) => 70 + w * 95;
      const py = (v) => 205 - v * 15;
      const clip = (pts) => pts.filter(([, y]) => y >= 12 && y <= 205);
      return {
        chartType: 'line',
        yLabel: 'pressure drop against flow',
        series: series(0, 4, 30, sys, 2),
        sketch: sketch([
          line(70, 205, 460, 205, GRAY, {w: 2}),
          line(70, 205, 70, 14, GRAY, {w: 2}),
          poly(clip(Array.from({length: 101}, (_, i) => [px(i / 25), py(sys(i / 25))])), BLUE, 5),
          poly(clip(Array.from({length: 401}, (_, i) => [px(i / 100), py(ext(i / 100))])), AMBER, 4),
          dot(px(2), py(6), stable ? GREEN : RED, 10),
          ...others.map((w) => dot(px(w), py(sys(w)), GREEN, 8)),
          t(460, 224, 'flow w', {a: 'end', z: 16, c: GRAY}),
          t(78, 20, 'Δp', {a: 'start', z: 16, c: GRAY}),
          t(625, 80, stable ? 'stable' : 'unstable', {a: 'end', b: 1, z: 28, c: stable ? GREEN : RED}),
          t(625, 116, 'system slope −1', {a: 'end', z: 18, c: BLUE}),
          t(625, 144, `supply slope ${r(m, 2)}`, {a: 'end', z: 18, c: AMBER}),
        ]),
        stats: [
          {label: 'middle point', value: stable ? 'holds' : 'runs away'},
          {label: 'other operating flows', value: others.length ? others.map((w) => r(w, 2)).join(' and ') : 'none'},
        ],
        note: 'Make the supply steeper than the falling part of the boiling curve and only one operating point remains.',
      };
    },
  },
};

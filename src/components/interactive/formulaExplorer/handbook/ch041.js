import {AMBER, BLUE, GRAY, GREEN, INK, RED, circle, dot, line, poly, r, series, sketch, t} from './lib';

const NAMES = ['one pump', 'two in series', 'two in parallel'];

export default {
  operating: {
    id: 'hb/ch041/operating',
    title: 'Where do pump and system meet?',
    subtitle: 'One pump: H = 40 − 0.004 Q² (m, Q in L/s)',
    formula: '$H_{system} = H_{static} + kQ^2$',
    params: [
      {key: 'mode', label: 'arrangement', meaning: '0 = one pump, 1 = series, 2 = parallel.', min: 0, max: 2, step: 1, default: 0},
      {key: 'Hs', label: 'static (m)', meaning: 'Lift the system needs even at no flow.', min: 0, max: 35, step: 1, default: 10},
      {key: 'k', label: 'k (×10⁻³)', meaning: 'Friction of the piping.', min: 1, max: 30, step: 1, default: 6},
    ],
    compute: ({mode, Hs, k}) => {
      const pump = (Q, m = mode) => (m === 1 ? 2 * (40 - 0.004 * Q * Q) : m === 2 ? 40 - 0.001 * Q * Q : 40 - 0.004 * Q * Q);
      const sys = (Q) => Hs + (k / 1000) * Q * Q;
      const solve = (m) => {
        const a = m === 1 ? 0.008 : m === 2 ? 0.001 : 0.004;
        const h0 = m === 1 ? 80 : 40;
        return Math.sqrt(Math.max(h0 - Hs, 0) / (a + k / 1000));
      };
      const Q = solve(mode);
      const H = sys(Q);
      const px = (q) => 70 + q * 2;
      const py = (h) => 200 - h * 2.2;
      const curve = (f) => Array.from({length: 101}, (_, i) => [px(i * 2), py(f(i * 2))]).filter(([, y]) => y >= 12 && y <= 200);
      return {
        chartType: 'line',
        yLabel: 'flow, L/s; height is system head, m',
        series: series(0, 120, 30, sys, Q),
        sketch: sketch([
          line(70, 200, 470, 200, GRAY, {w: 2}),
          line(70, 200, 70, 14, GRAY, {w: 2}),
          t(470, 222, 'flow', {a: 'end', z: 16, c: GRAY}),
          t(78, 20, 'head', {a: 'start', z: 16, c: GRAY}),
          mode ? poly(curve((q) => pump(q, 0)), GRAY, 2) : '',
          poly(curve(pump), BLUE, 5),
          poly(curve(sys), AMBER, 4),
          dot(px(Q), py(H), RED, 9),
          t(625, 60, NAMES[mode], {a: 'end', b: 1, z: 22, c: BLUE}),
          t(625, 100, `Q = ${r(Q, 0)} L/s`, {a: 'end', b: 1, z: 22}),
          t(625, 132, `H = ${r(H, 1)} m`, {a: 'end', z: 20}),
        ]),
        stats: [
          {label: 'flow', value: `${r(Q, 1)} L/s`},
          {label: 'head', value: `${r(H, 1)} m`},
          {label: 'single pump would give', value: `${r(solve(0), 1)} L/s`},
        ],
        note: 'Parallel helps most on a flat system curve; series on a steep or high-lift one. Neither simply doubles.',
      };
    },
  },
};

import {AMBER, BLUE, GRAY, GREEN, INK, RED, dot, line, poly, r, series, sketch, t} from './lib';

const axes = (xl, yl) => [line(60, 190, 590, 190, GRAY, {w: 2}), line(60, 190, 60, 15, GRAY, {w: 2}), t(325, 222, xl, {c: GRAY}), t(70, 20, yl, {c: GRAY, a: 'start'})];
const grid = (from, to, n) => Array.from({length: n + 1}, (_, i) => from + ((to - from) * i) / n);

export default {
  arrhenius: {
    id: 'hb/ch078/arrhenius',
    title: 'Temperature and rate',
    subtitle: 'Rate constant relative to its value at 300 K',
    formula: '$k/k_{300} = e^{-(E/R)(1/T - 1/300)}$',
    params: [
      {key: 'E', label: 'activation energy (kJ/mol)', meaning: 'Height of the barrier.', min: 20, max: 120, step: 5, default: 55},
      {key: 'T', label: 'temperature (K)', meaning: 'Reaction temperature.', min: 300, max: 400, step: 5, default: 320},
    ],
    compute: ({E, T}) => {
      const rel = (k) => Math.exp((-(E * 1000) / 8.314) * (1 / k - 1 / 300));
      const top = Math.log10(rel(400));
      const x = (k) => 60 + ((k - 300) / 100) * 520;
      const y = (v) => 190 - (Math.log10(v) / Math.max(top, 1)) * 165;
      return {
        chartType: 'line',
        yLabel: 'k relative to 300 K',
        series: series(300, 400, 20, rel, T),
        sketch: sketch([
          ...axes('temperature, 300 to 400 K', 'k (log scale)'),
          poly(grid(300, 400, 40).map((k) => [x(k), y(rel(k))]), BLUE, 4),
          dot(x(T), y(rel(T)), RED, 8),
          t(320, 60, `${r(rel(T), 1)} × faster`, {c: INK, b: true, z: 22}),
        ]),
        stats: [
          {label: 'speed-up', value: `${r(rel(T), 2)} ×`},
          {label: 'next 10 K gives', value: `${r(rel(T + 10) / rel(T), 2)} ×`},
        ],
        note: 'The “doubles every 10 K” rule holds only near E ≈ 55 kJ/mol at room temperature.',
      };
    },
  },
  series: {
    id: 'hb/ch078/series',
    title: 'Consecutive reaction A → B → D',
    subtitle: 'Both first order, starting with A only',
    formula: '$C_B = \\dfrac{k_1}{k_2-k_1}(e^{-k_1t}-e^{-k_2t})$',
    params: [
      {key: 'k1', label: 'k₁ (1/min)', meaning: 'A to B.', min: 0.1, max: 2, step: 0.1, default: 0.8},
      {key: 'k2', label: 'k₂ (1/min)', meaning: 'B to D.', min: 0.1, max: 2, step: 0.1, default: 0.4},
      {key: 't', label: 'time (min)', meaning: 'When you stop the batch.', min: 0, max: 10, step: 0.1, default: 1.7},
    ],
    compute: ({k1, k2, t: time}) => {
      const K2 = Math.abs(k2 - k1) < 1e-6 ? k2 + 1e-4 : k2;
      const A = (s) => Math.exp(-k1 * s);
      const B = (s) => (k1 / (K2 - k1)) * (Math.exp(-k1 * s) - Math.exp(-K2 * s));
      const D = (s) => 1 - A(s) - B(s);
      const best = Math.log(K2 / k1) / (K2 - k1);
      const x = (s) => 60 + (s / 10) * 520;
      const y = (c) => 190 - c * 165;
      const curve = (f, c) => poly(grid(0, 10, 80).map((s) => [x(s), y(f(s))]), c, 4);
      return {
        chartType: 'line',
        yLabel: 'fraction present as B against time',
        series: series(0, 10, 40, B, time),
        sketch: sketch([
          ...axes('time, 0 to 10 min', 'fraction'),
          curve(A, BLUE),
          curve(B, AMBER),
          curve(D, GREEN),
          line(x(time), 190, x(time), 25, RED, {w: 2, dash: true}),
          dot(x(Math.min(best, 10)), y(B(Math.min(best, 10))), RED, 7),
          t(560, 40, 'A', {c: BLUE, a: 'end', b: true}),
          t(560, 60, 'B', {c: AMBER, a: 'end', b: true}),
          t(560, 80, 'D', {c: GREEN, a: 'end', b: true}),
        ]),
        stats: [
          {label: 'B now', value: `${r(B(time) * 100, 0)} %`},
          {label: 'best time', value: `${r(best, 2)} min`},
          {label: 'most B', value: `${r(B(best) * 100, 0)} %`},
        ],
        note: 'Stop too late and the wanted intermediate is gone.',
      };
    },
  },
};

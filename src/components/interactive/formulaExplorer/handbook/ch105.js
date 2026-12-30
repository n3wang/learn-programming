import {AMBER, BLUE, GRAY, GREEN, INK, RED, circle, line, poly, r, range, series, sketch, t} from './lib';

// Repeatable bell shaped noise with unit variance.
function noise(seed) {
  let s = seed;
  const u = () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
  return () => {
    let v = 0;
    for (let i = 0; i < 12; i++) v += u();
    return v - 6;
  };
}

export default {
  alias: {
    id: 'hb/ch105/alias',
    title: 'Watch a frequency fold',
    subtitle: 'Sampling once per second',
    formula: '$f_a = |f - f_s\\,\\mathrm{round}(f/f_s)|$',
    params: [{key: 'f', label: 'signal frequency (Hz)', meaning: 'Above 0.5 Hz it aliases.', min: 0.05, max: 2, step: 0.05, default: 0.9}],
    compute: ({f}) => {
      const signed = f - Math.round(f);
      const fa = Math.abs(signed);
      const x = (v) => 50 + (v / 10) * 570;
      const y = (v) => 100 - v * 75;
      const times = range(0, 10, 0.02);
      return {
        chartType: 'line',
        yLabel: 'apparent frequency against f',
        series: series(0, 2, 81, (v) => Math.abs(v - Math.round(v)), f),
        sketch: sketch([
          line(50, y(0), 620, y(0), GRAY, {w: 2}),
          poly(times.map((v) => [x(v), y(Math.sin(2 * Math.PI * f * v))]), BLUE, 2),
          poly(times.map((v) => [x(v), y(Math.sin(2 * Math.PI * signed * v))]), AMBER, 3),
          ...range(0, 10, 1).map((k) => circle(x(k), y(Math.sin(2 * Math.PI * f * k)), 6, RED)),
          t(330, 205, `looks like ${r(fa, 2)} Hz`, {b: 1, z: 20}),
        ]),
        stats: [
          {label: 'apparent frequency', value: `${r(fa, 2)} Hz`},
          {label: 'aliased?', value: f > 0.5 ? 'yes' : 'no'},
        ],
        note: 'Both waves pass through every red sample: the samples cannot tell them apart.',
      };
    },
  },
  kalman: {
    id: 'hb/ch105/kalman',
    title: 'Run the filter',
    subtitle: 'x = a·x + v, y = x + w',
    formula: '$K = \\dfrac{aP}{r + P}$',
    params: [
      {key: 'a', label: 'a', meaning: 'State memory.', min: 0.5, max: 1, step: 0.05, default: 0.95},
      {key: 'q', label: 'process variance q', meaning: 'How much the state wanders.', min: 0, max: 4, step: 0.25, default: 1},
      {key: 'm', label: 'measurement variance r', meaning: 'How noisy the sensor is.', min: 0.25, max: 16, step: 0.25, default: 1},
    ],
    compute: ({a, q, m}) => {
      const nv = noise(7);
      const nw = noise(101);
      let x = 0;
      let xh = 0;
      let P = 1;
      let K = 0;
      const xs = [];
      const ys = [];
      const es = [];
      for (let k = 0; k < 60; k++) {
        const yk = x + Math.sqrt(m) * nw();
        xs.push(x);
        ys.push(yk);
        es.push(xh);
        K = (a * P) / (m + P);
        xh = a * xh - K * (xh - yk);
        P = a * a * P + q - (a * P) ** 2 / (m + P);
        x = a * x + Math.sqrt(q) * nv();
      }
      const top = Math.max(1, ...ys.map(Math.abs), ...xs.map(Math.abs));
      const px = (k) => 50 + (k / 59) * 570;
      const py = (v) => 100 - (v / top) * 85;
      return {
        chartType: 'line',
        yLabel: 'estimate against sample',
        series: series(0, 59, 60, (k) => es[Math.round(k)], 59),
        sketch: sketch([
          line(50, 100, 620, 100, GRAY, {w: 1.5}),
          ...ys.map((v, k) => circle(px(k), py(v), 3, AMBER, AMBER, 1)),
          poly(xs.map((v, k) => [px(k), py(v)]), GRAY, 3),
          poly(es.map((v, k) => [px(k), py(v)]), BLUE, 3),
          t(130, 208, '● measured', {c: AMBER, b: 1, z: 16}),
          t(330, 208, 'true state', {c: GRAY, b: 1, z: 16}),
          t(520, 208, 'estimate', {c: BLUE, b: 1, z: 16}),
        ]),
        stats: [
          {label: 'gain K', value: r(K, 3)},
          {label: 'error variance P', value: r(P, 3)},
        ],
        note: 'A noisy sensor lowers K: the filter trusts its model more than the measurement.',
      };
    },
  },
};

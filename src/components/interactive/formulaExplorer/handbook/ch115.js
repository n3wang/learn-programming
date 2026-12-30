import {AMBER, BLUE, GRAY, GREEN, INK, RED, line, poly, r, range, series, sketch, t} from './lib';

const PARTS = [
  {name: 'OP-07', sr: 0.3},
  {name: 'LF411', sr: 15},
  {name: 'OP-177F', sr: 0.3},
];

export default {
  finite: {
    id: 'hb/ch115/finite',
    title: 'How ideal is it?',
    subtitle: 'Inverting amplifier with finite open-loop gain',
    formula: '$A = -K \\big/ \\left(1 + \\dfrac{1+K}{a}\\right),\\; K = R_2/R_1$',
    params: [
      {key: 'k', label: 'R2 / R1', meaning: 'Ideal gain magnitude.', min: 1, max: 1000, step: 1, default: 100},
      {key: 'la', label: 'log₁₀ of a', meaning: '5 means a gain of 100 000.', min: 2, max: 7, step: 0.5, default: 3},
    ],
    compute: ({k, la}) => {
      const gain = (v) => k / (1 + (1 + k) / 10 ** v);
      const g = gain(la);
      const share = g / k;
      return {
        chartType: 'line',
        yLabel: 'gain magnitude against log₁₀ a',
        series: series(2, 7, 51, gain, la),
        sketch: sketch([
          t(60, 45, 'ideal', {a: 'start', z: 20}),
          `<rect x="60" y="55" width="540" height="40" fill="${GRAY}"/>`,
          t(60, 135, 'actual', {a: 'start', z: 20}),
          `<rect x="60" y="145" width="${540 * share}" height="40" fill="${share > 0.99 ? GREEN : share > 0.9 ? AMBER : RED}"/>`,
          t(600, 45, `${k}`, {a: 'end', z: 20, b: 1}),
          t(600, 135, `${r(g, 2)}`, {a: 'end', z: 20, b: 1}),
        ]),
        stats: [
          {label: 'actual gain', value: `−${r(g, 3)}`},
          {label: 'error', value: `${r(100 * (1 - share), 3)} %`},
          {label: 'return ratio', value: r(10 ** la / (1 + k), 1)},
        ],
        note: 'The error is small when the return ratio a/(1+K) is large.',
      };
    },
  },
  slew: {
    id: 'hb/ch115/slew',
    title: 'Slew-rate limit',
    subtitle: 'A sine asked of the output, and what it can deliver',
    formula: '$\\text{needed slope} = 2\\pi f V_p$',
    params: [
      {key: 'p', label: 'part 0 to 2', meaning: 'OP-07, LF411, OP-177F.', min: 0, max: 2, step: 1, default: 0},
      {key: 'v', label: 'peak (V)', meaning: 'Output amplitude.', min: 1, max: 10, step: 1, default: 5},
      {key: 'f', label: 'frequency (kHz)', meaning: 'Sine frequency.', min: 1, max: 100, step: 1, default: 20},
    ],
    compute: ({p, v, f}) => {
      const part = PARTS[p];
      const sr = part.sr * 1e6;
      const w = 2 * Math.PI * f * 1000;
      const T = 1 / (f * 1000);
      const n = 600;
      const dt = (2 * T) / n;
      const want = (i) => v * Math.sin(w * i * dt);
      let y = 0;
      const got = [];
      for (let i = 0; i < 5 * n; i += 1) {
        y += Math.max(-sr * dt, Math.min(sr * dt, want(i) - y));
        if (i >= 4 * n) got.push(y);
      }
      const x = (i) => 60 + (i / n) * 540;
      const py = (val) => 110 - val * 8;
      const need = (w * v) / 1e6;
      return {
        chartType: 'line',
        yLabel: 'largest clean peak (V) against frequency (kHz)',
        series: series(1, 100, 100, (q) => Math.min(13, sr / (2 * Math.PI * q * 1000)), f),
        sketch: sketch([
          line(60, 110, 600, 110, INK, {w: 1}),
          poly(range(0, n, 3).map((i) => [x(i), py(want(i))]), GRAY, 3),
          poly(got.filter((_, i) => i % 3 === 0).map((val, i) => [x(i * 3), py(val)]), need > part.sr ? RED : GREEN, 4),
          t(60, 24, part.name, {a: 'start', b: 1, z: 22}),
          t(600, 24, need > part.sr ? 'distorted' : 'clean', {a: 'end', b: 1, z: 22, c: need > part.sr ? RED : GREEN}),
        ]),
        stats: [
          {label: 'slope needed', value: `${r(need, 2)} V/µs`},
          {label: 'slew rate', value: `${part.sr} V/µs`},
        ],
        note: 'Raising either the amplitude or the frequency asks for a steeper slope.',
      };
    },
  },
};

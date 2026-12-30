import {AMBER, BLUE, GRAY, GREEN, INK, RED, box, line, path, poly, r, range, series, sketch, t} from './lib';

const NAMES = ['black', 'brown', 'red', 'orange', 'yellow', 'green', 'blue', 'violet', 'gray', 'white'];
const FILL = ['#111111', '#7c4a1e', '#dc2626', '#f97316', '#facc15', '#16a34a', '#2563eb', '#7c3aed', '#9ca3af', '#f9fafb'];

const eng = (v) => (v >= 1e6 ? `${r(v / 1e6, 2)} MΩ` : v >= 1e3 ? `${r(v / 1e3, 2)} kΩ` : `${r(v, 2)} Ω`);
const band = (x, c) => `<rect x="${x}" y="40" width="34" height="100" fill="${c}" stroke="${INK}" stroke-width="1.5"/>`;

// Series L feeding R in parallel with C, as a fraction of the DC resistance.
const zmag = (R, L, C, f) => {
  const w = 2 * Math.PI * f;
  const d = 1 + (w * R * C) ** 2;
  return Math.hypot(R / d, w * L - (w * C * R * R) / d) / R;
};

export default {
  color: {
    id: 'hb/ch106/color',
    title: 'Paint a resistor',
    subtitle: 'Two digits, a multiplier and a tolerance',
    formula: '$R = (10a + b)\\times 10^{m}$',
    params: [
      {key: 'a', label: 'first band', meaning: 'First digit.', min: 1, max: 9, step: 1, default: 4},
      {key: 'b', label: 'second band', meaning: 'Second digit.', min: 0, max: 9, step: 1, default: 7},
      {key: 'm', label: 'multiplier band', meaning: 'Power of ten.', min: 0, max: 7, step: 1, default: 2},
      {key: 'g', label: 'tolerance: 0 gold, 1 silver', meaning: 'Fourth band.', min: 0, max: 1, step: 1, default: 0},
    ],
    compute: ({a, b, m, g}) => {
      const ohms = (10 * a + b) * 10 ** m;
      const tol = g ? 10 : 5;
      return {
        chartType: 'line',
        yLabel: 'value against multiplier exponent',
        series: series(0, 7, 8, (k) => (10 * a + b) * 10 ** Math.round(k), m),
        sketch: sketch([
          line(20, 90, 110, 90, GRAY, {w: 6}),
          line(550, 90, 640, 90, GRAY, {w: 6}),
          `<rect x="110" y="40" width="440" height="100" rx="30" fill="#fde9c8" stroke="${INK}" stroke-width="3"/>`,
          band(160, FILL[a]),
          band(220, FILL[b]),
          band(280, FILL[m]),
          band(470, g ? '#cbd5e1' : '#d4a017'),
          t(177, 160, NAMES[a], {z: 15}),
          t(237, 175, NAMES[b], {z: 15}),
          t(297, 160, NAMES[m], {z: 15}),
          t(487, 160, g ? 'silver' : 'gold', {z: 15}),
          t(330, 205, `${eng(ohms)} ± ${tol}%`, {b: 1, z: 24}),
        ]),
        stats: [
          {label: 'value', value: eng(ohms)},
          {label: 'allowed range', value: `${eng(ohms * (1 - tol / 100))} to ${eng(ohms * (1 + tol / 100))}`},
        ],
        note: 'The first band is the one closest to an end.',
      };
    },
  },
  parasitic: {
    id: 'hb/ch106/parasitic',
    title: 'When a resistor stops being one',
    subtitle: 'R in parallel with C, then L in series',
    formula: '$Z = j\\omega L + \\dfrac{R}{1 + j\\omega RC}$',
    params: [
      {key: 'e', label: 'log₁₀ R (Ω)', meaning: '2 is 100 Ω, 6 is 1 MΩ.', min: 1, max: 6, step: 0.5, default: 4},
      {key: 'C', label: 'parasitic C (pF)', meaning: 'Across the body.', min: 0.1, max: 2, step: 0.1, default: 0.2},
      {key: 'L', label: 'parasitic L (nH)', meaning: 'Mostly the leads.', min: 1, max: 50, step: 1, default: 20},
      {key: 'u', label: 'log₁₀ f (MHz)', meaning: '0 is 1 MHz, 3 is 1 GHz.', min: 0, max: 3, step: 0.1, default: 2},
    ],
    compute: ({e, C, L, u}) => {
      const R = 10 ** e;
      const at = (v) => 100 * zmag(R, L * 1e-9, C * 1e-12, 10 ** v * 1e6);
      const x = (v) => 70 + (v / 3) * 540;
      const y = (v) => 180 - (Math.min(200, v) / 200) * 160;
      return {
        chartType: 'line',
        yLabel: '|Z| (% of R) against log₁₀ f (MHz)',
        series: series(0, 3, 31, at, u),
        sketch: sketch([
          line(70, 180, 610, 180, INK, {w: 2}),
          line(70, 20, 70, 180, INK, {w: 2}),
          line(70, y(100), 610, y(100), GRAY, {w: 2, d: 1}),
          t(40, y(100), '100%', {z: 14}),
          poly(range(0, 3, 0.03).map((v) => [x(v), y(at(v))]), BLUE, 4),
          line(x(u), 20, x(u), 180, AMBER, {w: 2, d: 1}),
          t(70, 200, '1 MHz', {z: 15}),
          t(610, 200, '1 GHz', {z: 15}),
        ]),
        stats: [
          {label: '|Z| / R', value: `${r(at(u), 1)} %`},
          {label: 'RC corner', value: `${r(1 / (2 * Math.PI * R * C * 1e-12) / 1e6, 2)} MHz`},
        ],
        note: 'Large values droop because of C; small values rise because of L.',
      };
    },
  },
};

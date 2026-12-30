import {AMBER, BLUE, GRAY, GREEN, INK, RED, line, poly, r, range, series, sketch, t} from './lib';

const rad = (d) => (d * Math.PI) / 180;

export default {
  power: {
    id: 'hb/ch110/power',
    title: 'Three pulses make a flat line',
    subtitle: 'Per unit |V||I| = 1',
    formula: '$p_k = \\cos\\beta + \\cos(2\\omega t - \\beta - 240^\\circ (k-1))$',
    params: [
      {key: 'b', label: 'load angle (°)', meaning: 'Voltage leads current by this.', min: 0, max: 90, step: 5, default: 30},
      {key: 'n', label: 'phases shown', meaning: '1, 2 or all 3.', min: 1, max: 3, step: 1, default: 3},
    ],
    compute: ({b, n}) => {
      const p = (k, wt) => Math.cos(rad(b)) + Math.cos(rad(2 * wt - b - 240 * k));
      const total = (wt) => Array.from({length: n}, (_, k) => p(k, wt)).reduce((a, v) => a + v, 0);
      const x = (wt) => 60 + wt * 1.5;
      const y = (v) => 150 - v * 40;
      const colors = [BLUE, AMBER, GREEN];
      return {
        chartType: 'line',
        yLabel: 'total power (per unit) against ωt (°)',
        series: series(0, 360, 37, total, 0),
        sketch: sketch([
          line(60, y(0), 610, y(0), INK, {w: 1.5}),
          line(60, 20, 60, 200, INK, {w: 1.5}),
          Array.from({length: n}, (_, k) => poly(range(0, 360, 4).map((d) => [x(d), y(p(k, d))]), colors[k], 2)),
          poly(range(0, 360, 4).map((d) => [x(d), y(total(d))]), RED, 5),
          t(560, 22, 'total', {c: RED, b: 1, z: 18}),
          t(335, 205, n === 3 ? `constant: 3 cos ${b}° = ${r(3 * Math.cos(rad(b)), 2)}` : 'still pulsing', {z: 19, b: 1}),
        ]),
        stats: [
          {label: 'average total', value: `${r(n * Math.cos(rad(b)), 2)}`},
          {label: 'ripple', value: n === 3 ? '0' : '1 (peak)'},
        ],
        note: 'Each phase swings at twice line frequency; only all three together cancel.',
      };
    },
  },
  line: {
    id: 'hb/ch110/line',
    title: 'What the line wastes',
    subtitle: '120 V phase, load 20 + j5 Ω',
    formula: '$|I| = \\dfrac{|V|}{|Z + Z_l|}$',
    params: [
      {key: 'R', label: 'line R (Ω)', meaning: '0.1 in the example.', min: 0, max: 5, step: 0.1, default: 0.1},
      {key: 'X', label: 'line X (Ω)', meaning: '0.2 in the example.', min: 0, max: 5, step: 0.1, default: 0.2},
    ],
    compute: ({R, X}) => {
      const I = 120 / Math.hypot(20 + R, 5 + X);
      const load = 3 * I * I * 20;
      const loss = 3 * I * I * R;
      const w = 500 / (3 * (120 * 120 / 425) * 20);
      return {
        chartType: 'line',
        yLabel: 'load power (W) against line resistance (Ω)',
        series: series(0, 5, 26, (v) => 3 * 20 * (120 / Math.hypot(20 + v, 5 + X)) ** 2, R),
        sketch: sketch([
          `<rect x="80" y="55" width="${load * w}" height="50" fill="${BLUE}"/>`,
          `<rect x="80" y="125" width="${Math.max(2, loss * w)}" height="50" fill="${RED}"/>`,
          t(90, 40, `load: ${r(load, 0)} W`, {a: 'start', b: 1, z: 20, c: BLUE}),
          t(90, 195, `lines: ${r(loss, 1)} W`, {a: 'start', b: 1, z: 20, c: RED}),
          t(470, 150, `${r((100 * R) / (20 + R), 1)}% lost`, {b: 1, z: 30}),
        ]),
        stats: [
          {label: 'line current', value: `${r(I, 2)} A`},
          {label: 'load voltage', value: `${r(I * Math.hypot(20, 5), 1)} V`},
          {label: 'loss share', value: `${r((100 * R) / (20 + R), 1)} %`},
        ],
        note: 'Line reactance lowers the load voltage but wastes no average power itself.',
      };
    },
  },
};

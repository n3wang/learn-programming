import {AMBER, BLUE, GRAY, GREEN, INK, RED, dot, line, poly, r, series, sketch, t} from './lib';

const axes = (xl, yl) => [line(60, 190, 590, 190, GRAY, {w: 2}), line(60, 190, 60, 15, GRAY, {w: 2}), t(325, 222, xl, {c: GRAY}), t(70, 20, yl, {c: GRAY, a: 'start'})];
const grid = (from, to, n) => Array.from({length: n + 1}, (_, i) => from + ((to - from) * i) / n);

export default {
  limits: {
    id: 'hb/ch077/limits',
    title: 'Fuel cell limit against Carnot',
    subtitle: 'Water vapor product, higher heating value basis, 25 °C sink',
    formula: '$\\eta_{cell} = (\\Delta H - T\\Delta S)/285.8, \\quad \\eta_C = 1 - 298/T$',
    params: [{key: 'T', label: 'temperature (K)', meaning: 'Cell or heat source temperature.', min: 350, max: 1500, step: 10, default: 800}],
    compute: ({T}) => {
      const cell = (k) => (241.8 - k * 0.0444) / 285.8;
      const carnot = (k) => 1 - 298 / k;
      const x = (k) => 60 + ((k - 350) / 1150) * 520;
      const y = (e) => 190 - e * 190;
      return {
        chartType: 'line',
        yLabel: 'fuel cell limit against temperature (K)',
        series: series(350, 1500, 23, cell, T),
        sketch: sketch([
          ...axes('temperature, 350 to 1500 K', 'limit'),
          poly(grid(350, 1500, 46).map((k) => [x(k), y(cell(k))]), BLUE, 4),
          poly(grid(350, 1500, 46).map((k) => [x(k), y(carnot(k))]), RED, 4),
          dot(x(T), y(cell(T)), BLUE, 7),
          dot(x(T), y(carnot(T)), RED, 7),
          t(575, y(cell(1500)) + 22, 'fuel cell', {c: BLUE, a: 'end', b: true}),
          t(575, y(carnot(1500)) - 10, 'Carnot', {c: RED, a: 'end', b: true}),
        ]),
        stats: [
          {label: 'fuel cell limit', value: `${r(cell(T) * 100, 0)} %`},
          {label: 'Carnot limit', value: `${r(carnot(T) * 100, 0)} %`},
          {label: 'ideal voltage', value: `${r((241.8 - T * 0.0444) / 192.97, 3)} V`},
        ],
        note: 'The curves cross near 950 K.',
      };
    },
  },
  polar: {
    id: 'hb/ch077/polar',
    title: 'Polarization curve',
    subtitle: 'Reversible voltage 1.2 V',
    formula: '$E = E_r - b\\log_{10}(i/i_0) - ir$',
    params: [
      {key: 'i', label: 'current density (A/cm²)', meaning: 'Load.', min: 0.05, max: 1.6, step: 0.05, default: 0.5},
      {key: 'n', label: 'log₁₀ of i₀', meaning: 'Catalyst activity.', min: -9, max: -6, step: 0.25, default: -8},
      {key: 'b', label: 'Tafel slope (mV)', meaning: 'Per decade of current.', min: 40, max: 80, step: 5, default: 60},
      {key: 'res', label: 'resistance (Ω·cm²)', meaning: 'Membrane and contacts.', min: 0.05, max: 0.4, step: 0.01, default: 0.15},
    ],
    compute: ({i, n, b, res}) => {
      const V = (c) => Math.max(0, 1.2 - (b / 1000) * (Math.log10(c) - n) - c * res);
      const x = (c) => 60 + (c / 1.6) * 520;
      const pts = grid(0.005, 1.6, 80);
      return {
        chartType: 'line',
        yLabel: 'power density (W/cm²) against current density',
        series: series(0.05, 1.6, 31, (c) => c * V(c), i),
        sketch: sketch([
          ...axes('current density, 0 to 1.6 A/cm²', 'volts (blue), W/cm² (amber)'),
          poly(pts.map((c) => [x(c), 190 - (V(c) / 1.2) * 165]), BLUE, 4),
          poly(pts.map((c) => [x(c), 190 - ((c * V(c)) / 1.2) * 165]), AMBER, 4),
          dot(x(i), 190 - (V(i) / 1.2) * 165, RED, 8),
          dot(x(i), 190 - ((i * V(i)) / 1.2) * 165, RED, 8),
          t(560, 55, `${r(V(i), 2)} V`, {c: INK, a: 'end', b: true, z: 20}),
        ]),
        stats: [
          {label: 'cell voltage', value: `${r(V(i), 3)} V`},
          {label: 'power density', value: `${r(i * V(i), 2)} W/cm²`},
          {label: 'efficiency', value: `${r(68 * V(i), 0)} %`},
        ],
        note: 'Low current: efficient but big stack. High current: compact but wasteful.',
      };
    },
  },
};

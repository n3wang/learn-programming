import {AMBER, BLUE, GRAY, GREEN, INK, RED, line, path, r, range, series, sketch, t} from './lib';

const rayleigh = (V, va) => (Math.PI / 2) * (V / va ** 2) * Math.exp((-Math.PI / 4) * (V / va) ** 2);
const power = (V, D, rated) => {
  if (V < 4 || V > 25) return 0;
  return Math.min(rated, (0.5 * 1.225 * Math.PI * (D / 2) ** 2 * V ** 3 * 0.44) / 1000);
};
const aep = (va, D, rated) => range(1, 30, 1).reduce((s, V) => s + 8760 * rayleigh(V, va) * power(V, D, rated), 0) / 1000;

export default {
  disk: {
    id: 'hb/ch072/disk',
    title: 'The actuator disk',
    subtitle: 'How much to slow the wind',
    formula: '$C_P = 4a(1-a)^2,\\; C_T = 4a(1-a)$',
    params: [{key: 'a', label: 'axial induction a', meaning: 'Momentum theory holds below 0.5.', min: 0, max: 0.5, step: 0.01, default: 0.2}],
    compute: ({a}) => {
      const cp = (x) => 4 * x * (1 - x) ** 2;
      const ct = (x) => 4 * x * (1 - x);
      const px = (x) => 70 + (x / 0.5) * 500;
      const py = (y) => 195 - y * 170;
      const curve = (fn) => range(0, 0.5, 0.01).map((x, i) => `${i ? 'L' : 'M'}${px(x)} ${py(fn(x))}`).join(' ');
      return {
        chartType: 'line',
        yLabel: 'power coefficient against induction factor',
        series: series(0, 0.5, 26, cp, a),
        sketch: sketch([
          line(70, 15, 70, 195, GRAY, {w: 2}),
          line(70, 195, 570, 195, GRAY, {w: 2}),
          line(70, py(16 / 27), 570, py(16 / 27), GREEN, {w: 2, dash: true}),
          t(80, py(16 / 27) - 6, 'Betz 0.593', {c: GREEN, a: 'start', b: true}),
          path(curve(ct), 'none', GRAY, 3),
          path(curve(cp), 'none', BLUE, 4),
          line(px(a), 15, px(a), 195, RED, {w: 2, dash: true}),
          t(565, py(1) + 16, 'thrust', {c: GRAY, a: 'end'}),
          t(565, py(0.5) + 22, 'power', {c: BLUE, a: 'end', b: true}),
          t(320, 218, 'a, 0 to 0.5', {c: GRAY}),
        ]),
        stats: [
          {label: 'CP', value: r(cp(a), 3)},
          {label: 'CT', value: r(ct(a), 3)},
          {label: 'wake speed', value: `${r(100 * (1 - 2 * a), 0)} % of V`},
        ],
        note: 'Slow the wind too little or too much and you collect less; past a third, thrust still rises but power falls.',
      };
    },
  },
  energy: {
    id: 'hb/ch072/energy',
    title: 'Annual energy at a site',
    subtitle: 'Rayleigh wind; idealized curve with CP 0.44, cut-in 4, cut-out 25 m/s',
    formula: '$E = \\sum 8760\\,f(V)\\,P(V)$',
    params: [
      {key: 'va', label: 'mean wind speed (m/s)', meaning: 'At hub height.', min: 4, max: 11, step: 0.1, default: 7.5},
      {key: 'D', label: 'rotor diameter (m)', meaning: 'Swept area.', min: 50, max: 100, step: 1, default: 70},
      {key: 'rated', label: 'rated power (kW)', meaning: 'Generator size.', min: 750, max: 3000, step: 250, default: 1500},
    ],
    compute: ({va, D, rated}) => {
      const E = aep(va, D, rated);
      const px = (V) => 70 + (V / 27) * 500;
      const py = (y) => 195 - y * 175;
      const P = range(0, 27, 0.25).map((V, i) => `${i ? 'L' : 'M'}${px(V)} ${py(power(V, D, rated) / rated / 1.1)}`).join(' ');
      const f = range(0, 27, 0.25).map((V, i) => `${i ? 'L' : 'M'}${px(V)} ${py(rayleigh(V, va) * 4)}`).join(' ');
      return {
        chartType: 'line',
        yLabel: 'annual energy, MWh, against mean wind speed',
        series: series(4, 11, 29, (x) => aep(x, D, rated), va),
        sketch: sketch([
          line(70, 15, 70, 195, GRAY, {w: 2}),
          line(70, 195, 570, 195, GRAY, {w: 2}),
          path(f, 'none', AMBER, 3),
          path(P, 'none', BLUE, 4),
          t(565, 18, 'power curve', {c: BLUE, a: 'end', b: true}),
          t(120, 30, 'how often', {c: AMBER, a: 'start', b: true}),
          t(320, 218, 'wind speed, 0 to 27 m/s', {c: GRAY}),
        ]),
        stats: [
          {label: 'gross energy', value: `${r(E, 0)} MWh/yr`},
          {label: 'capacity factor', value: `${r((100 * E * 1000) / (rated * 8760), 1)} %`},
          {label: 'W per m²', value: r((rated * 1000) / (Math.PI * (D / 2) ** 2), 0)},
        ],
        note: 'A bigger rotor on the same generator raises capacity factor.',
      };
    },
  },
};

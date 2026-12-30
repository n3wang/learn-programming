import {AMBER, BLUE, GRAY, GREEN, INK, RED, bars, line, poly, r, series, sketch, t} from './lib';

export default {
  attenuation: {
    id: 'hb/ch093/attenuation',
    title: 'Will natural attenuation be fast enough?',
    subtitle: 'First order decay toward a cleanup standard',
    formula: '$C = C_0 (1/2)^{t/T}$',
    params: [
      {key: 'C', label: 'starting concentration (mg/kg)', meaning: 'Measured today.', min: 10, max: 1000, step: 10, default: 500},
      {key: 'S', label: 'cleanup standard (mg/kg)', meaning: 'Target.', min: 1, max: 100, step: 1, default: 20},
      {key: 'T', label: 'field half-life (years)', meaning: 'From monitoring.', min: 0.5, max: 10, step: 0.5, default: 2},
    ],
    compute: ({C, S, T}) => {
      const need = C > S ? T * Math.log2(C / S) : 0;
      const span = 30;
      const x = (v) => 70 + (v / span) * 510;
      const y = (v) => 170 - (v / C) * 140;
      const pts = Array.from({length: 61}, (_, i) => [x(i / 2), y(C * Math.pow(0.5, i / 2 / T))]);
      const shown = Math.min(need, span);
      return {
        chartType: 'line',
        yLabel: 'concentration (mg/kg) against years',
        series: series(0, 30, 61, (v) => C * Math.pow(0.5, v / T), shown),
        sketch: sketch([
          line(70, 170, 590, 170, INK, {w: 3}),
          line(70, 170, 70, 20, INK, {w: 3}),
          line(70, y(Math.min(S, C)), 590, y(Math.min(S, C)), RED, {w: 3, d: 1}),
          poly(pts, AMBER, 5),
          need <= span ? line(x(shown), 170, x(shown), 30, GREEN, {w: 3}) : '',
          t(400, 40, need <= span ? `${r(need, 1)} years to the standard` : 'more than 30 years', {b: 1, z: 20, c: need <= 10 ? GREEN : RED}),
          t(330, 198, '30 years →', {c: GRAY, z: 16}),
        ]),
        stats: [
          {label: 'time needed', value: `${r(need, 1)} years`},
          {label: 'half-lives', value: `${r(need / T, 2)}`},
          {label: 'after 5 years', value: `${r(C * Math.pow(0.5, 5 / T), 1)} mg/kg`},
        ],
        note: 'A model like this has to be checked against monitoring data year by year.',
      };
    },
  },
  cost: {
    id: 'hb/ch093/cost',
    title: 'Cost of treating a patch of soil',
    subtitle: 'Using the handbook average cost for each method',
    formula: '$\\text{cost} = V \\times \\text{unit cost}$',
    params: [
      {key: 'A', label: 'area (yd²)', meaning: 'Of the contaminated patch.', min: 100, max: 10000, step: 100, default: 1000},
      {key: 'd', label: 'depth (yd)', meaning: 'Of contamination.', min: 1, max: 10, step: 0.5, default: 3},
    ],
    compute: ({A, d}) => {
      const V = A * d;
      const items = [
        ['bioventing', 35, GREEN],
        ['vapor extraction', 140, GREEN],
        ['bioremediation', 270, BLUE],
        ['thermal desorption', 330, AMBER],
        ['incineration', 820, RED],
      ].map(([label, unit, color]) => ({label, value: (unit * V) / 1e6, color, text: unit * V < 1e5 ? `$${r((unit * V) / 1e3, 1)} k` : `$${r((unit * V) / 1e6, 2)} M`}));
      return {
        chartType: 'line',
        yLabel: 'incineration cost (million dollars) against depth (yd)',
        series: series(1, 10, 37, (v) => (820 * A * v) / 1e6, d),
        sketch: sketch(bars(items, {x: 210, w: 300, y: 8, gap: 40}).flat()),
        stats: [
          {label: 'volume', value: `${r(V, 0)} yd³`},
          {label: 'weight', value: `${r(V * 1.5, 0)} tons`},
          {label: 'dearest / cheapest', value: `${r(820 / 35, 1)} ×`},
        ],
        note: 'Averages hide very wide ranges, and not every method suits every contaminant.',
      };
    },
  },
};

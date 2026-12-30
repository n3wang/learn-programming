import {AMBER, BLUE, GRAY, GREEN, INK, RED, arrow, line, path, r, series, sketch, t} from './lib';

export default {
  power: {
    id: 'hb/ch074/power',
    title: 'Ideal and actual expansion',
    subtitle: 'Inlet enthalpy and isentropic exhaust from steam tables',
    formula: '$P = \\dot m\\,\\eta\\,(h_1 - h_{2s})/3413$',
    params: [
      {key: 'h1', label: 'inlet h₁ (Btu/lb)', meaning: 'Set by pressure and temperature.', min: 1150, max: 1500, step: 10, default: 1240},
      {key: 'h2s', label: 'isentropic exhaust h₂ₛ', meaning: 'Lower with better vacuum.', min: 800, max: 1100, step: 10, default: 870},
      {key: 'eta', label: 'efficiency', meaning: 'Used over available energy.', min: 0.5, max: 0.92, step: 0.01, default: 0.8},
      {key: 'm', label: 'steam flow (1000 lb/h)', meaning: 'Through the turbine.', min: 10, max: 500, step: 10, default: 100},
    ],
    compute: ({h1, h2s, eta, m}) => {
      const h2 = h1 - eta * (h1 - h2s);
      const P = (m * 1000 * (h1 - h2)) / 3413;
      const py = (h) => 25 + ((1500 - h) / 700) * 170;
      return {
        chartType: 'line',
        yLabel: 'output, kW, against efficiency',
        series: series(0.5, 0.92, 22, (e) => (m * 1000 * e * (h1 - h2s)) / 3413, eta),
        sketch: sketch([
          line(80, 15, 80, 205, GRAY, {w: 2}),
          t(45, 30, 'h', {c: GRAY, b: true}),
          t(330, 222, 'entropy', {c: GRAY}),
          line(80, 205, 580, 205, GRAY, {w: 2}),
          arrow(240, py(h1), 240, py(h2s), GRAY, {w: 3}),
          arrow(240, py(h1), 360, py(h2), RED, {w: 4}),
          line(240, py(h2), 360, py(h2), GRAY, {w: 1, dash: true}),
          t(225, py(h1) + 5, 'inlet', {c: INK, a: 'end', b: true}),
          t(225, py(h2s), 'ideal', {c: GRAY, a: 'end'}),
          t(375, py(h2) + 5, `actual h = ${r(h2, 0)}`, {c: RED, a: 'start', b: true}),
        ]),
        stats: [
          {label: 'output', value: `${r(P, 0)} kW`},
          {label: 'exhaust h', value: `${r(h2, 1)} Btu/lb`},
          {label: 'turbine heat rate basis', value: `${r(3413 / eta, 0)} Btu/kWh`},
        ],
        note: 'Losses leave the steam hotter or drier at exit than the ideal.',
      };
    },
  },
};

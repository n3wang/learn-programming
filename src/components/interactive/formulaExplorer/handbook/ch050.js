import {AMBER, BLUE, GRAY, GREEN, INK, RED, bars, r, series, sketch, t} from './lib';

export default {
  engine: {
    id: 'hb/ch050/engine',
    title: 'Where the heat goes',
    subtitle: '100 kW supplied to an engine that reaches a chosen share of the Carnot limit',
    formula: '$\\eta = f\\,\\dfrac{T_H - T_L}{T_H}$',
    params: [
      {key: 'TH', label: 'source (°C)', meaning: 'Temperature of the hot source.', min: 100, max: 1500, step: 50, default: 500},
      {key: 'TL', label: 'surroundings (°C)', meaning: 'Where the waste heat goes.', min: 0, max: 60, step: 5, default: 20},
      {key: 'f', label: 'share of Carnot (%)', meaning: 'How close to reversible the plant is.', min: 10, max: 100, step: 1, default: 51},
    ],
    compute: ({TH, TL, f}) => {
      const eta = (x) => (f / 100) * (1 - (TL + 273.15) / (x + 273.15)) * 100;
      const W = eta(TH);
      return {
        chartType: 'line',
        yLabel: 'efficiency, %, against source temperature, °C',
        series: series(100, 1500, 28, eta, TH),
        sketch: sketch([
          bars(
            [
              {label: 'heat in', value: 100, color: RED, text: '100 kW'},
              {label: 'work out', value: W, color: GREEN, text: `${r(W, 1)} kW`},
              {label: 'rejected', value: 100 - W, color: BLUE, text: `${r(100 - W, 1)} kW`},
            ],
            {max: 100, x: 130, w: 400, y: 30, gap: 60},
          ),
        ]),
        stats: [
          {label: 'efficiency', value: `${r(W, 1)} %`},
          {label: 'Carnot limit', value: `${r((W * 100) / f, 1)} %`},
        ],
        note: 'At 500 °C, 20 °C and about half of Carnot you get the worked example’s 32 %.',
      };
    },
  },
  fridge: {
    id: 'hb/ch050/fridge',
    title: 'The price of a bigger lift',
    subtitle: 'Removing 10 kW from a cold space',
    formula: '$\\beta = f\\,\\dfrac{T_L}{T_H - T_L}$',
    params: [
      {key: 'TL', label: 'cold space (°C)', meaning: 'Temperature to be held.', min: -40, max: 10, step: 1, default: -9},
      {key: 'TH', label: 'outside (°C)', meaning: 'Where the heat is dumped.', min: 20, max: 50, step: 1, default: 32},
      {key: 'f', label: 'share of Carnot (%)', meaning: 'How close to reversible the machine is.', min: 20, max: 100, step: 1, default: 54},
    ],
    compute: ({TL, TH, f}) => {
      const cop = (x) => ((f / 100) * (x + 273.15)) / (TH - x);
      const b = cop(TL);
      const W = 10 / b;
      return {
        chartType: 'line',
        yLabel: 'coefficient of performance against cold temperature, °C',
        series: series(-40, 10, 25, cop, TL),
        sketch: sketch([
          bars(
            [
              {label: 'heat removed', value: 10, color: BLUE, text: '10 kW'},
              {label: 'work in', value: W, color: AMBER, text: `${r(W, 2)} kW`},
              {label: 'dumped', value: 10 + W, color: RED, text: `${r(10 + W, 2)} kW`},
            ],
            {max: 25, x: 150, w: 370, y: 30, gap: 60},
          ),
        ]),
        stats: [
          {label: 'COP', value: r(b, 2)},
          {label: 'best possible', value: r((b * 100) / f, 2)},
        ],
        note: 'About −9 °C, 32 °C and 54 % of Carnot reproduce the R134a example.',
      };
    },
  },
};

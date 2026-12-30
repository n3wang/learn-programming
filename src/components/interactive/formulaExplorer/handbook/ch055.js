import {AMBER, BLUE, GRAY, GREEN, INK, RED, bars, r, series, sketch} from './lib';

export default {
  heatpump: {
    id: 'hb/ch055/heatpump',
    title: 'A heat pump in winter',
    subtitle: 'Delivering 8 kW indoors at 22 °C',
    formula: '$COP_H = f\\,\\dfrac{T_H}{T_H - T_L}$',
    params: [
      {key: 'Tc', label: 'outdoor (°C)', meaning: 'Where the heat comes from.', min: -25, max: 15, step: 1, default: 5},
      {key: 'f', label: 'share of Carnot (%)', meaning: 'Typically 33 to 50.', min: 20, max: 60, step: 1, default: 40},
    ],
    compute: ({Tc, f}) => {
      const cop = (x) => ((f / 100) * 295.15) / (295.15 - (x + 273.15));
      const c = cop(Tc);
      return {
        chartType: 'line',
        yLabel: 'heating COP against outdoor temperature, °C',
        series: series(-25, 15, 40, cop, Tc),
        sketch: sketch([
          bars(
            [
              {label: 'from outside', value: 8 - 8 / c, color: BLUE, text: `${r(8 - 8 / c, 2)} kW`},
              {label: 'electricity', value: 8 / c, color: AMBER, text: `${r(8 / c, 2)} kW`},
              {label: 'indoors', value: 8, color: RED, text: '8 kW'},
            ],
            {max: 8, x: 150, w: 390, y: 30, gap: 58},
          ),
        ]),
        stats: [
          {label: 'COP', value: r(c, 2)},
          {label: 'EER', value: r(3.412 * c, 1)},
        ],
        note: 'A resistance heater would need the full 8 kW. Real capacity also falls in the cold.',
      };
    },
  },
  cryo: {
    id: 'hb/ch055/cryo',
    title: 'The price of cold',
    subtitle: 'Input power for 1 W of cooling, rejecting heat at 300 K',
    formula: '$W = \\dfrac{1}{FOM}\\,\\dfrac{T_H - T_L}{T_L}$',
    params: [
      {key: 'TL', label: 'cold temperature (K)', meaning: '111 methane, 77 nitrogen, 20 hydrogen, 4.2 helium.', min: 4, max: 120, step: 1, default: 77},
      {key: 'fom', label: 'figure of merit', meaning: 'Share of the Carnot COP achieved.', min: 0.01, max: 0.6, step: 0.01, default: 0.2},
    ],
    compute: ({TL, fom}) => {
      const W = (x) => (300 - x) / x / fom;
      const w = W(TL);
      const ideal = (300 - TL) / TL;
      return {
        chartType: 'line',
        yLabel: 'watts of input per watt of cooling, against cold temperature, K',
        series: series(Math.max(4, TL / 2), 120, 50, W, TL),
        sketch: sketch([
          bars(
            [
              {label: 'ideal', value: Math.log10(1 + ideal), color: GREEN, text: `${r(ideal, 1)} W`},
              {label: 'real', value: Math.log10(1 + w), color: RED, text: `${r(w, 0)} W`},
            ],
            {max: 4, x: 90, w: 430, y: 60, gap: 70},
          ),
        ]),
        stats: [
          {label: 'ideal input', value: `${r(ideal, 2)} W per W`},
          {label: 'real input', value: `${r(w, 1)} W per W`},
        ],
        note: 'Bars are on a logarithmic scale.',
      };
    },
  },
};

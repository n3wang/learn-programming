import {AMBER, BLUE, GRAY, GREEN, INK, RED, bars, r, series, sketch, t} from './lib';

// Flue gas moles per mole of CH4 for O2 fraction W in the oxidiser and excess fraction e.
const flue = (W, e) => {
  const o2in = 2 * (1 + e);
  return {co2: 1, h2o: 2, o2: 2 * e, n2: (o2in * (1 - W)) / W};
};

const total = (f) => f.co2 + f.h2o + f.o2 + f.n2;

// Rough mean molar heat capacities from 25 °C to T, J/mol K.
const available = (T, W, e) => {
  const f = flue(W, e);
  const cp = f.co2 * (42 + 0.008 * T) + f.h2o * (34 + 0.005 * T) + f.n2 * (29 + 0.0022 * T) + f.o2 * (30 + 0.0025 * T);
  return Math.max(0, (100 * (890 - (cp * (T - 25)) / 1000 - 2 * 44)) / 890);
};

export default {
  flue: {
    id: 'hb/ch053/flue',
    title: 'What goes up the stack',
    subtitle: 'Complete combustion of 1 mol of methane',
    formula: '$n_{N_2} = 2(1+e)\\,\\dfrac{1-\\Omega}{\\Omega}$',
    params: [
      {key: 'W', label: 'O₂ in oxidiser (%)', meaning: '21 is air, 100 pure oxygen.', min: 21, max: 100, step: 1, default: 21},
      {key: 'e', label: 'excess oxidiser (%)', meaning: 'Above the stoichiometric amount.', min: 0, max: 100, step: 1, default: 10},
    ],
    compute: ({W, e}) => {
      const f = flue(W / 100, e / 100);
      const dry = total(f) - f.h2o;
      return {
        chartType: 'line',
        yLabel: 'mol of flue gas per mol CH₄ against O₂ in the oxidiser, %',
        series: series(21, 100, 40, (x) => total(flue(x / 100, e / 100)), W),
        sketch: sketch([
          bars(
            [
              {label: 'CO₂', value: f.co2, color: INK},
              {label: 'H₂O', value: f.h2o, color: BLUE},
              {label: 'O₂', value: f.o2, color: GREEN},
              {label: 'N₂', value: f.n2, color: GRAY},
            ],
            {max: 16, x: 80, w: 470, y: 16, gap: 48},
          ),
        ]),
        stats: [
          {label: 'total flue gas', value: `${r(total(f), 2)} mol`},
          {label: 'O₂ in dry exhaust', value: `${r((100 * f.o2) / dry, 2)} %`},
        ],
        note: 'With pure oxygen the stack flow is a fraction of that with air.',
      };
    },
  },
  available: {
    id: 'hb/ch053/available',
    title: 'Available heat',
    subtitle: 'Methane, 10 % excess oxidiser; estimate on the higher heating value',
    formula: '$\\text{AH} = \\dfrac{HHV - \\text{heat in the exhaust}}{HHV}$',
    params: [
      {key: 'T', label: 'exhaust (°C)', meaning: 'Temperature of gas leaving.', min: 100, max: 1800, step: 50, default: 1100},
      {key: 'W', label: 'O₂ in oxidiser (%)', meaning: 'Enrichment removes nitrogen.', min: 21, max: 100, step: 1, default: 21},
    ],
    compute: ({T, W}) => {
      const a = available(T, W / 100, 0.1);
      return {
        chartType: 'line',
        yLabel: 'available heat, %, against exhaust temperature, °C',
        series: series(100, 1800, 35, (x) => available(x, W / 100, 0.1), T),
        sketch: sketch([
          bars(
            [
              {label: 'available', value: a, color: GREEN, text: `${r(a, 0)} %`},
              {label: 'up the stack', value: 100 - a, color: RED, text: `${r(100 - a, 0)} %`},
            ],
            {max: 100, x: 140, w: 400, y: 60, gap: 70},
          ),
        ]),
        stats: [{label: 'available heat', value: `${r(a, 1)} %`}],
        note: 'An estimate from approximate mean heat capacities; it follows the shape of the handbook’s charts.',
      };
    },
  },
};

import {AMBER, BLUE, GRAY, GREEN, INK, RED, bars, r, series, sketch, t} from './lib';

export default {
  eff: {
    id: 'hb/ch075/eff',
    title: 'Cogeneration efficiency',
    subtitle: 'Fractions of the fuel energy',
    formula: '$\\eta_{PURPA} = (W_e + Q_u/2)/FU$',
    params: [
      {key: 'we', label: 'electricity', meaning: 'Fraction of fuel turned into power.', min: 0.1, max: 0.5, step: 0.01, default: 0.33},
      {key: 'qu', label: 'useful heat', meaning: 'Fraction of fuel recovered as heat.', min: 0, max: 0.5, step: 0.01, default: 0.34},
    ],
    compute: ({we, qu}) => {
      const o = we + qu;
      const p = we + qu / 2;
      const share = o > 0 ? qu / o : 0;
      const need = share > 0.15 ? 0.425 : 0.45;
      const ok = share >= 0.05 && p >= need;
      return {
        chartType: 'line',
        yLabel: 'PURPA efficiency against useful heat',
        series: series(0, 0.5, 25, (q) => we + q / 2, qu),
        sketch: sketch([
          ...bars(
            [
              {label: 'electricity', value: we, color: BLUE, text: `${r(we * 100, 0)} %`},
              {label: 'useful heat', value: qu, color: AMBER, text: `${r(qu * 100, 0)} %`},
              {label: 'lost', value: Math.max(0, 1 - o), color: GRAY, text: `${r((1 - o) * 100, 0)} %`},
            ],
            {max: 1, x: 140, w: 360, y: 40, gap: 50},
          ),
          t(300, 215, ok ? 'qualifies' : 'does not qualify', {c: ok ? GREEN : RED, b: true, z: 20}),
        ]),
        stats: [
          {label: 'overall', value: `${r(o * 100, 0)} %`},
          {label: 'PURPA', value: `${r(p * 100, 1)} %`},
          {label: 'needed', value: `${r(need * 100, 1)} %`},
        ],
        note: 'The threshold depends on how large the heat share of output is.',
      };
    },
  },
  payback: {
    id: 'hb/ch075/payback',
    title: 'Payback of a 60 kW unit',
    subtitle: '26 % electric, 83 % overall, 70 % boiler, $1/h upkeep, $150,000',
    formula: '$\\text{payback} = \\text{cost}/\\text{yearly saving}$',
    params: [
      {key: 'price', label: 'power price ($/kWh)', meaning: 'Grid electricity avoided.', min: 0.06, max: 0.2, step: 0.005, default: 0.08},
      {key: 'fuel', label: 'fuel ($/MMBtu)', meaning: 'Gas price.', min: 3, max: 9, step: 0.5, default: 5},
      {key: 'hours', label: 'hours per year', meaning: 'With all output used.', min: 2000, max: 8500, step: 250, default: 6500},
    ],
    compute: ({price, fuel, hours}) => {
      const f = (60 * 0.003413) / 0.26;
      const q = f * 0.57;
      const hourly = (p) => 60 * p + (q / 0.7) * fuel - (f * fuel + 1);
      const s = hourly(price) * hours;
      const years = s > 0 ? 150000 / s : null;
      return {
        chartType: 'line',
        yLabel: 'yearly saving, $, against power price',
        series: series(0.06, 0.2, 28, (p) => hourly(p) * hours, price),
        sketch: sketch([
          ...bars(
            [
              {label: 'buy and boil', value: 60 * price + (q / 0.7) * fuel, color: RED, text: `$${r(60 * price + (q / 0.7) * fuel, 2)}/h`},
              {label: 'cogenerate', value: f * fuel + 1, color: GREEN, text: `$${r(f * fuel + 1, 2)}/h`},
            ],
            {max: 16, x: 150, w: 330, y: 60, gap: 60},
          ),
          t(300, 205, years ? `payback ${r(years, 1)} years` : 'never pays back', {c: years ? INK : RED, b: true, z: 20}),
        ]),
        stats: [
          {label: 'saving per year', value: `$${r(s, 0)}`},
          {label: 'payback', value: years ? `${r(years, 1)} yr` : 'none'},
        ],
        note: 'Cheap power and dear fuel (a small spark spread) lengthen the payback.',
      };
    },
  },
};

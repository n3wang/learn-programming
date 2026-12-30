import {AMBER, BLUE, GRAY, GREEN, INK, RED, bars, circle, line, r, series, sketch, t} from './lib';

const share = (ta, tt, c) => {
  const ua = 6.3 - 0.21 * 2 - 0.43 * ta - 0.005 * c;
  const ut = 6.3 - 0.21 * 6 - 0.43 * tt - 0.005 * 150;
  return 1 / (1 + Math.exp(ut - ua));
};

export default {
  gravity: {
    id: 'hb/ch082/gravity',
    title: 'Where the trips go',
    subtitle: '1000 trips from home; friction = 1/time². Office park: 300 at 25 min',
    formula: '$T_{ij} = P_i A_jF_{ij} / \\sum A_jF_{ij}$',
    params: [
      {key: 'a1', label: 'mall attractiveness', meaning: 'Retail jobs.', min: 100, max: 1000, step: 50, default: 500},
      {key: 't1', label: 'mall time (min)', meaning: 'Travel time to it.', min: 5, max: 40, step: 1, default: 20},
      {key: 't2', label: 'high street time (min)', meaning: 'Attractiveness fixed at 200.', min: 5, max: 40, step: 1, default: 10},
    ],
    compute: ({a1, t1, t2}) => {
      const w = [a1 / (t1 * t1), 200 / (t2 * t2), 300 / (25 * 25)];
      const sum = w[0] + w[1] + w[2];
      const T = w.map((v) => (1000 * v) / sum);
      return {
        chartType: 'line',
        yLabel: 'trips to the mall against its travel time (min)',
        series: series(5, 40, 35, (x) => {
          const m = a1 / (x * x);
          return (1000 * m) / (m + w[1] + w[2]);
        }, t1),
        sketch: sketch(
          bars(
            [
              {label: 'mall', value: T[0], color: BLUE, text: `${r(T[0], 0)}`},
              {label: 'high street', value: T[1], color: AMBER, text: `${r(T[1], 0)}`},
              {label: 'office park', value: T[2], color: GRAY, text: `${r(T[2], 0)}`},
            ],
            {max: 1000, x: 140, w: 390, y: 35, gap: 60},
          ),
        ),
        stats: [
          {label: 'mall share', value: `${r(T[0] / 10, 1)} %`},
          {label: 'total', value: '1000 trips'},
        ],
        note: 'The total never changes; destinations only compete for it.',
      };
    },
  },
  logit: {
    id: 'hb/ch082/logit',
    title: 'Car or transit',
    subtitle: 'Car access 2 min; transit access 6 min and fare 150 (assumed, cost in cents)',
    formula: '$P_{car} = 1/(1 + e^{U_t - U_a})$',
    params: [
      {key: 'ta', label: 'car ride (min)', meaning: 'Line haul time by car.', min: 10, max: 40, step: 1, default: 20},
      {key: 'tt', label: 'transit ride (min)', meaning: 'Line haul time by transit.', min: 10, max: 40, step: 1, default: 22},
      {key: 'c', label: 'car cost (cents)', meaning: 'Fuel, parking, tolls.', min: 0, max: 1000, step: 25, default: 300},
    ],
    compute: ({ta, tt, c}) => {
      const p = share(ta, tt, c);
      return {
        chartType: 'line',
        yLabel: 'car share (%) against car cost (cents)',
        series: series(0, 1000, 40, (x) => 100 * share(ta, tt, x), c),
        sketch: sketch(
          bars(
            [
              {label: 'car', value: p, color: RED, text: `${r(100 * p, 0)} %`},
              {label: 'transit', value: 1 - p, color: GREEN, text: `${r(100 * (1 - p), 0)} %`},
            ],
            {max: 1, x: 120, w: 420, y: 55, gap: 75},
          ),
        ),
        stats: [
          {label: 'car', value: `${r(100 * p, 1)} %`},
          {label: 'transit', value: `${r(100 * (1 - p), 1)} %`},
        ],
        note: 'With these coefficients one minute of riding is worth 86 cents, so time dominates.',
      };
    },
  },
};

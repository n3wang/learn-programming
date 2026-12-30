import {AMBER, BLUE, GRAY, GREEN, INK, RED, bars, dot, line, r, series, sketch, t} from './lib';

const parts = (V, G, D) => ({basic: 1.3 + 29 / 25, flange: 0.045 * V, air: (0.0005 * 90 * V * V) / 100, grade: 20 * G, curve: 0.8 * D});
const total = (V, G, D) => Object.values(parts(V, G, D)).reduce((a, b) => a + b, 0);

export default {
  davis: {
    id: 'hb/ch085/davis',
    title: 'What holds a freight car back',
    subtitle: '4 axles of 25 tons, frontal area 90 ft²',
    formula: '$r = 1.3 + 29/w + bV + CAV^2/wn + 20G + 0.8D$',
    params: [
      {key: 'V', label: 'speed (mi/h)', meaning: 'Train speed.', min: 5, max: 80, step: 5, default: 40},
      {key: 'G', label: 'grade (%)', meaning: 'Uphill.', min: 0, max: 2, step: 0.1, default: 0.5},
      {key: 'D', label: 'curve (degrees)', meaning: 'Degree of curvature.', min: 0, max: 8, step: 0.5, default: 0},
    ],
    compute: ({V, G, D}) => {
      const p = parts(V, G, D);
      const sum = total(V, G, D);
      const hp = (sum * 100 * 100 * V) / (375 * 0.83);
      return {
        chartType: 'line',
        yLabel: 'resistance (lb/ton) against speed (mi/h)',
        series: series(5, 80, 30, (v) => total(v, G, D), V),
        sketch: sketch(
          bars(
            [
              {label: 'bearings', value: p.basic, color: GRAY},
              {label: 'flanges', value: p.flange, color: BLUE},
              {label: 'air', value: p.air, color: GREEN},
              {label: 'grade', value: p.grade, color: RED},
              {label: 'curve', value: p.curve, color: AMBER},
            ],
            {max: Math.max(p.basic, p.flange, p.air, p.grade, p.curve), x: 130, w: 390, y: 15, gap: 40},
          ),
        ),
        stats: [
          {label: 'total', value: `${r(sum, 1)} lb/ton`},
          {label: '100 cars of 100 t need', value: `${r(hp, 0)} hp`},
        ],
        note: 'Set grade to zero, then to 1 %: the grade bar dwarfs the rest.',
      };
    },
  },
  headway: {
    id: 'hb/ch085/headway',
    title: 'Irregular service costs time',
    subtitle: 'Headways alternate between H − s and H + s',
    formula: '$\\bar W = H/2 + s^2/2H$',
    params: [
      {key: 'H', label: 'mean headway (min)', meaning: 'Average gap.', min: 4, max: 30, step: 1, default: 10},
      {key: 'f', label: 'irregularity', meaning: 's as a fraction of H.', min: 0, max: 0.9, step: 0.1, default: 0.5},
    ],
    compute: ({H, f}) => {
      const s = f * H;
      const w = H / 2 + (s * s) / (2 * H);
      const x = (m) => 30 + (m / (4 * H)) * 580;
      const arrivals = [0, H - s, 2 * H, 3 * H - s, 4 * H];
      return {
        chartType: 'line',
        yLabel: 'average wait (min) against irregularity',
        series: series(0, 0.9, 18, (g) => H / 2 + (g * g * H) / 2, f),
        sketch: sketch([
          line(30, 130, 610, 130, GRAY, {w: 3}),
          ...arrivals.map((a) => `<rect x="${(x(a) - 14).toFixed(1)}" y="104" width="28" height="20" rx="4" fill="${BLUE}"/>`),
          t(320, 180, 'bus arrivals over four headways', {c: GRAY}),
          t(320, 55, `average wait ${r(w, 2)} min`, {c: INK, b: true, z: 26}),
        ]),
        stats: [
          {label: 'regular wait', value: `${r(H / 2, 2)} min`},
          {label: 'actual wait', value: `${r(w, 2)} min`},
          {label: 'frequency', value: `${r(60 / H, 1)} per hour`},
        ],
        note: 'More people arrive during the long gaps, so they weigh more.',
      };
    },
  },
};

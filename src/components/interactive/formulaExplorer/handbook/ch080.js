import {AMBER, BLUE, GRAY, GREEN, dot, line, poly, r, series, sketch, t} from './lib';

const stage = (n, da) => {
  let a = 1;
  let b = 0;
  for (let i = 0; i < n; i++) {
    a /= 1 + da / n;
    b = (b + (da / n) * a) / (1 + da / n);
  }
  return [1 - a, b];
};
const DAS = Array.from({length: 121}, (_, i) => Math.pow(10, -2 + (4 * i) / 120));
const x = (c) => 60 + c * 520;
const y = (v) => 190 - v * 420;

export default {
  stages: {
    id: 'hb/ch080/stages',
    title: 'Stirred stages and yield',
    subtitle: 'A → B → C with equal rate constants',
    formula: '$b_n = (b_{n-1} + Da\\,a_n)/(1 + Da)$',
    params: [
      {key: 'n', label: 'stages', meaning: 'Equal stirred tanks in series.', min: 1, max: 20, step: 1, default: 3},
      {key: 'da', label: 'total k τ', meaning: 'Rate constant times total residence time.', min: 0.1, max: 4, step: 0.1, default: 1},
    ],
    compute: ({n, da}) => {
      const [conv, yb] = stage(n, da);
      const batch = da * Math.exp(-da);
      return {
        chartType: 'line',
        yLabel: 'yield of B against total kτ',
        series: series(0.1, 4, 39, (d) => stage(n, d)[1], da),
        sketch: sketch([
          line(60, 190, 590, 190, GRAY, {w: 2}),
          line(60, 190, 60, 15, GRAY, {w: 2}),
          t(325, 222, 'conversion of A', {c: GRAY}),
          t(70, 20, 'yield of B', {c: GRAY, a: 'start'}),
          poly([[x(0), y(0)], ...DAS.map((d) => [x(1 - Math.exp(-d)), y(d * Math.exp(-d))])], GREEN, 3),
          poly([[x(0), y(0)], ...DAS.map((d) => stage(1, d)).map(([c, b]) => [x(c), y(b)])], GRAY, 3),
          poly([[x(0), y(0)], ...DAS.map((d) => stage(n, d)).map(([c, b]) => [x(c), y(b)])], BLUE, 4),
          dot(x(conv), y(yb), AMBER, 8),
          t(325, 165, 'green batch, grey 1 tank', {c: GRAY}),
        ]),
        stats: [
          {label: 'conversion', value: `${r(conv * 100, 1)} %`},
          {label: 'yield of B', value: `${r(yb * 100, 1)} %`},
          {label: 'batch, same time', value: `${r(batch * 100, 1)} %`},
        ],
        note: 'More stages move the blue curve from the single tank toward the batch curve.',
      };
    },
  },
};

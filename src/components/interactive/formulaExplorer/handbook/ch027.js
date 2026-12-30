import {AMBER, BLUE, GRAY, GREEN, INK, RED, dot, line, poly, r, series, sketch, t} from './lib';

export default {
  poisson: {
    id: 'hb/ch027/poisson',
    title: 'Chance of exceedance',
    subtitle: 'Poisson occurrence',
    formula: '$F(t) = 1 - e^{-t/T}$',
    params: [
      {key: 'T', label: 'T (years)', meaning: 'Return period of the ground motion.', min: 50, max: 2500, step: 25, default: 475},
      {key: 't', label: 't (years)', meaning: 'Life of the structure.', min: 5, max: 200, step: 5, default: 50},
    ],
    compute: ({T, t: life}) => {
      const F = (x) => 1 - Math.exp(-x / T);
      const p = F(life);
      const n = 200;
      return {
        chartType: 'line',
        yLabel: 'years; height is the probability of at least one exceedance',
        series: series(0, 200, 40, F, life),
        sketch: sketch([
          Array.from({length: 100}, (_, i) => {
            const x = 30 + (i % 20) * 17;
            const y = 62 + Math.floor(i / 20) * 24;
            return `<rect x="${x}" y="${y}" width="13" height="18" rx="2" fill="${i < Math.round(p * 100) ? RED : '#e5e7eb'}"/>`;
          }),
          t(30, 26, `${r(p * 100)} % chance in ${life} years`, {a: 'start', c: RED, b: 1, z: 24}),
          t(30, 214, `100 similar sites: about ${Math.round(p * 100)} see it`, {a: 'start', c: GRAY, z: 16}),
          t(500, 100, `T = ${T}`, {b: 1, z: 22}),
          t(500, 132, `λ = ${r(1 / T, 4)} /yr`, {z: 18}),
        ]),
        stats: [
          {label: 'probability', value: `${r(p * 100)} %`},
          {label: 'annual rate', value: `${r(1 / T, 4)}`},
        ],
        note: 'A “475-year” motion is not scheduled: it has about one chance in ten during a 50-year life.',
      };
    },
  },
};

import {AMBER, BLUE, GRAY, GREEN, INK, RED, box, force, line, path, r, series, sketch, t} from './lib';

export default {
  transmit: {
    id: 'hb/ch017/transmit',
    title: 'Transmissibility of a mount',
    subtitle: 'What fraction of the shaking gets through?',
    formula: '$T = \\sqrt{\\dfrac{1+(2\\zeta\\beta)^2}{(1-\\beta^2)^2+(2\\zeta\\beta)^2}}$',
    params: [
      {key: 'b', label: 'β = f/fn', meaning: 'Drive frequency over mount natural frequency.', min: 0, max: 5, step: 0.2, default: 2.8},
      {key: 'z', label: 'ζ', meaning: 'Damping ratio of the mount.', min: 0.05, max: 1, step: 0.05, default: 0.5},
    ],
    compute: ({b, z}) => {
      const T = (x) => Math.hypot(1, 2 * z * x) / Math.hypot(1 - x * x, 2 * z * x);
      const v = T(b);
      const inAmp = 22;
      const out = Math.min(70, v * inAmp);
      const color = v < 1 ? GREEN : RED;
      return {
        chartType: 'line',
        yLabel: 'frequency ratio β; height is the transmission ratio',
        series: series(0, 5, 50, T, b),
        sketch: sketch([
          line(70, 200, 290, 200, INK, {w: 10}),
          path('M180 200v-20l-20 -8 40 -14 -40 -14 40 -14 -20 -8 v-20', 'none', INK, 3),
          box(110, 42, 140, 60, 'M', 'info', {z: 24}),
          line(330 - 0, 200 - inAmp, 330, 200 + inAmp, BLUE, {w: 8}),
          t(346, 224, 'in: 1', {a: 'start', c: BLUE, b: 1, z: 18}),
          line(330, 72 - out, 330, 72 + Math.min(out, 60), color, {w: 8}),
          t(346, 72, `out: ${r(v, 2)}`, {a: 'start', c: color, b: 1, z: 20}),
          t(500, 120, v < 1 ? `isolating ${r(100 * (1 - v), 0)} %` : v > 1.001 ? 'amplifying' : 'passes unchanged', {c: color, b: 1, z: 24}),
          t(500, 150, 'crossover at β = √2', {c: GRAY, z: 16}),
        ]),
        stats: [
          {label: 'T', value: `${r(v, 3)}`},
          {label: 'isolation', value: v < 1 ? `${r(100 * (1 - v), 0)} %` : 'none'},
        ],
        note: 'Below β = √2 the mount makes things worse, whatever the damping.',
      };
    },
  },
};

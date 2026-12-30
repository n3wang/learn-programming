import {AMBER, BLUE, GRAY, GREEN, INK, RED, dot, line, poly, r, series, sketch, t} from './lib';

const grades = [null, ['A36', 36, 58], ['A992', 50, 65]];

export default {
  tension: {
    id: 'hb/ch029/tension',
    title: 'Which limit state governs?',
    subtitle: 'Welded tension member, per unit gross area',
    formula: '$\\min(0.90F_y,\\;0.75F_uU)$',
    params: [
      {key: 'k', label: 'Grade', meaning: '1 A36, 2 A992.', min: 1, max: 2, step: 1, default: 1},
      {key: 'U', label: 'U', meaning: 'Shear lag factor.', min: 0.5, max: 1, step: 0.01, default: 0.85},
    ],
    compute: ({k, U}) => {
      const [name, Fy, Fu] = grades[k];
      const y = 0.9 * Fy;
      const f = 0.75 * Fu * U;
      const cross = y / (0.75 * Fu);
      const yields = y <= f;
      const X = (u) => 80 + (u - 0.5) * 920;
      const Y = (v) => 200 - v * 3.3;
      return {
        chartType: 'line',
        yLabel: 'U; height is design stress on the gross area, ksi',
        series: series(0.5, 1, 50, (u) => Math.min(y, 0.75 * Fu * u), U),
        sketch: sketch([
          line(X(0.5), 200, X(1), 200, GRAY, {w: 2}),
          line(X(0.5), Y(y), X(1), Y(y), BLUE, {w: yields ? 5 : 2}),
          line(X(0.5), Y(0.75 * Fu * 0.5), X(1), Y(0.75 * Fu), RED, {w: yields ? 2 : 5}),
          line(X(cross), Y(y), X(cross), 200, GRAY, {w: 1, dash: 1}),
          dot(X(U), Y(Math.min(y, f)), yields ? BLUE : RED, 9),
          t(X(cross), 216, `U = ${r(cross, 2)}`, {z: 15}),
          t(90, Y(y) - 10, `yield ${r(y, 1)}`, {a: 'start', c: BLUE, b: 1, z: 17}),
          t(600, 190, `${name}: ${yields ? 'yield' : 'fracture'} governs`, {a: 'end', c: yields ? BLUE : RED, b: 1, z: 20}),
        ]),
        stats: [
          {label: 'yield', value: `${r(y, 2)} ksi`},
          {label: 'fracture', value: `${r(f, 2)} ksi`},
          {label: 'design', value: `${r(Math.min(y, f), 2)} ksi`},
        ],
        note: 'Higher-strength steel has less margin between Fy and Fu, so fracture governs more often.',
      };
    },
  },
};

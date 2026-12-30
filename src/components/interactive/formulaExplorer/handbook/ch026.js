import {AMBER, BLUE, GRAY, GREEN, INK, RED, dot, line, poly, r, series, sketch, t} from './lib';

const terrains = [null, ['coastal', 0.1, 230], ['open', 0.14, 275], ['suburbs', 0.22, 375], ['dense suburbs', 0.26, 400], ['city centre', 0.33, 500]];

export default {
  profile: {
    id: 'hb/ch026/profile',
    title: 'Mean wind speed profiles',
    subtitle: 'Power law, as a fraction of the gradient speed',
    formula: '$U(z)/U_g = (z/z_g)^\\alpha$',
    params: [
      {key: 'k', label: 'Terrain', meaning: '1 coast … 5 city centre.', min: 1, max: 5, step: 1, default: 3},
      {key: 'z', label: 'z (m)', meaning: 'Height above ground.', min: 10, max: 200, step: 5, default: 30},
    ],
    compute: ({k, z}) => {
      const u = ([, a, zg], h) => Math.min(1, (h / zg) ** a);
      const X = (v) => 80 + v * 440;
      const Y = (h) => 210 - (h / 500) * 190;
      const colors = [null, BLUE, GREEN, AMBER, GRAY, RED];
      return {
        chartType: 'line',
        yLabel: 'height, m; value is U/Ug for the chosen terrain',
        series: series(10, 500, 49, (h) => u(terrains[k], h), z),
        sketch: sketch([
          line(80, 210, 600, 210, GRAY, {w: 2}),
          line(80, 20, 80, 210, GRAY, {w: 2}),
          terrains.slice(1).map((tr, i) => poly(Array.from({length: 101}, (_, j) => [X(u(tr, j * 5)), Y(j * 5)]), colors[i + 1], i + 1 === k ? 5 : 1.5)),
          line(80, Y(z), 600, Y(z), GRAY, {w: 1, dash: 1}),
          dot(X(u(terrains[k], z)), Y(z), colors[k], 9),
          t(590, 190, `${terrains[k][0]}: ${r(u(terrains[k], z), 2)} of gradient`, {a: 'end', b: 1, z: 19}),
          t(72, 26, '500 m', {a: 'end', z: 14}),
          t(X(1), 226, 'Ug', {z: 14}),
        ]),
        stats: [
          {label: 'U/Ug', value: `${r(u(terrains[k], z), 3)}`},
          {label: 'gradient height', value: `${terrains[k][2]} m`},
        ],
        note: 'The rougher the terrain, the higher you must go to recover the gradient wind.',
      };
    },
  },
};

import {AMBER, BLUE, GRAY, GREEN, INK, RED, arrow, line, poly, r, range, series, sketch, t} from './lib';

export default {
  lumped: {
    id: 'hb/ch112/lumped',
    title: 'Replace a spread load with one point load',
    subtitle: 'The rest sits at the sending end',
    formula: '$\\text{drop} \\propto s\\,d,\\quad \\text{loss} \\propto s^2 d$',
    params: [
      {key: 's', label: 'share at the point', meaning: 'Two thirds in the model.', min: 1 / 12, max: 1, step: 1 / 12, default: 8 / 12},
      {key: 'd', label: 'position (fraction of L)', meaning: '0.75 in the model.', min: 0.1, max: 1, step: 0.05, default: 0.75},
    ],
    compute: ({s, d}) => {
      const x = (u) => 70 + u * 520;
      const y = (v) => 30 + (v / 1) * 150;
      const exact = (u) => u - (u * u) / 2;
      const model = (u) => s * Math.min(u, d);
      return {
        chartType: 'line',
        yLabel: 'voltage drop along the line (per unit of IZL)',
        series: series(0, 1, 21, model, 1),
        sketch: sketch([
          line(70, 30, 590, 30, GRAY, {w: 1.5, d: 1}),
          line(70, 30, 70, 185, INK, {w: 2}),
          poly(range(0, 1, 0.02).map((u) => [x(u), y(exact(u))]), GRAY, 5),
          poly(range(0, 1, 0.01).map((u) => [x(u), y(model(u))]), BLUE, 3),
          arrow(x(d), 5, x(d), 28, AMBER, {w: 5}),
          t(620, y(0.68), 'spread', {c: GRAY, a: 'end', z: 16}),
          t(330, 208, `end drop ${r(100 * s * d, 0)}% vs 50%   loss ${r(100 * s * s * d, 0)}% vs 33%`, {z: 18, b: 1}),
        ]),
        stats: [
          {label: 'end drop', value: `${r(s * d, 3)} (exact 0.5)`},
          {label: 'loss', value: `${r(s * s * d, 3)} (exact 0.333)`},
        ],
        note: 'Only s = 2/3 at 0.75 L matches both the far-end drop and the total loss.',
      };
    },
  },
  imbalance: {
    id: 'hb/ch112/imbalance',
    title: 'Phase imbalance',
    subtitle: 'Largest departure from the average current',
    formula: '$\\max|I_{avg}-I_k| / I_{avg}$',
    params: [
      {key: 'a', label: 'phase A (A)', meaning: 'Current on phase A.', min: 0, max: 200, step: 5, default: 120},
      {key: 'b', label: 'phase B (A)', meaning: 'Current on phase B.', min: 0, max: 200, step: 5, default: 90},
      {key: 'c', label: 'phase C (A)', meaning: 'Current on phase C.', min: 0, max: 200, step: 5, default: 90},
    ],
    compute: ({a, b, c}) => {
      const avg = (a + b + c) / 3;
      const dev = Math.max(Math.abs(avg - a), Math.abs(avg - b), Math.abs(avg - c));
      const pct = avg ? (100 * dev) / avg : 0;
      const y = (v) => 180 - v * 0.75;
      return {
        chartType: 'line',
        yLabel: 'imbalance (%) against phase A current (A)',
        series: series(0, 200, 41, (v) => {
          const m = (v + b + c) / 3;
          return m ? (100 * Math.max(Math.abs(m - v), Math.abs(m - b), Math.abs(m - c))) / m : 0;
        }, a),
        sketch: sketch([
          [a, b, c].map((v, k) => [
            `<rect x="${120 + k * 110}" y="${y(v)}" width="70" height="${v * 0.75}" fill="${[BLUE, AMBER, GREEN][k]}"/>`,
            t(155 + k * 110, 202, 'ABC'[k], {b: 1, z: 20}),
          ]).flat(),
          line(90, y(avg), 450, y(avg), RED, {w: 3, d: 1}),
          t(550, 70, `average ${r(avg, 1)} A`, {c: RED, z: 20}),
          t(550, 120, `${r(pct, 1)}%`, {b: 1, z: 34}),
        ]),
        stats: [
          {label: 'average', value: `${r(avg, 1)} A`},
          {label: 'imbalance', value: `${r(pct, 1)} %`},
        ],
        note: 'Moving single phase laterals between phases is how feeders are balanced.',
      };
    },
  },
};

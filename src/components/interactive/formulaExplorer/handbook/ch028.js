import {AMBER, BLUE, GRAY, GREEN, INK, RED, arrow, dot, line, poly, r, series, sketch, t} from './lib';

const H = 4 / 3;
const past = (x) => (x - H) / (2 - H);
const lines = [
  null,
  ['R at A', (x) => (x <= H ? 1 - x : -(1 - past(x)) / 3)],
  ['R at B', (x) => (x <= H ? x : (4 / 3) * (1 - past(x)))],
  ['R at C', (x) => (x <= H ? 0 : past(x))],
  ['M at D (× L)', (x) => (x <= 0.5 ? 0.5 * x : x <= H ? 0.5 * (1 - x) : -(1 - past(x)) / 6)],
];

export default {
  influence: {
    id: 'hb/ch028/influence',
    title: 'Influence lines of a hinged beam',
    subtitle: 'Move a unit load along A–D–B–hinge–C',
    formula: '$R = P\\,y(x)$',
    params: [
      {key: 'k', label: 'Response', meaning: '1 R_A, 2 R_B, 3 R_C, 4 M_D.', min: 1, max: 4, step: 1, default: 2},
      {key: 'x', label: 'x / L', meaning: 'Load position from A; the hinge is at 4/3, C at 2.', min: 0, max: 2, step: 0.05, default: 1.35},
    ],
    compute: ({k, x}) => {
      const [name, f] = lines[k];
      const X = (u) => 60 + u * 260;
      const scale = k === 4 ? 180 : 40;
      const Y = (v) => 150 - v * scale;
      const y = f(x);
      const xs = [0, 0.5, 1, H, 2];
      const roller = (u) => `<path d="M${X(u)} 62 l-11 18 h22 z" fill="#e5e7eb" stroke="${INK}" stroke-width="2"/>`;
      return {
        chartType: 'line',
        yLabel: 'load position x/L; height is the influence ordinate',
        series: series(0, 2, 60, f, x),
        sketch: sketch([
          line(X(0), 60, X(2), 60, INK, {w: 6}),
          [0, 1, 2].map(roller),
          `<circle cx="${X(H)}" cy="60" r="6" fill="#fff" stroke="${INK}" stroke-width="3"/>`,
          ['A', 'D', 'B', 'C'].map((s, i) => t(X([0, 0.5, 1, 2][i]), 90, s, {z: 15})),
          arrow(X(x), 16, X(x), 54, BLUE, {w: 5}),
          line(X(0), 150, X(2), 150, GRAY, {w: 2}),
          poly(xs.map((u) => [X(u), Y(f(u))]), RED, 4),
          line(X(x), 150, X(x), Y(y), BLUE, {w: 3, dash: 1}),
          dot(X(x), Y(y), BLUE, 8),
          t(590, 224, `${name} = ${r(y, 3)}`, {a: 'end', b: 1, z: 20}),
        ]),
        stats: [
          {label: name, value: `${r(y, 3)}`},
          {label: 'R_A + R_B + R_C', value: `${r(lines[1][1](x) + lines[2][1](x) + lines[3][1](x), 3)}`},
        ],
        note: 'Straight segments because the beam is determinate; the three reactions always add to the unit load.',
      };
    },
  },
};

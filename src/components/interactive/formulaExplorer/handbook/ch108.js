import {AMBER, BLUE, GRAY, GREEN, INK, RED, box, circle, line, r, series, sketch, t} from './lib';

const node = (x, y, name, v) => [
  circle(x, y, 8, INK, INK, 1),
  t(x, y - 24, `${name} = ${r(v, 2)} V`, {b: 1, z: 19, c: v >= 0 ? BLUE : RED}),
];

export default {
  nodes: {
    id: 'hb/ch108/nodes',
    title: 'Move the sources',
    subtitle: 'Three node voltages from three current sources',
    formula: '$G\\,v = i$',
    params: [
      {key: 'a', label: 'source into node 1 (mA)', meaning: '1 mA in the book.', min: 0, max: 5, step: 0.5, default: 1},
      {key: 'b', label: 'source out of node 2 (mA)', meaning: '2 mA in the book.', min: 0, max: 5, step: 0.5, default: 2},
      {key: 'c', label: 'source from node 3 to 2 (mA)', meaning: '3 mA in the book.', min: 0, max: 5, step: 0.5, default: 3},
    ],
    compute: ({a, b, c}) => {
      const v1 = 4 * a - 4 * b + c;
      const v2 = 4 * a - 6 * b + 3 * c;
      const v3 = 3 * (a - b);
      return {
        chartType: 'line',
        yLabel: 'v1 (V) against the first source (mA)',
        series: series(0, 5, 11, (x) => 4 * x - 4 * b + c, a),
        sketch: sketch([
          line(120, 70, 540, 70, GRAY, {w: 3}),
          line(120, 70, 120, 140, GRAY, {w: 3}),
          line(540, 70, 540, 140, GRAY, {w: 3}),
          line(120, 140, 330, 140, GRAY, {w: 3}),
          box(285, 55, 90, 30, '1 kΩ'),
          box(185, 125, 90, 30, '2 kΩ'),
          line(330, 140, 540, 140, AMBER, {w: 4, head: false}),
          t(435, 170, `${r(c, 1)} mA, 3 → 2`, {c: AMBER, z: 17}),
          node(120, 70, 'v1', v1),
          node(330, 140, 'v2', v2),
          node(540, 70, 'v3', v3),
          t(330, 205, 'reference node = 0 V', {c: GRAY, z: 16}),
        ]),
        stats: [
          {label: 'v1 − v2', value: `${r(v1 - v2, 2)} V`},
          {label: 'current in 3 kΩ', value: `${r(v3 / 3, 2)} mA`},
        ],
        note: 'Every voltage is a weighted sum of the source currents: the circuit is linear.',
      };
    },
  },
  mesh: {
    id: 'hb/ch108/mesh',
    title: 'The three mesh currents',
    subtitle: 'Change the source and the controlled gain',
    formula: '$i_1 = \\dfrac{V}{3(1+k)},\\ i_2 = -2i_1,\\ i_3 = 4i_1$',
    params: [
      {key: 'V', label: 'source V (volts)', meaning: '12 V in the book.', min: 0, max: 24, step: 1, default: 12},
      {key: 'k', label: 'gain k in k·v₁', meaning: '5 in the book.', min: 0, max: 10, step: 0.5, default: 5},
    ],
    compute: ({V, k}) => {
      const i1 = V / (3 * (1 + k));
      const items = [['i1', i1], ['i2', -2 * i1], ['i3', 4 * i1]];
      const top = Math.max(1, 4 * i1);
      return {
        chartType: 'line',
        yLabel: 'i1 (A) against gain k',
        series: series(0, 10, 21, (x) => V / (3 * (1 + x)), k),
        sketch: sketch([
          line(80, 120, 600, 120, INK, {w: 2}),
          items.map(([name, v], n) => {
            const h = (Math.abs(v) / top) * 85;
            const x = 130 + n * 170;
            return [
              `<rect x="${x}" y="${v >= 0 ? 120 - h : 120}" width="70" height="${h}" fill="${v >= 0 ? BLUE : RED}"/>`,
              t(x + 35, v >= 0 ? 145 : 100, name, {b: 1, z: 20}),
              t(x + 125, v >= 0 ? 80 : 160, `${r(v, 3)} A`, {z: 18, c: v >= 0 ? BLUE : RED}),
            ];
          }).flat(),
        ]),
        stats: [
          {label: 'v5', value: `${r(V + 12 * i1, 2)} V`},
          {label: 'i1', value: `${r(i1, 3)} A`},
        ],
        note: 'A negative mesh current simply circulates the other way.',
      };
    },
  },
};

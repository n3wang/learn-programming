import {AMBER, BLUE, GRAY, GREEN, INK, RED, arrow, dot, line, poly, r, series, sketch, t} from './lib';

export default {
  beam: {
    id: 'hb/ch030/beam',
    title: 'Singly reinforced beam',
    subtitle: 'b = 12 in, d = 23 in, f′c = 4000 psi, fy = 60 ksi',
    formula: '$M_n = A_sf_y(d - a/2)$',
    params: [
      {key: 'As', label: 'As (in²)', meaning: 'Area of tension steel.', min: 1, max: 9, step: 0.1, default: 3.8},
    ],
    compute: ({As}) => {
      const [b, d, fc, fy] = [12, 23, 4000, 60000];
      const calc = (x) => {
        const a = (x * fy) / (0.85 * fc * b);
        const c = a / 0.85;
        const et = 0.003 * (d / c - 1);
        const phi = et >= 0.005 ? 0.9 : et <= 0.002 ? 0.65 : 0.65 + (et - 0.002) * (250 / 3);
        return {a, c, et, phi, M: (x * fy * (d - a / 2)) / 1e6};
      };
      const {a, c, et, phi, M} = calc(As);
      const k = 7;
      const top = 30;
      const Y = (z) => top + z * k;
      const zone = et >= 0.005 ? ['tension controlled', GREEN] : et <= 0.002 ? ['compression controlled', RED] : ['transition', AMBER];
      return {
        chartType: 'line',
        yLabel: 'steel area; height is design moment, million in·lb',
        series: series(1, 9, 80, (x) => calc(x).phi * calc(x).M, As),
        sketch: sketch([
          `<rect x="60" y="${top}" width="90" height="${d * k + 14}" fill="#e5e7eb" stroke="${INK}" stroke-width="2"/>`,
          `<rect x="60" y="${top}" width="90" height="${a * k}" fill="${BLUE}" opacity="0.45"/>`,
          line(50, Y(c), 180, Y(c), GRAY, {w: 2, dash: 1}),
          [82, 105, 128].map((x) => dot(x, Y(d), INK, 3 + As * 0.7)),
          t(105, 18, 'a = block', {z: 14, c: BLUE}),
          arrow(330, Y(a / 2), 190, Y(a / 2), BLUE, {w: 5}),
          arrow(190, Y(d), 330, Y(d), RED, {w: 5}),
          t(345, Y(a / 2) + 5, 'C', {a: 'start', c: BLUE, b: 1, z: 18}),
          t(345, Y(d) + 5, 'T', {a: 'start', c: RED, b: 1, z: 18}),
          t(600, 70, `a = ${r(a, 2)} in`, {a: 'end', z: 18}),
          t(600, 104, `φMn = ${r(phi * M, 2)} ×10⁶`, {a: 'end', b: 1, z: 22}),
          t(600, 138, `εt = ${r(et, 4)}`, {a: 'end', z: 18}),
          t(600, 170, zone[0], {a: 'end', c: zone[1], b: 1, z: 18}),
        ]),
        stats: [
          {label: 'Mn', value: `${r(M, 2)} ×10⁶ in·lb`},
          {label: 'φ', value: `${r(phi, 2)}`},
          {label: 'φMn', value: `${r(phi * M, 2)} ×10⁶`},
        ],
        note: 'More steel deepens the block, lowers the steel strain and eventually costs you in φ: ductility is part of the strength.',
      };
    },
  },
};

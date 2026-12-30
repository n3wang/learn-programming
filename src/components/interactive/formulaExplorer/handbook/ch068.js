import {AMBER, BLUE, GRAY, GREEN, INK, RED, bars, line, path, r, range, series, sketch, t} from './lib';

const otto = (rv) => 100 * (1 - rv ** -0.4);
const diesel = (rv, rc) => 100 * (1 - (rv ** -0.4 * (rc ** 1.4 - 1)) / ((rc - 1) * 1.4));

// Table 68.1: name, displacement (L), power (kW), rpm, strokes
const ENGINES = [
  ['utility two-stroke', 0.1, 8.9, 9000, 2],
  ['motorcycle four-stroke', 0.89, 61, 6800, 4],
  ['car, naturally aspirated', 2.2, 73, 5200, 4],
  ['car, turbocharged', 2.2, 106, 5600, 4],
  ['truck diesel, four-stroke', 10, 201, 1900, 4],
  ['aircraft radial, boosted', 30, 1140, 2800, 4],
  ['locomotive, four-stroke', 239, 3400, 1000, 4],
  ['large marine, two-stroke', 14500, 36000, 87, 2],
];

export default {
  cycles: {
    id: 'hb/ch068/cycles',
    title: 'Otto against diesel',
    subtitle: 'Ideal air-standard efficiency, γ = 1.4',
    formula: '$\\eta = 1-r_v^{1-\\gamma}\\dfrac{r_c^\\gamma-1}{(r_c-1)\\gamma}$',
    params: [
      {key: 'rv', label: 'compression ratio', meaning: 'SI about 8 to 11, CI about 14 to 23.', min: 5, max: 24, step: 0.5, default: 9},
      {key: 'rc', label: 'cutoff ratio', meaning: 'Diesel only; grows with load.', min: 1.2, max: 5, step: 0.1, default: 2},
    ],
    compute: ({rv, rc}) => {
      const px = (x) => 70 + ((x - 5) / 19) * 500;
      const py = (y) => 195 - (y / 80) * 175;
      const curve = (fn) => range(5, 24, 0.25).map((x, i) => `${i ? 'L' : 'M'}${px(x)} ${py(fn(x))}`).join(' ');
      return {
        chartType: 'line',
        yLabel: 'diesel efficiency, %, against compression ratio',
        series: series(5, 24, 38, (x) => diesel(x, rc), rv),
        sketch: sketch([
          line(70, 15, 70, 195, GRAY, {w: 2}),
          line(70, 195, 570, 195, GRAY, {w: 2}),
          path(curve(otto), 'none', BLUE, 4),
          path(curve((x) => diesel(x, rc)), 'none', AMBER, 4),
          line(px(rv), 15, px(rv), 195, RED, {w: 2, dash: true}),
          t(575, 150, 'Otto', {c: BLUE, b: true, a: 'end'}),
          t(575, 175, 'diesel', {c: AMBER, b: true, a: 'end'}),
          t(320, 218, 'compression ratio, 5 to 24', {c: GRAY}),
        ]),
        stats: [
          {label: 'Otto', value: `${r(otto(rv), 1)} %`},
          {label: 'diesel', value: `${r(diesel(rv, rc), 1)} %`},
        ],
        note: 'At equal compression the Otto cycle wins; diesels gain by compressing much more.',
      };
    },
  },
  bmep: {
    id: 'hb/ch068/bmep',
    title: 'Comparing engines of every size',
    subtitle: 'Data from Table 68.1',
    formula: '$\\text{BMEP} = \\dfrac{P\\,n_R}{V_d\\,N}$',
    params: [{key: 'i', label: 'engine', meaning: '1 is smallest, 8 is largest.', min: 1, max: 8, step: 1, default: 3}],
    compute: ({i}) => {
      const calc = ([, V, P, N, s]) => (P * (s / 2) * 6e4) / (V * N);
      const e = ENGINES[i - 1];
      return {
        chartType: 'line',
        yLabel: 'BMEP, kPa, by engine number',
        series: ENGINES.map((x, k) => ({x: k + 1, y: calc(x), highlight: k + 1 === i})),
        sketch: sketch(
          ENGINES.flatMap((x, k) => {
            const on = k + 1 === i;
            const y = 14 + k * 26;
            return [
              t(205, y + 13, x[0], {c: on ? INK : GRAY, b: on, a: 'end'}),
              `<rect x="215" y="${y}" width="${(calc(x) / 1800) * 340}" height="18" rx="3" fill="${on ? GREEN : '#d1d5db'}"/>`,
            ];
          }),
        ),
        stats: [
          {label: 'BMEP', value: `${r(calc(e), 0)} kPa`},
          {label: 'power per litre', value: `${r(e[2] / e[1], 1)} kW/L`},
          {label: 'speed', value: `${e[3]} rpm`},
        ],
        note: 'Power per litre follows speed; BMEP shows how hard each cycle works.',
      };
    },
  },
};

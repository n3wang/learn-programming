import {AMBER, BLUE, GRAY, GREEN, INK, arrow, box, r, series, sketch, t} from './lib';

export default {
  train: {
    id: 'hb/ch090/train',
    title: 'BOD down the train',
    subtitle: 'Each stage removes a share of what reaches it',
    formula: '$C_{out} = C_{in}(1 - p)(1 - s)$',
    params: [
      {key: 'C', label: 'influent BOD₅ (mg/L)', meaning: 'Raw sewage.', min: 100, max: 400, step: 10, default: 220},
      {key: 'p', label: 'primary removal (%)', meaning: 'Settling, usually 25 to 35.', min: 25, max: 35, step: 1, default: 30},
      {key: 's', label: 'secondary removal (%)', meaning: 'Of what enters it.', min: 60, max: 95, step: 1, default: 85},
    ],
    compute: ({C, p, s}) => {
      const a = C * (1 - p / 100);
      const b = a * (1 - s / 100);
      const bar = (x, v, color, name) => [
        `<rect x="${x}" y="${(170 - v * 0.34).toFixed(1)}" width="100" height="${(v * 0.34).toFixed(1)}" rx="6" fill="${color}"/>`,
        t(x + 50, 160 - v * 0.34, `${r(v, 0)}`, {b: 1, z: 18}),
        t(x + 50, 195, name, {c: GRAY, z: 15}),
      ];
      return {
        chartType: 'line',
        yLabel: 'effluent BOD (mg/L) against secondary removal (%)',
        series: series(60, 95, 36, (v) => a * (1 - v / 100), s),
        sketch: sketch([
          ...bar(70, C, GRAY, 'raw'),
          ...bar(270, a, AMBER, 'after primary'),
          ...bar(470, b, b <= 30 ? GREEN : BLUE, 'after secondary'),
          arrow(185, 130, 255, 130, INK, {w: 4}),
          arrow(385, 130, 455, 130, INK, {w: 4}),
        ]),
        stats: [
          {label: 'after primary', value: `${r(a, 0)} mg/L`},
          {label: 'final', value: `${r(b, 1)} mg/L`},
          {label: 'overall removal', value: `${r(100 * (1 - b / C), 1)} %`},
        ],
        note: 'The stages multiply. Secondary treatment does most of the work.',
      };
    },
  },
  sludge: {
    id: 'hb/ch090/sludge',
    title: 'Squeezing out the water',
    subtitle: 'Volume that remains as solids content rises',
    formula: '$V_2/V_1 \\approx (100 - p_1)/(100 - p_2)$',
    params: [
      {key: 'a', label: 'starting solids (%)', meaning: 'Wet sludge.', min: 0.5, max: 7, step: 0.5, default: 1},
      {key: 'b', label: 'final solids (%)', meaning: 'After thickening or dewatering.', min: 7, max: 30, step: 1, default: 7},
    ],
    compute: ({a, b}) => {
      const f = a / b;
      return {
        chartType: 'line',
        yLabel: 'volume remaining (%) against final solids (%)',
        series: series(7, 30, 24, (v) => (100 * a) / v, b),
        sketch: sketch([
          box(60, 30, 180, 150, '', 'plain'),
          `<rect x="63" y="33" width="174" height="144" fill="#d6b98c"/>`,
          arrow(260, 105, 370, 105, INK, {w: 5}),
          box(390, 30, 180, 150, '', 'plain'),
          `<rect x="393" y="${(177 - 144 * f).toFixed(1)}" width="174" height="${(144 * f).toFixed(1)}" fill="${AMBER}"/>`,
          t(150, 205, `100 m³ at ${r(a, 1)} %`, {z: 17, b: 1}),
          t(480, 205, `${r(100 * f, 1)} m³ at ${r(b, 0)} %`, {z: 17, b: 1}),
        ]),
        stats: [
          {label: 'volume left', value: `${r(100 * f, 1)} %`},
          {label: 'water removed per 100 m³', value: `${r(100 * (1 - f), 1)} m³`},
          {label: 'reduction factor', value: `${r(b / a, 1)} ×`},
        ],
        note: 'The first few percent of solids save the most volume.',
      };
    },
  },
};

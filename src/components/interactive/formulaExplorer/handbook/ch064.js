import {AMBER, BLUE, GRAY, GREEN, INK, RED, line, path, r, range, series, sketch, t} from './lib';

// log10(µm) ranges read from Figure 64.6
const METHODS = [
  ['Flotation', 0.65, 2.65],
  ['Deep-bed filtration', -2.3, 2.35],
  ['Screening', 1.75, 3.7],
  ['Cycloning', 0.75, 2.95],
  ['Sedimentation', -1.3, 3.1],
  ['Cake filtration', 0.5, 2.25],
  ['Microfiltration', -1.3, 1.0],
  ['Ultrafiltration', -2.7, 0.45],
];
const fits = (d) => METHODS.filter(([, a, b]) => d >= a && d <= b);

export default {
  select: {
    id: 'hb/ch064/select',
    title: 'What can separate this particle?',
    subtitle: 'Approximate ranges from the selection chart',
    formula: '$d = 10^{x}\\;\\mu m$',
    params: [{key: 'x', label: 'size exponent x', meaning: '0 is 1 µm, 2 is 100 µm.', min: -2.5, max: 3.5, step: 0.1, default: 0}],
    compute: ({x}) => {
      const px = (v) => 170 + ((v + 3) / 7) * 400;
      const list = fits(x);
      return {
        chartType: 'line',
        yLabel: 'number of suitable methods, against log10 size',
        series: series(-2.5, 3.5, 60, (v) => fits(v).length, x),
        sketch: sketch([
          ...METHODS.flatMap(([name, a, b], i) => {
            const on = x >= a && x <= b;
            const y = 16 + i * 23;
            return [
              t(160, y + 12, name, {c: on ? INK : GRAY, b: on, a: 'end'}),
              `<rect x="${px(a)}" y="${y}" width="${px(b) - px(a)}" height="16" rx="3" fill="${on ? GREEN : '#e5e7eb'}"/>`,
            ];
          }),
          line(px(x), 10, px(x), 200, RED, {w: 3}),
          t(px(x), 215, `${r(10 ** x, x < 0 ? 3 : 0)} µm`, {c: RED, b: true}),
        ]),
        stats: [
          {label: 'particle size', value: `${r(10 ** x, x < 0 ? 3 : 1)} µm`},
          {label: 'candidates', value: String(list.length)},
        ],
        note: list.length ? list.map(([n]) => n).join(', ') : 'Outside the chart ranges.',
      };
    },
  },
  cake: {
    id: 'hb/ch064/cake',
    title: 'Constant-pressure cake filtration',
    subtitle: 'A = 0.5 m², water-like filtrate, c = 20 kg/m³, Rm = 10¹⁰ 1/m',
    formula: '$t = \\dfrac{K_c}{2}V^2 + \\dfrac{V}{q_0}$',
    params: [
      {key: 'dp', label: 'pressure Δp (bar)', meaning: 'Held constant.', min: 0.5, max: 4, step: 0.25, default: 1},
      {key: 'al', label: 'cake resistance α (10¹¹ m/kg)', meaning: 'Finer particles, higher α.', min: 0.2, max: 4, step: 0.2, default: 1},
      {key: 'V', label: 'filtrate V (m³)', meaning: 'Volume wanted.', min: 0.02, max: 0.3, step: 0.02, default: 0.1},
    ],
    compute: ({dp, al, V}) => {
      const Kc = (1e-3 * 20 * al * 1e11) / (0.25 * dp * 1e5);
      const q = (1e-3 * 1e10) / (0.5 * dp * 1e5);
      const time = (v) => (Kc / 2) * v * v + q * v;
      const top = time(0.3);
      const px = (v) => 70 + (v / 0.3) * 500;
      const py = (s) => 195 - (s / top) * 175;
      return {
        chartType: 'line',
        yLabel: 'time, s, against filtrate volume, m³',
        series: series(0, 0.3, 30, time, V),
        sketch: sketch([
          line(70, 15, 70, 195, GRAY, {w: 2}),
          line(70, 195, 570, 195, GRAY, {w: 2}),
          path(range(0, 0.3, 0.005).map((v, i) => `${i ? 'L' : 'M'}${px(v)} ${py(time(v))}`).join(' '), 'none', BLUE, 4),
          line(px(V), 195, px(V), py(time(V)), RED, {w: 2, dash: true}),
          `<circle cx="${px(V)}" cy="${py(time(V))}" r="7" fill="${RED}"/>`,
          t(85, 40, `t = ${r(time(V), 0)} s`, {c: INK, b: true, a: 'start'}),
          t(320, 218, 'filtrate volume, 0 to 0.3 m³', {c: GRAY}),
        ]),
        stats: [
          {label: 'time', value: `${r(time(V), 0)} s`},
          {label: 'cake share of resistance', value: `${r(((Kc * V) / (Kc * V + q)) * 100, 0)} %`},
          {label: 'filtrate rate now', value: `${r((1000 / (Kc * V + q)), 2)} L/s`},
        ],
        note: 'The curve bends up because the cake keeps thickening.',
      };
    },
  },
};

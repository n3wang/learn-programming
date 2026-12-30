import {AMBER, BLUE, GRAY, GREEN, INK, RED, bars, line, path, r, range, series, sketch, t} from './lib';

const X = (p) => p ** (0.4 / 1.4);
const ideal = (p) => 100 * (1 - 1 / X(p));
const work = (p, T3, eta) => eta * 1.005 * T3 * (1 - 1 / X(p)) - ((1.005 * 288) / eta) * (X(p) - 1);
const real = (p, T3, eta) => {
  const T2 = 288 * (1 + (X(p) - 1) / eta);
  const w = work(p, T3, eta);
  return w > 0 && T3 > T2 ? (100 * w) / (1.005 * (T3 - T2)) : 0;
};

export default {
  brayton: {
    id: 'hb/ch069/brayton',
    title: 'Ideal and real Brayton efficiency',
    subtitle: 'Air at 288 K inlet; same efficiency for compressor and turbine',
    formula: '$\\eta_B = 1 - r^{-(k-1)/k}$',
    params: [
      {key: 'p', label: 'pressure ratio r', meaning: 'Compressor delivery over inlet.', min: 3, max: 40, step: 1, default: 15},
      {key: 'T3', label: 'turbine inlet T₃ (K)', meaning: 'Material limit.', min: 900, max: 1900, step: 50, default: 1400},
      {key: 'eta', label: 'component efficiency', meaning: 'Compressor and turbine alike.', min: 0.75, max: 1, step: 0.01, default: 0.87},
    ],
    compute: ({p, T3, eta}) => {
      const px = (v) => 70 + ((v - 3) / 37) * 500;
      const py = (v) => 195 - (v / 70) * 175;
      const curve = (fn) => range(3, 40, 0.5).map((v, i) => `${i ? 'L' : 'M'}${px(v)} ${py(fn(v))}`).join(' ');
      return {
        chartType: 'line',
        yLabel: 'net work, kJ/kg, against pressure ratio',
        series: series(3, 40, 37, (v) => Math.max(0, work(v, T3, eta)), p),
        sketch: sketch([
          line(70, 15, 70, 195, GRAY, {w: 2}),
          line(70, 195, 570, 195, GRAY, {w: 2}),
          path(curve(ideal), 'none', GRAY, 3),
          path(curve((v) => real(v, T3, eta)), 'none', BLUE, 4),
          line(px(p), 15, px(p), 195, RED, {w: 2, dash: true}),
          t(575, 150, 'ideal efficiency', {c: GRAY, a: 'end'}),
          t(575, 175, 'real efficiency', {c: BLUE, b: true, a: 'end'}),
          t(320, 218, 'pressure ratio, 3 to 40', {c: GRAY}),
        ]),
        stats: [
          {label: 'ideal efficiency', value: `${r(ideal(p), 1)} %`},
          {label: 'real efficiency', value: `${r(real(p, T3, eta), 1)} %`},
          {label: 'net work', value: `${r(work(p, T3, eta), 0)} kJ/kg`},
        ],
        note: 'Move T₃: the grey ideal curve does not budge, the real one does.',
      };
    },
  },
  combined: {
    id: 'hb/ch069/combined',
    title: 'Stacking two cycles',
    subtitle: 'Heat rejected by the gas turbine feeds the steam turbine',
    formula: '$\\eta_{CC}=\\eta_B+\\eta_R-\\eta_B\\eta_R$',
    params: [
      {key: 'b', label: 'gas turbine efficiency (%)', meaning: 'Topping cycle.', min: 25, max: 45, step: 1, default: 40},
      {key: 'c', label: 'steam cycle efficiency (%)', meaning: 'Bottoming cycle.', min: 15, max: 40, step: 1, default: 30},
    ],
    compute: ({b, c}) => {
      const total = b + c - (b * c) / 100;
      return {
        chartType: 'line',
        yLabel: 'combined efficiency, %, against steam efficiency',
        series: series(15, 40, 25, (x) => b + x - (b * x) / 100, c),
        sketch: sketch([
          bars(
            [
              {label: 'gas turbine work', value: b, color: RED, text: `${b} %`},
              {label: 'steam turbine work', value: total - b, color: BLUE, text: `${r(total - b, 1)} %`},
              {label: 'rejected', value: 100 - total, color: GRAY, text: `${r(100 - total, 1)} %`},
            ],
            {max: 100, x: 180, w: 350, y: 30, gap: 58},
          ),
        ]),
        stats: [{label: 'combined', value: `${r(total, 1)} %`}],
        note: 'Shares of the fuel heat; duct and exchanger losses not included.',
      };
    },
  },
};

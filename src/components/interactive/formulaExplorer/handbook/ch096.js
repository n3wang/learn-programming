import {AMBER, BLUE, GRAY, GREEN, INK, RED, circle, line, poly, r, series, sketch, t} from './lib';

const fact = (n) => (n <= 1 ? 1 : n * fact(n - 1));

export default {
  nash: {
    id: 'hb/ch096/nash',
    title: 'Nash cascade of reservoirs',
    subtitle: 'The unit hydrograph from n reservoirs in series',
    formula: '$h(t) = \\dfrac{1}{k\\,\\Gamma(n)}\\left(\\dfrac{t}{k}\\right)^{n-1}e^{-t/k}$',
    params: [
      {key: 'n', label: 'reservoirs n', meaning: 'More reservoirs, later and rounder peak.', min: 1, max: 6, step: 1, default: 3},
      {key: 'k', label: 'lag k (hours)', meaning: 'Storage time of each.', min: 0.5, max: 3, step: 0.25, default: 1.5},
    ],
    compute: ({n, k}) => {
      const h = (x) => (Math.pow(x / k, n - 1) * Math.exp(-x / k)) / (k * fact(n - 1));
      const tp = (n - 1) * k;
      const top = Math.max(h(tp), 1e-6);
      const x = (v) => 60 + (v / 20) * 530;
      const y = (v) => 175 - Math.min(1, v / top) * 140;
      const pts = Array.from({length: 101}, (_, i) => i * 0.2).map((v) => [x(v), y(h(v))]);
      return {
        chartType: 'line',
        yLabel: 'runoff rate per unit of rain, against hours',
        series: series(0, 20, 41, h, tp),
        sketch: sketch([
          line(60, 175, 600, 175, INK, {w: 3}),
          line(x(tp), 175, x(tp), y(h(tp)), GRAY, {w: 2, d: 1}),
          poly(pts, BLUE, 4),
          circle(x(tp), y(h(tp)), 8, RED),
          t(tp > 9 ? 200 : 440, 45, `peak at ${r(tp, 2)} h`, {b: 1, z: 20, c: RED}),
          t(330, 205, 'the area under the curve is always 1', {z: 16, c: GRAY}),
        ]),
        stats: [
          {label: 'time to peak', value: `${r(tp, 2)} h`},
          {label: 'mean lag nk', value: `${r(n * k, 2)} h`},
          {label: 'peak ordinate', value: `${r(h(tp), 3)} 1/h`},
        ],
        note: 'At n = 1 the peak is immediate: one linear reservoir.',
      };
    },
  },
  curveNumber: {
    id: 'hb/ch096/curve-number',
    title: 'How much of the rain runs off?',
    subtitle: 'SCS curve number method',
    formula: '$Q = \\dfrac{(P - 0.2S)^2}{P + 0.8S}$',
    params: [
      {key: 'P', label: 'rain P (in.)', meaning: 'Storm depth.', min: 0.5, max: 10, step: 0.5, default: 4},
      {key: 'CN', label: 'curve number', meaning: 'About 60 woods, 75 lawn on tight soil, 98 pavement.', min: 40, max: 98, step: 1, default: 75},
    ],
    compute: ({P, CN}) => {
      const S = 1000 / CN - 10;
      const Ia = 0.2 * S;
      const f = (p) => (p <= Ia ? 0 : (p - Ia) ** 2 / (p - Ia + S));
      const Q = f(P);
      const lost = Math.min(P, Ia);
      const held = P - lost - Q;
      const w = (v) => (v / P) * 540;
      const rect = (x, wd, fill) => `<rect x="${x}" y="70" width="${Math.max(0, wd)}" height="60" fill="${fill}" stroke="${INK}" stroke-width="2"/>`;
      return {
        chartType: 'line',
        yLabel: 'runoff (in.) against rain (in.)',
        series: series(0, 10, 41, f, P),
        sketch: sketch([
          t(320, 40, `${r(P, 1)} in. of rain splits into`, {b: 1, z: 19}),
          rect(50, w(lost), '#e5e7eb'),
          rect(50 + w(lost), w(held), '#bbf7d0'),
          rect(50 + w(lost) + w(held), w(Q), '#93c5fd'),
          t(110, 165, `lost first ${r(lost, 2)}`, {c: GRAY, b: 1, z: 17}),
          t(320, 165, `soaks in ${r(held, 2)}`, {c: GREEN, b: 1, z: 17}),
          t(530, 165, `runs off ${r(Q, 2)}`, {c: BLUE, b: 1, z: 17}),
        ]),
        stats: [
          {label: 'retention S', value: `${r(S, 2)} in.`},
          {label: 'runoff', value: `${r(Q, 2)} in.`},
          {label: 'share of rain', value: `${r((100 * Q) / P, 0)} %`},
        ],
        note: 'Small storms produce nothing; large ones shed a growing share.',
      };
    },
  },
};

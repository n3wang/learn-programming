import {AMBER, BLUE, GRAY, GREEN, INK, RED, circle, line, poly, r, range, series, sketch, t} from './lib';

export default {
  hidden: {
    id: 'hb/ch104/hidden',
    title: 'Hide an unstable mode',
    subtitle: 'H = (s − z)/((s − 2)(s + 3))',
    formula: '$y(t) = \\dfrac{2-z}{5}e^{2t} + \\dfrac{3+z}{5}e^{-3t}$',
    params: [{key: 'z', label: 'zero location z', meaning: 'At z = 2 it cancels the unstable pole.', min: -2, max: 4, step: 0.05, default: 2}],
    compute: ({z}) => {
      const y = (v) => ((2 - z) / 5) * Math.exp(2 * v) + ((3 + z) / 5) * Math.exp(-3 * v);
      const hidden = Math.abs(2 - z) < 1e-9;
      const x = (v) => 60 + (v / 2) * 540;
      const py = (v) => 120 - Math.max(-4, Math.min(5, v)) * 22;
      return {
        chartType: 'line',
        yLabel: 'output y(t)',
        series: series(0, 2, 41, y, 1),
        sketch: sketch([
          line(60, py(0), 610, py(0), GRAY, {w: 2}),
          poly(range(0, 2, 0.02).map((v) => [x(v), py(Math.exp(2 * v))]).filter(([, q]) => q > 12), RED, 3),
          poly(range(0, 2, 0.02).map((v) => [x(v), py(y(v))]), BLUE, 4),
          t(470, 40, 'state e²ᵗ', {c: RED, b: 1, z: 20}),
          t(470, 185, hidden ? 'output hides it' : 'output shows it', {c: BLUE, b: 1, z: 20}),
        ]),
        stats: [
          {label: 'weight of e^{2t} in y', value: r((2 - z) / 5, 3)},
          {label: 'y at 2 s', value: r(y(2), 3)},
        ],
        note: 'Even a tiny mismatch leaves a little e^{2t} that wins in the end.',
      };
    },
  },
  poles: {
    id: 'hb/ch104/poles',
    title: 'Move a pole pair',
    subtitle: 'Impulse response tᵏe^(σt)cos(ωt)',
    formula: '$h(t) = t^{k} e^{\\sigma t}\\cos\\omega t$',
    params: [
      {key: 's', label: 'real part σ', meaning: 'Negative decays, positive grows.', min: -1.5, max: 0.5, step: 0.1, default: -0.5},
      {key: 'w', label: 'imaginary part ω', meaning: 'Oscillation frequency.', min: 0, max: 10, step: 0.5, default: 4},
      {key: 'k', label: 'extra repeats k', meaning: '0 for single poles, 1 for double.', min: 0, max: 1, step: 1, default: 0},
    ],
    compute: ({s, w, k}) => {
      const h = (v) => (k ? v : 1) * Math.exp(s * v) * Math.cos(w * v);
      const data = range(0, 6, 0.02).map((v) => [v, h(v)]);
      const top = Math.max(1, ...data.map(([, v]) => Math.abs(v)));
      const x = (v) => 260 + (v / 6) * 360;
      const py = (v) => 105 - (v / top) * 90;
      const px = 130 + s * 60;
      const verdict = s > 0 || (s === 0 && k) ? 'unstable' : s === 0 ? 'marginal' : 'stable';
      return {
        chartType: 'line',
        yLabel: 'h(t)',
        series: series(0, 6, 121, h, 0),
        sketch: sketch([
          line(20, 105, 180, 105, GRAY, {w: 2}),
          line(130, 10, 130, 200, GRAY, {w: 2}),
          ...[1, -1].map((m) => t(px, 105 - m * w * 8, k ? '✱' : '✕', {c: RED, b: 1, z: 22})),
          line(x(0), 105, 620, 105, GRAY, {w: 2}),
          poly(data.map(([a, b]) => [x(a), py(b)]), BLUE, 3),
          t(80, 205, verdict, {b: 1, z: 22, c: verdict === 'stable' ? GREEN : verdict === 'marginal' ? AMBER : RED}),
        ]),
        stats: [
          {label: 'verdict', value: verdict},
          {label: 'peak |h| in 6 s', value: r(Math.max(...data.map(([, v]) => Math.abs(v))), 3)},
        ],
        note: 'Cross the imaginary axis, or double a pole on it, and the response stops dying.',
      };
    },
  },
};

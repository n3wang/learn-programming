import {AMBER, BLUE, GRAY, GREEN, INK, RED, arrow, box, line, poly, r, series, sketch, t} from './lib';

// Unit step response of (b1 s + b0) / (s^2 + a1 s + a0) in controllable form.
function step(a1, a0, b1, b0, T, n) {
  const dt = T / n / 8;
  let v = 0;
  let w = 0;
  const out = [[0, 0]];
  for (let i = 1; i <= n; i++) {
    for (let j = 0; j < 8; j++) {
      const f = (p, q) => [q, 1 - a1 * q - a0 * p];
      const k1 = f(v, w);
      const k2 = f(v + (dt / 2) * k1[0], w + (dt / 2) * k1[1]);
      const k3 = f(v + (dt / 2) * k2[0], w + (dt / 2) * k2[1]);
      const k4 = f(v + dt * k3[0], w + dt * k3[1]);
      v += (dt / 6) * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]);
      w += (dt / 6) * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1]);
    }
    out.push([(i * T) / n, b0 * v + b1 * w]);
  }
  return out;
}

export default {
  feedback: {
    id: 'hb/ch099/feedback',
    title: 'What feedback does to a lag',
    subtitle: 'G = K/(s + 1) with feedback gain F',
    formula: '$H = \\dfrac{G}{1+GF} = \\dfrac{K}{s + 1 + KF}$',
    params: [
      {key: 'K', label: 'forward gain K', meaning: 'Gain of the forward block.', min: 1, max: 30, step: 1, default: 8},
      {key: 'F', label: 'feedback gain F', meaning: '0 opens the loop.', min: 0, max: 1, step: 0.05, default: 0.5},
    ],
    compute: ({K, F}) => {
      const pole = 1 + K * F;
      const dc = K / pole;
      const f = (x) => dc * (1 - Math.exp(-pole * x));
      const loop = [
        arrow(20, 70, 70, 70, INK, {w: 3}),
        `<circle cx="90" cy="70" r="20" fill="#fff" stroke="${INK}" stroke-width="3"/>`,
        t(90, 72, 'Σ', {b: 1, z: 20}),
        arrow(110, 70, 160, 70, INK, {w: 3}),
        box(160, 45, 130, 50, `${K}/(s+1)`),
        arrow(290, 70, 380, 70, INK, {w: 3}),
        line(340, 70, 340, 160, INK, {w: 3}),
        line(340, 160, 290, 160, INK, {w: 3}),
        box(160, 135, 130, 50, `${r(F, 2)}`),
        line(160, 160, 90, 160, INK, {w: 3}),
        arrow(90, 160, 90, 92, INK, {w: 3}),
        t(74, 105, '−', {b: 1, z: 22, c: RED}),
      ];
      return {
        chartType: 'line',
        yLabel: 'step response against time (s)',
        series: series(0, 4, 81, f, 0),
        sketch: sketch([
          ...loop,
          t(500, 70, `gain ${r(dc, 2)}`, {b: 1, z: 22, c: BLUE}),
          t(500, 120, `pole −${r(pole, 2)}`, {b: 1, z: 22, c: GREEN}),
        ]),
        stats: [
          {label: 'closed loop gain', value: r(dc, 3)},
          {label: 'time constant', value: `${r(1 / pole, 3)} s`},
        ],
        note: 'Feedback trades gain for speed: their product stays equal to K.',
      };
    },
  },
  canonical: {
    id: 'hb/ch099/canonical',
    title: 'Run the integrator chain',
    subtitle: 'Step response of (b₁s + b₀)/(s² + a₁s + a₀)',
    formula: '$\\dfrac{Y}{X} = \\dfrac{b_1 s + b_0}{s^2 + a_1 s + a_0}$',
    params: [
      {key: 'a1', label: 'a₁ (feedback from first integrator)', meaning: 'Damping.', min: 0.5, max: 8, step: 0.5, default: 3},
      {key: 'a0', label: 'a₀ (feedback from second)', meaning: 'Sets the natural frequency.', min: 1, max: 20, step: 1, default: 11},
      {key: 'b1', label: 'b₁ (forward)', meaning: 'Adds the derivative.', min: 0, max: 6, step: 0.5, default: 2},
      {key: 'b0', label: 'b₀ (forward)', meaning: 'Sets the final value.', min: 0, max: 20, step: 1, default: 10},
    ],
    compute: ({a1, a0, b1, b0}) => {
      const data = step(a1, a0, b1, b0, 6, 150);
      const top = Math.max(0.1, ...data.map((d) => d[1]));
      const x = (v) => 60 + (v / 6) * 540;
      const y = (v) => 180 - (v / top) * 150;
      const at = (tt) => data[Math.min(150, Math.max(0, Math.round(tt * 25)))][1];
      return {
        chartType: 'line',
        yLabel: 'output against time (s)',
        series: series(0, 6, 76, at, 0),
        sketch: sketch([
          line(60, 180, 610, 180, INK, {w: 3}),
          line(60, 20, 60, 180, INK, {w: 3}),
          line(60, y(b0 / a0), 600, y(b0 / a0), GREEN, {w: 2, d: 1}),
          poly(data.map(([a, v]) => [x(a), y(v)]), BLUE, 4),
          t(330, 205, `settles at b₀/a₀ = ${r(b0 / a0, 3)}`, {b: 1, z: 18}),
        ]),
        stats: [
          {label: 'final value', value: r(b0 / a0, 3)},
          {label: 'damping ratio', value: r(a1 / (2 * Math.sqrt(a0)), 2)},
        ],
        note: 'The a’s set the shape of the response; the b’s only mix the states into the output.',
      };
    },
  },
};

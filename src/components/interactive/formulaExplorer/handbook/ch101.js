import {AMBER, BLUE, GRAY, GREEN, INK, RED, arrow, circle, line, poly, r, range, series, sketch, t} from './lib';

const rad = (d) => (d * Math.PI) / 180;

export default {
  linearize: {
    id: 'hb/ch101/linearize',
    title: 'A tangent line for a pendulum',
    subtitle: 'sin θ against its linearization about θ₀',
    formula: '$\\sin\\theta \\approx \\sin\\theta_0 + \\cos\\theta_0\\,(\\theta - \\theta_0)$',
    params: [
      {key: 't0', label: 'reference angle θ₀ (°)', meaning: 'Where the model is linearized.', min: 0, max: 180, step: 5, default: 0},
      {key: 'dt', label: 'deviation (°)', meaning: 'Distance from the reference.', min: -90, max: 90, step: 5, default: 40},
    ],
    compute: ({t0, dt}) => {
      const exact = Math.sin(rad(t0 + dt));
      const approx = Math.sin(rad(t0)) + Math.cos(rad(t0)) * rad(dt);
      const x = (d) => 60 + ((d + 90) / 360) * 540;
      const y = (v) => 105 - v * 45;
      const tangent = (d) => Math.sin(rad(t0)) + Math.cos(rad(t0)) * rad(d - t0);
      const clip = (v) => Math.max(-2, Math.min(2, v));
      return {
        chartType: 'line',
        yLabel: 'exact value against deviation (°)',
        series: series(-90, 90, 37, (d) => Math.sin(rad(t0 + d)), dt),
        sketch: sketch([
          line(60, 105, 600, 105, GRAY, {w: 2}),
          poly(range(-90, 270, 5).map((d) => [x(d), y(Math.sin(rad(d)))]), BLUE, 4),
          poly(range(t0 - 75, t0 + 75, 5).map((d) => [x(d), y(clip(tangent(d)))]), AMBER, 3),
          circle(x(t0), y(Math.sin(rad(t0))), 7, INK),
          circle(x(t0 + dt), y(exact), 6, BLUE),
          circle(x(t0 + dt), y(clip(approx)), 6, AMBER),
          t(330, 210, `A entry ∝ −cos θ₀ = ${r(-Math.cos(rad(t0)), 2)}`, {b: 1, z: 18}),
        ]),
        stats: [
          {label: 'exact', value: r(exact, 3)},
          {label: 'linear', value: r(approx, 3)},
        ],
        note: 'For θ̈ = −(g/L) sin θ: hanging (0°) gives a stable A, upright (180°) an unstable one.',
      };
    },
  },
  controllability: {
    id: 'hb/ch101/controllability',
    title: 'Can one input steer two modes?',
    subtitle: 'A = diag(λ₁, λ₂), B = [b₁, b₂]ᵀ',
    formula: '$\\det P = b_1 b_2 (\\lambda_2 - \\lambda_1)$',
    params: [
      {key: 'l1', label: 'λ₁', meaning: 'First mode.', min: -5, max: 1, step: 0.5, default: -1},
      {key: 'l2', label: 'λ₂', meaning: 'Second mode.', min: -5, max: 1, step: 0.5, default: -3},
      {key: 'b1', label: 'b₁', meaning: 'Input into mode 1.', min: -2, max: 2, step: 0.5, default: 1},
      {key: 'b2', label: 'b₂', meaning: 'Input into mode 2.', min: -2, max: 2, step: 0.5, default: 1},
    ],
    compute: ({l1, l2, b1, b2}) => {
      const det = b1 * b2 * (l2 - l1);
      const ox = 200;
      const oy = 105;
      const vec = (a, b, c, label) => {
        const n = Math.hypot(a, b);
        if (!n) return t(ox + 20, oy - 20, `${label} = 0`, {c, b: 1, z: 16});
        const k = Math.min(1, 3 / n) * 30;
        return [arrow(ox, oy, ox + a * k, oy - b * k, c, {w: 5}), t(ox + a * k + 26, oy - b * k + (label === 'AB' ? 16 : -8), label, {c, b: 1, z: 18})].join('');
      };
      return {
        chartType: 'line',
        yLabel: 'det P against λ₂',
        series: series(-5, 1, 25, (x) => b1 * b2 * (x - l1), l2),
        sketch: sketch([
          line(80, oy, 320, oy, GRAY, {w: 2}),
          line(ox, 10, ox, 200, GRAY, {w: 2}),
          vec(b1, b2, BLUE, 'B'),
          vec(l1 * b1, l2 * b2, AMBER, 'AB'),
          t(480, 80, `det P = ${r(det, 2)}`, {b: 1, z: 24}),
          t(480, 130, det ? 'controllable' : 'not controllable', {b: 1, z: 22, c: det ? GREEN : RED}),
        ]),
        stats: [{label: 'det P', value: r(det, 3)}],
        note: 'B and AB must point in different directions. Twin eigenvalues or a zero in B make them line up.',
      };
    },
  },
};

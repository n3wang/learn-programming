import {AMBER, BLUE, GRAY, GREEN, INK, RED, circle, line, poly, r, series, sketch, t} from './lib';

// Response of m v2'' + b v2' + k v2 = b v1' + k v1 to a unit step in v1, from rest.
function stepResponse(m, b, k, T, n) {
  const dt = T / n;
  // State space: x1' = x2, x2' = (1 - k x1 - b x2) / m, y = k x1 + b x2.
  let x1 = 0;
  let x2 = 0;
  const f = (a, c) => [c, (1 - k * a - b * c) / m];
  const out = [[0, 0]];
  for (let i = 1; i <= n; i++) {
    for (let j = 0; j < 4; j++) {
      const h = dt / 4;
      const k1 = f(x1, x2);
      const k2 = f(x1 + (h / 2) * k1[0], x2 + (h / 2) * k1[1]);
      const k3 = f(x1 + (h / 2) * k2[0], x2 + (h / 2) * k2[1]);
      const k4 = f(x1 + h * k3[0], x2 + h * k3[1]);
      x1 += (h / 6) * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]);
      x2 += (h / 6) * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1]);
    }
    out.push([i * dt, k * x1 + b * x2]);
  }
  return out;
}

export default {
  pole: {
    id: 'hb/ch098/pole',
    title: 'Where the poles are, what the signal does',
    subtitle: 'A pair of poles at σ ± jω',
    formula: '$f(t) = e^{\\sigma t}\\cos\\omega t$',
    params: [
      {key: 'a', label: 'real part σ', meaning: 'Negative decays, positive grows.', min: -2, max: 0.5, step: 0.1, default: -0.5},
      {key: 'w', label: 'imaginary part ω', meaning: 'Oscillation in rad/s.', min: 0, max: 8, step: 0.5, default: 4},
    ],
    compute: ({a, w}) => {
      const f = (x) => Math.exp(a * x) * Math.cos(w * x);
      const top = Math.max(1, Math.exp(a * 6));
      const px = (s) => 130 + s * 45;
      const py = (v) => 110 - v * 10;
      const x = (v) => 260 + (v / 6) * 340;
      const y = (v) => 110 - (v / top) * 85;
      const pts = Array.from({length: 181}, (_, i) => i / 30).map((v) => [x(v), y(f(v))]);
      const cross = (cx, cy) => [line(cx - 7, cy - 7, cx + 7, cy + 7, RED, {w: 4}), line(cx - 7, cy + 7, cx + 7, cy - 7, RED, {w: 4})];
      const kind = a > 0 ? 'grows: unstable' : a === 0 ? 'neither grows nor decays' : 'decays';
      return {
        chartType: 'line',
        yLabel: 'f(t) against time (s)',
        series: series(0, 6, 121, f, 0),
        sketch: sketch([
          line(30, 110, 200, 110, GRAY, {w: 2}),
          line(130, 15, 130, 205, GRAY, {w: 2}),
          ...cross(px(a), py(w)),
          ...cross(px(a), py(-w)),
          t(60, 25, 's plane', {c: GRAY, z: 16}),
          line(260, 110, 600, 110, INK, {w: 2}),
          poly(pts, BLUE, 3),
          t(430, 210, kind, {b: 1, z: 18, c: a > 0 ? RED : INK}),
        ]),
        stats: [
          {label: 'time constant', value: a === 0 ? 'none' : `${r(1 / Math.abs(a), 2)} s`},
          {label: 'period', value: w === 0 ? 'none' : `${r((2 * Math.PI) / w, 2)} s`},
        ],
        note: 'Left of the axis the signal dies away; higher poles ring faster.',
      };
    },
  },
  step: {
    id: 'hb/ch098/step',
    title: 'Step response of the mass',
    subtitle: 'Velocity of the mass when the input jumps to 1 m/s',
    formula: '$G(s) = \\dfrac{bs + k}{ms^2 + bs + k}$',
    params: [
      {key: 'm', label: 'mass m (kg)', meaning: 'Inertia.', min: 0.5, max: 8, step: 0.5, default: 2},
      {key: 'b', label: 'damping b (N·s/m)', meaning: 'Damper.', min: 0.5, max: 20, step: 0.5, default: 4},
      {key: 'k', label: 'stiffness k (N/m)', meaning: 'Spring.', min: 1, max: 40, step: 1, default: 10},
    ],
    compute: ({m, b, k}) => {
      const data = stepResponse(m, b, k, 10, 200);
      const zeta = b / (2 * Math.sqrt(k * m));
      const peak = Math.max(...data.map((d) => d[1]));
      const x = (v) => 60 + (v / 10) * 540;
      const y = (v) => 180 - (v / 2) * 150;
      const at = (tt) => data[Math.min(200, Math.max(0, Math.round(tt * 20)))][1];
      return {
        chartType: 'line',
        yLabel: 'velocity v2 (m/s) against time (s)',
        series: series(0, 10, 101, at, 0),
        sketch: sketch([
          line(60, 180, 610, 180, INK, {w: 3}),
          line(60, 20, 60, 180, INK, {w: 3}),
          line(60, y(1), 600, y(1), GREEN, {w: 2, d: 1}),
          t(585, y(1) - 12, 'input', {c: GREEN, z: 16}),
          poly(data.map(([a, v]) => [x(a), y(v)]), BLUE, 4),
          t(330, 205, `ζ = ${r(zeta, 2)}: ${zeta < 1 ? 'rings' : 'no ringing'}`, {b: 1, z: 18}),
        ]),
        stats: [
          {label: 'natural frequency', value: `${r(Math.sqrt(k / m), 2)} rad/s`},
          {label: 'damping ratio', value: r(zeta, 2)},
          {label: 'peak', value: `${r(peak, 2)} m/s`},
        ],
        note: 'The final value is G(0) = 1: the mass ends at the input velocity.',
      };
    },
  },
};

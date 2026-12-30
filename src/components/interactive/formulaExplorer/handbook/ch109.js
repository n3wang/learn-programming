import {AMBER, BLUE, GRAY, GREEN, INK, RED, arrow, circle, line, poly, r, range, series, sketch, t} from './lib';

const rad = (d) => (d * Math.PI) / 180;

export default {
  rotate: {
    id: 'hb/ch109/rotate',
    title: 'Turn the phasor',
    subtitle: 'The height of the arrow is the voltage',
    formula: '$v = V_m \\sin(\\omega t + \\phi)$',
    params: [
      {key: 'V', label: 'peak Vm (V)', meaning: 'Length of the arrow.', min: 20, max: 170, step: 5, default: 170},
      {key: 'p', label: 'phase φ (°)', meaning: 'Starting angle.', min: -180, max: 180, step: 15, default: 0},
      {key: 'a', label: 'ωt (°)', meaning: 'Time, as an angle.', min: 0, max: 360, step: 10, default: 40},
    ],
    compute: ({V, p, a}) => {
      const R = (V / 170) * 85;
      const v = V * Math.sin(rad(a + p));
      const cx = 120;
      const cy = 110;
      const px = cx + R * Math.cos(rad(a + p));
      const py = cy - R * Math.sin(rad(a + p));
      const x = (d) => 260 + d;
      return {
        chartType: 'line',
        yLabel: 'v (V) against ωt (°)',
        series: series(0, 360, 37, (d) => V * Math.sin(rad(d + p)), a),
        sketch: sketch([
          circle(cx, cy, R, 'none', GRAY, 2),
          line(20, cy, 640, cy, GRAY, {w: 1.5}),
          line(cx, 20, cx, 200, GRAY, {w: 1.5}),
          arrow(cx, cy, px, py, BLUE, {w: 5}),
          line(px, py, x(a), py, AMBER, {w: 2, d: 1}),
          poly(range(0, 360, 4).map((d) => [x(d), cy - R * Math.sin(rad(d + p))]), BLUE, 3),
          circle(x(a), cy - R * Math.sin(rad(a + p)), 7, AMBER, AMBER, 1),
          t(450, 205, `${V} ∠ ${p}°`, {b: 1, z: 22}),
        ]),
        stats: [
          {label: 'instantaneous v', value: `${r(v, 1)} V`},
          {label: 'rms', value: `${r(V / Math.SQRT2, 1)} V`},
          {label: 'rectangular form', value: `${r(V * Math.cos(rad(p)), 1)} + j${r(V * Math.sin(rad(p)), 1)}`},
        ],
        note: 'Changing φ slides the wave: positive φ moves it earlier.',
      };
    },
  },
  series: {
    id: 'hb/ch109/series',
    title: 'Impedance of a series RLC',
    subtitle: 'L = 100 mH, C = 10 µF',
    formula: '$Z = R + j(\\omega L - 1/\\omega C)$',
    params: [
      {key: 'R', label: 'R (Ω)', meaning: 'Resistance.', min: 10, max: 200, step: 10, default: 50},
      {key: 'f', label: 'frequency (Hz)', meaning: 'Source frequency.', min: 60, max: 400, step: 5, default: 120},
    ],
    compute: ({R, f}) => {
      const w = 2 * Math.PI * f;
      const XL = w * 0.1;
      const XC = 1 / (w * 10e-6);
      const X = XL - XC;
      const Z = Math.hypot(R, X);
      const theta = (Math.atan2(X, R) * 180) / Math.PI;
      const k = 85 / Math.max(R, XL, XC);
      const ox = 150;
      const oy = 110;
      return {
        chartType: 'line',
        yLabel: '|Z| (Ω) against frequency (Hz)',
        series: series(60, 400, 69, (x) => Math.hypot(R, 2 * Math.PI * x * 0.1 - 1 / (2 * Math.PI * x * 10e-6)), f),
        sketch: sketch([
          line(40, oy, 330, oy, GRAY, {w: 1.5}),
          arrow(ox, oy, ox + R * k, oy, INK, {w: 4}),
          arrow(ox - 12, oy, ox - 12, oy - XL * k, BLUE, {w: 5}),
          arrow(ox - 24, oy, ox - 24, oy + XC * k, AMBER, {w: 5}),
          arrow(ox, oy, ox + R * k, oy - X * k, GREEN, {w: 5}),
          t(440, 40, `ωL = ${r(XL, 1)} Ω`, {c: BLUE, b: 1, z: 20}),
          t(440, 75, `1/ωC = ${r(XC, 1)} Ω`, {c: AMBER, b: 1, z: 20}),
          t(440, 125, `Z = ${r(Z, 1)} Ω`, {c: GREEN, b: 1, z: 24}),
          t(440, 160, `θ = ${r(theta, 1)}°`, {c: GREEN, z: 20}),
          t(440, 200, X > 0 ? 'inductive: current lags' : X < 0 ? 'capacitive: current leads' : 'resonant', {z: 18}),
        ]),
        stats: [
          {label: '|Z|', value: `${r(Z, 1)} Ω`},
          {label: 'angle', value: `${r(theta, 1)}°`},
          {label: 'resonant frequency', value: `${r(1 / (2 * Math.PI * Math.sqrt(0.1 * 10e-6)), 1)} Hz`},
        ],
        note: 'The impedance is smallest, and purely R, at resonance.',
      };
    },
  },
};

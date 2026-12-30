import {AMBER, BLUE, GRAY, GREEN, INK, RED, circle, line, poly, r, range, series, sketch, t} from './lib';

const db = (w, z) => -10 * Math.log10((1 - w * w) ** 2 + (2 * z * w) ** 2);
const T = (w) => {
  const re = 6e6 - 600 * w * w;
  const im = w * (110000 - w * w);
  const d = re * re + im * im;
  return [(1e7 * re) / d, (-1e7 * im) / d];
};

export default {
  bode: {
    id: 'hb/ch102/bode',
    title: 'A quadratic against its straight lines',
    subtitle: '1/((jω/ωn)² + 2ζ(jω/ωn) + 1)',
    formula: '$H_{dB} = 20\\log_{10}|H(j\\omega)|$',
    params: [
      {key: 'z', label: 'damping ratio ζ', meaning: 'Small values give a tall peak.', min: 0.05, max: 1, step: 0.05, default: 0.35},
      {key: 'u', label: 'log₁₀(ω/ωn)', meaning: 'Frequency in decades from ωn.', min: -1, max: 1, step: 0.05, default: 0},
    ],
    compute: ({z, u}) => {
      const x = (v) => 60 + ((v + 1) / 2) * 560;
      const y = (v) => 70 - v * 3;
      const clip = (v) => Math.max(-42, Math.min(20, v));
      const value = db(10 ** u, z);
      return {
        chartType: 'line',
        yLabel: 'gain (dB) against log₁₀(ω/ωn)',
        series: series(-1, 1, 41, (v) => db(10 ** v, z), u),
        sketch: sketch([
          line(60, y(0), 620, y(0), GRAY, {w: 1.5}),
          line(60, y(-40), 620, y(-40), GRAY, {w: 1.5, d: 1}),
          t(30, y(0), '0', {z: 15}),
          t(30, y(-40), '−40', {z: 15}),
          poly([[x(-1), y(0)], [x(0), y(0)], [x(1), y(-40)]], AMBER, 3),
          poly(range(-1, 1, 0.025).map((v) => [x(v), y(clip(db(10 ** v, z)))]), BLUE, 4),
          circle(x(u), y(clip(value)), 7, RED),
          t(x(-1) + 30, 205, 'ωn/10', {z: 15}),
          t(x(0), 205, 'ωn', {z: 15}),
          t(x(1) - 30, 205, '10ωn', {z: 15}),
        ]),
        stats: [
          {label: 'exact', value: `${r(value, 2)} dB`},
          {label: 'straight line', value: `${r(u > 0 ? -40 * u : 0, 2)} dB`},
        ],
        note: 'At ωn the error is 20 log₁₀(1/2ζ): +3 dB at ζ = 0.35, +20 dB at ζ = 0.05.',
      };
    },
  },
  nyquist: {
    id: 'hb/ch102/nyquist',
    title: 'Walk along the Nyquist curve',
    subtitle: 'T(s) = 10⁷/((s+100)(s+200)(s+300))',
    formula: '$T(j\\omega)$',
    params: [{key: 'w', label: 'ω (rad/s)', meaning: 'Position along the curve.', min: 0, max: 600, step: 1, default: 100}],
    compute: ({w}) => {
      const x = (v) => 180 + v * 150;
      const y = (v) => 40 - v * 130;
      const pts = range(0, 1500, 3).map((v) => {
        const [a, b] = T(v);
        return [x(a), y(b)];
      });
      const [re, im] = T(w);
      const mag = Math.hypot(re, im);
      const phase = (Math.atan2(im, re) * 180) / Math.PI;
      const shown = phase > 1e-6 ? phase - 360 : phase;
      return {
        chartType: 'line',
        yLabel: '|T| against ω',
        series: series(0, 600, 31, (v) => Math.hypot(...T(v)), w),
        sketch: sketch([
          line(60, y(0), 470, y(0), GRAY, {w: 2}),
          line(x(0), 5, x(0), 205, GRAY, {w: 2}),
          poly(pts, BLUE, 4),
          line(x(0), y(0), x(re), y(im), AMBER, {w: 3}),
          circle(x(re), y(im), 7, RED),
          t(560, 70, `|T| = ${r(mag, 3)}`, {b: 1, z: 20}),
          t(560, 110, `∠ = ${r(shown, 0)}°`, {b: 1, z: 20}),
        ]),
        stats: [
          {label: 'real part', value: r(re, 3)},
          {label: 'imaginary part', value: r(im, 3)},
        ],
        note: 'ω = 100 gives −j. Near ω = 332 the curve crosses the negative real axis at −1/6.',
      };
    },
  },
};

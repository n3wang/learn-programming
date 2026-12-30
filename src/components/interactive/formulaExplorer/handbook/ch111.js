import {AMBER, BLUE, GRAY, GREEN, INK, RED, line, poly, r, range, series, sketch, t} from './lib';

const gain = (type, z, x) => {
  const d = Math.hypot(1 - x * x, 2 * z * x);
  return type === 0 ? 1 / d : type === 1 ? (2 * z * x) / d : (x * x) / d;
};
const db = (v) => 20 * Math.log10(Math.max(v, 1e-6));

// Stopband attenuation of one low-pass full section, in dB; x = ω/ωc.
const atten = (m, x) => {
  const q = (m * m * x * x) / (1 - (1 - m * m) * x * x);
  if (x <= 1) return 0;
  if (!Number.isFinite(q)) return 100;
  const np = q >= 0 ? 2 * Math.acosh(Math.max(1, Math.sqrt(q))) : 2 * Math.asinh(Math.sqrt(-q));
  return Math.min(100, 8.686 * np);
};

export default {
  second: {
    id: 'hb/ch111/second',
    title: 'Damping a second order filter',
    subtitle: 'Gain in dB against ω/ω₀ on a log scale',
    formula: '$D = -\\omega^2 + j2\\zeta\\omega_0\\omega + \\omega_0^2$',
    params: [
      {key: 'k', label: 'type: 0 LP, 1 BP, 2 HP', meaning: 'Which output is taken.', min: 0, max: 2, step: 1, default: 0},
      {key: 'z', label: 'damping ζ', meaning: 'R/2 √(C/L).', min: 0.05, max: 5, step: 0.05, default: 0.5},
    ],
    compute: ({k, z}) => {
      const x = (e) => 70 + ((e + 2) / 4) * 540;
      const y = (v) => 70 - (Math.max(-60, Math.min(24, v)) / 60) * 120;
      const at = (e) => db(gain(k, z, 10 ** e));
      return {
        chartType: 'line',
        yLabel: 'gain (dB) against log₁₀(ω/ω₀)',
        series: series(-2, 2, 81, at, 0),
        sketch: sketch([
          line(70, y(0), 610, y(0), GRAY, {w: 1.5, d: 1}),
          line(70, 15, 70, 190, INK, {w: 2}),
          line(70, 190, 610, 190, INK, {w: 2}),
          t(45, y(0), '0 dB', {z: 14}),
          t(45, y(-40), '−40', {z: 14}),
          line(x(0), 15, x(0), 190, GRAY, {w: 1, d: 1}),
          poly(range(-2, 2, 0.02).map((e) => [x(e), y(at(e))]), BLUE, 4),
          t(x(0), 208, 'ω₀', {z: 17}),
          t(560, 30, ['low pass', 'band pass', 'high pass'][k], {b: 1, z: 22}),
        ]),
        stats: [
          {label: 'gain at ω₀', value: `${r(at(0), 1)} dB`},
          {label: 'bandwidth 2ζω₀', value: `${r(2 * z, 2)} ω₀`},
        ],
        note: 'Below ζ ≈ 0.7 the low-pass and high-pass responses start to peak.',
      };
    },
  },
  mderived: {
    id: 'hb/ch111/mderived',
    title: 'Where the pole goes',
    subtitle: 'One low-pass full section; m = 1 is constant-k',
    formula: '$\\omega_\\infty = \\omega_C / \\sqrt{1 - m^2}$',
    params: [{key: 'm', label: 'm', meaning: 'Smaller is steeper near cutoff.', min: 0.3, max: 1, step: 0.05, default: 0.6}],
    compute: ({m}) => {
      const x = (v) => 70 + (v / 4) * 540;
      const y = (v) => 190 - (v / 60) * 170;
      const draw = (mm, c, w) => poly(range(0, 4, 0.01).map((v) => [x(v), y(Math.min(60, atten(mm, v)))]), c, w);
      const inf = m < 1 ? 1 / Math.sqrt(1 - m * m) : Infinity;
      return {
        chartType: 'line',
        yLabel: 'attenuation (dB) against ω/ωc',
        series: series(0, 4, 81, (v) => atten(m, v), 0),
        sketch: sketch([
          line(70, 190, 610, 190, INK, {w: 2}),
          line(70, 15, 70, 190, INK, {w: 2}),
          t(45, y(40), '40 dB', {z: 14}),
          draw(1, GRAY, 2),
          draw(m, BLUE, 4),
          inf <= 4 ? line(x(inf), 15, x(inf), 190, AMBER, {w: 2, d: 1}) : '',
          t(x(1), 208, 'ωc', {z: 17}),
          t(500, 25, 'grey: constant-k', {c: GRAY, z: 16}),
        ]),
        stats: [
          {label: 'infinite at ω/ωc', value: m < 1 ? `${r(inf, 2)}` : 'never'},
          {label: 'far-out floor', value: m < 1 ? `${r(20 * Math.log10((1 + m) / (1 - m)), 1)} dB` : 'keeps rising'},
        ],
        note: 'Combining an m-derived with a constant-k section gets both a sharp edge and strong far rejection.',
      };
    },
  },
};

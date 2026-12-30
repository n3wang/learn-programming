import {BLUE, GRAY, GREEN, INK, RED, box, line, path, poly, r, series, sketch, t} from './lib';

export default {
  damped: {
    id: 'hb/ch014/damped',
    title: 'Damped free vibration',
    subtitle: 'Released from x = 1 at rest; natural frequency 1 Hz',
    formula: '$x = e^{-\\zeta\\omega t}\\left(\\cos\\omega_d t + \\dfrac{\\zeta}{\\sqrt{1-\\zeta^2}}\\sin\\omega_d t\\right)$',
    params: [
      {key: 'z', label: 'ζ', meaning: 'Damping ratio; 1 is critical.', min: 0, max: 2, step: 0.05, default: 0.1},
    ],
    compute: ({z}) => {
      const w = 2 * Math.PI;
      const x = (s) => {
        if (Math.abs(z - 1) < 1e-9) return (1 + w * s) * Math.exp(-w * s);
        if (z < 1) {
          const q = Math.sqrt(1 - z * z);
          return Math.exp(-z * w * s) * (Math.cos(w * q * s) + (z / q) * Math.sin(w * q * s));
        }
        const q = Math.sqrt(z * z - 1);
        const [a, b] = [w * (-z + q), w * (-z - q)];
        return (b * Math.exp(a * s) - a * Math.exp(b * s)) / (b - a);
      };
      const pts = Array.from({length: 121}, (_, i) => [60 + i * 4.5, 125 - 85 * x(i / 30)]);
      return {
        chartType: 'line',
        yLabel: 'time, s; height is the displacement',
        series: series(0, 4, 40, x, 0),
        sketch: sketch([
          line(60, 125, 600, 125, GRAY, {w: 2, dash: 1}),
          poly(pts, BLUE, 4),
          z < 1 ? [poly(pts.map(([px], i) => [px, 125 - 85 * Math.exp(-z * w * (i / 30))]), RED, 2), poly(pts.map(([px], i) => [px, 125 + 85 * Math.exp(-z * w * (i / 30))]), RED, 2)] : '',
          t(590, 30, z === 0 ? 'undamped' : z < 1 ? 'under-damped' : z === 1 ? 'critical' : 'over-damped', {a: 'end', b: 1, z: 24}),
          t(590, 232, `fd = ${r(z < 1 ? Math.sqrt(1 - z * z) : 0, 3)} Hz`, {a: 'end', z: 18}),
        ]),
        stats: [
          {label: 'ωd / ω', value: `${r(z < 1 ? Math.sqrt(1 - z * z) : 0, 3)}`},
          {label: 'peak ratio per cycle', value: z < 1 ? `${r(Math.exp((-2 * Math.PI * z) / Math.sqrt(1 - z * z)), 3)}` : 'no cycles'},
        ],
        note: 'Light damping barely changes the frequency but quickly changes the amplitude.',
      };
    },
  },
};

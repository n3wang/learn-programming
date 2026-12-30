import {AMBER, BLUE, GRAY, INK, box, force, line, path, r, series, sketch, t} from './lib';

export default {
  response: {
    id: 'hb/ch015/response',
    title: 'Frequency response',
    subtitle: 'One degree of freedom under F₀ sin Ωt',
    formula: '$\\dfrac{C}{\\delta_{st}} = \\dfrac{1}{\\sqrt{(1-r^2)^2+(2\\zeta r)^2}}$',
    params: [
      {key: 'x', label: 'r = Ω/ω', meaning: 'Forcing frequency over natural frequency.', min: 0, max: 3, step: 0.1, default: 0.8},
      {key: 'z', label: 'ζ', meaning: 'Damping ratio.', min: 0.05, max: 1, step: 0.05, default: 0.1},
    ],
    compute: ({x, z}) => {
      const mag = (q) => 1 / Math.hypot(1 - q * q, 2 * z * q);
      const phi = (Math.atan2(2 * z * x, 1 - x * x) * 180) / Math.PI;
      const C = mag(x);
      const amp = Math.min(95, C * 14);
      return {
        chartType: 'line',
        yLabel: 'frequency ratio r; height is the amplitude over the static deflection',
        series: series(0, 3, 60, mag, x),
        sketch: sketch([
          line(60, 40, 60, 210, INK, {w: 5}),
          path('M60 125h30' + Array.from({length: 10}, (_, i) => `L${100 + i * 16} ${i % 2 ? 139 : 111}`).join('') + 'L260 125h40', 'none', INK, 3),
          box(300, 90, 90, 70, 'm', 'info', {z: 22}),
          line(345 - amp, 185, 345 + amp, 185, BLUE, {w: 6}),
          t(345, 210, `amplitude ${r(C, 2)} × static`, {c: BLUE, b: 1, z: 19}),
          force(400, 125, 400 + 90 * Math.cos((phi * Math.PI) / 180), 125, AMBER, 5),
          t(500, 60, `lag φ = ${r(phi, 0)}°`, {b: 1, z: 22}),
          t(345, 50, x === 1 ? 'resonance' : x < 1 ? 'below resonance' : 'above resonance', {c: GRAY, z: 18}),
        ]),
        stats: [
          {label: 'C / δst', value: `${r(C, 3)}`},
          {label: 'phase lag', value: `${r(phi, 1)}°`},
        ],
        note: 'Damping matters near resonance and hardly anywhere else.',
      };
    },
  },
};

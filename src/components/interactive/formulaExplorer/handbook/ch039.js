import {AMBER, BLUE, GRAY, GREEN, INK, RED, arrow, line, path, poly, r, series, sketch, t} from './lib';

export default {
  plate: {
    id: 'hb/ch039/plate',
    title: 'Growth of the boundary layer',
    subtitle: 'Smooth plate, 2 m long; flat-plate thickness formulas from standard theory',
    formula: '$\\delta = \\dfrac{5x}{\\sqrt{Re_x}}$ (laminar), $\\dfrac{0.37x}{Re_x^{1/5}}$ (turbulent)',
    params: [
      {key: 'U', label: 'U (m/s)', meaning: 'Free-stream speed.', min: 1, max: 30, step: 1, default: 6},
      {key: 'nu', label: 'ν (10⁻⁶ m²/s)', meaning: 'Kinematic viscosity: water 1, air 15.', min: 1, max: 20, step: 1, default: 15},
    ],
    compute: ({U, nu}) => {
      const n = nu * 1e-6;
      const xt = (5e5 * n) / U;
      const delta = (x) => {
        const Re = (U * x) / n;
        return 1000 * (x < xt ? (5 * x) / Math.sqrt(Math.max(Re, 1)) : (0.37 * x) / Re ** 0.2);
      };
      const d = delta(2);
      const xs = Array.from({length: 81}, (_, i) => i / 40);
      const scale = 130 / Math.max(d, 1);
      const pts = xs.map((x) => [50 + x * 270, 180 - delta(x) * scale]);
      const turb = xt < 2;
      return {
        chartType: 'line',
        yLabel: 'distance along plate, m; height is thickness, mm',
        series: series(0, 2, 40, delta, 2),
        sketch: sketch([
          line(50, 184, 590, 184, INK, {w: 7}),
          [60, 100, 140].map((y) => arrow(8, y, 46, y, BLUE, {w: 3})).join(''),
          poly(pts, turb ? RED : BLUE, 4),
          turb ? line(50 + xt * 270, 30, 50 + xt * 270, 184, AMBER, {w: 2, dash: 1}) : '',
          turb ? t(Math.min(50 + xt * 270 + 8, 470), 40, `turbulent after ${r(xt, 2)} m`, {a: 'start', z: 18, c: AMBER, b: 1}) : t(320, 40, 'laminar all the way', {z: 20, c: BLUE, b: 1}),
          t(590, 220, `δ at 2 m = ${r(d, 1)} mm`, {a: 'end', z: 20, b: 1}),
        ]),
        stats: [
          {label: 'thickness at 2 m', value: `${r(d, 1)} mm`},
          {label: 'transition at', value: turb ? `${r(xt, 2)} m` : 'beyond 2 m'},
        ],
        note: 'The step at transition is artificial: the turbulent formula assumes turbulence from the leading edge.',
      };
    },
  },
};

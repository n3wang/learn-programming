import {AMBER, BLUE, GRAY, GREEN, INK, RED, circle, dot, line, poly, r, series, sketch, t} from './lib';

const solve = (a, b, g, h, th) => {
  const A = 2 * g * b - 2 * a * b * Math.cos(th);
  const B = -2 * a * b * Math.sin(th);
  const C = h * h - g * g - b * b - a * a + 2 * g * a * Math.cos(th);
  const R = Math.hypot(A, B);
  if (Math.abs(C) > R + 1e-9) return null;
  const base = Math.atan2(B, A);
  const d = Math.acos(Math.max(-1, Math.min(1, C / R)));
  return [base + d, base - d];
};
const deg = (x) => ((((x * 180) / Math.PI + 180) % 360) + 360) % 360 - 180;

const laws = [
  null,
  ['parabolic', (u) => (u < 0.5 ? [2 * u * u, 4 * u, 4] : [1 - 2 * (1 - u) ** 2, 4 * (1 - u), -4])],
  ['simple harmonic', (u) => [(1 - Math.cos(Math.PI * u)) / 2, (Math.PI / 2) * Math.sin(Math.PI * u), ((Math.PI ** 2) / 2) * Math.cos(Math.PI * u)]],
  ['cycloidal', (u) => [u - Math.sin(2 * Math.PI * u) / (2 * Math.PI), 1 - Math.cos(2 * Math.PI * u), 2 * Math.PI * Math.sin(2 * Math.PI * u)]],
];

export default {
  fourbar: {
    id: 'hb/ch020/fourbar',
    title: 'Four-bar position analysis',
    subtitle: 'Ground g = 4; turn the input and watch both assemblies',
    formula: '$\\psi = \\tan^{-1}\\frac{B}{A} \\pm \\cos^{-1}\\frac{C}{\\sqrt{A^2+B^2}}$',
    params: [
      {key: 'th', label: 'θ (°)', meaning: 'Input crank angle.', min: 0, max: 360, step: 5, default: 60},
      {key: 'a', label: 'a', meaning: 'Input crank.', min: 1, max: 4, step: 0.5, default: 1.5},
      {key: 'b', label: 'b', meaning: 'Output crank.', min: 1, max: 5, step: 0.5, default: 3},
      {key: 'h', label: 'h', meaning: 'Coupler.', min: 1, max: 6, step: 0.5, default: 3.5},
    ],
    compute: ({th, a, b, h}) => {
      const g = 4;
      const T = (th * Math.PI) / 180;
      const s = solve(a, b, g, h, T);
      const X = (x) => 190 + x * 42;
      const Y = (y) => 125 - y * 34;
      const A = [a * Math.cos(T), a * Math.sin(T)];
      const link = (psi, color, dash) => {
        const B = [g + b * Math.cos(psi), b * Math.sin(psi)];
        return [
          line(X(A[0]), Y(A[1]), X(B[0]), Y(B[1]), color, {w: dash ? 2 : 6, dash}),
          line(X(g), Y(0), X(B[0]), Y(B[1]), color, {w: dash ? 2 : 6, dash}),
          circle(X(B[0]), Y(B[1]), 5, '#fff', INK, 2),
        ];
      };
      return {
        chartType: 'line',
        yLabel: 'input angle, degrees; height is the first output angle',
        series: series(0, 360, 72, (x) => {
          const q = solve(a, b, g, h, (x * Math.PI) / 180);
          return q ? deg(q[0]) : 0;
        }, th),
        sketch: sketch([
          line(X(0), Y(0), X(g), Y(0), GRAY, {w: 3, dash: 1}),
          line(X(0), Y(0), X(A[0]), Y(A[1]), BLUE, {w: 7}),
          s ? [link(s[1], GRAY, 1), link(s[0], GREEN)] : t(520, 60, 'cannot close', {c: RED, b: 1, z: 24}),
          dot(X(0), Y(0), INK, 7),
          dot(X(g), Y(0), INK, 7),
          circle(X(A[0]), Y(A[1]), 5, '#fff', INK, 2),
          s ? [t(520, 50, `ψ = ${r(deg(s[0]), 1)}°`, {c: GREEN, b: 1, z: 22}), t(520, 84, `or ${r(deg(s[1]), 1)}°`, {c: GRAY, z: 19})] : null,
        ]),
        stats: [
          {label: 'ψ (solid)', value: s ? `${r(deg(s[0]), 1)}°` : 'none'},
          {label: 'ψ (dashed)', value: s ? `${r(deg(s[1]), 1)}°` : 'none'},
        ],
        note: 'Gaps in the chart (drawn as zero) are input angles the linkage cannot reach.',
      };
    },
  },
  cam: {
    id: 'hb/ch020/cam',
    title: 'Follower motion laws',
    subtitle: 'Rise of 1 unit; standard textbook laws, shown from start to end of the rise',
    formula: '$y = f(\\theta)$: parabolic, harmonic, cycloidal',
    params: [
      {key: 'law', label: 'Law', meaning: '1 parabolic, 2 harmonic, 3 cycloidal.', min: 1, max: 3, step: 1, default: 2},
      {key: 'u', label: 'θ / rise angle', meaning: 'Position within the rise.', min: 0, max: 1, step: 0.05, default: 0.25},
    ],
    compute: ({law, u}) => {
      const [name, f] = laws[law];
      const rows = [['y', 0, 1, BLUE], ['velocity', 1, 2.1, GREEN], ['accel.', 2, 6.5, RED]];
      return {
        chartType: 'line',
        yLabel: 'position in the rise; height is follower displacement',
        series: series(0, 1, 40, (x) => f(x)[0], u),
        sketch: sketch([
          t(330, 16, name, {b: 1, z: 20}),
          rows.map(([lab, k, max, color], i) => {
            const y0 = i === 0 ? 92 : i === 1 ? 148 : 204;
            const h = i === 2 ? 26 : i === 1 ? 34 : 52;
            const Y = (v) => y0 - (v / max) * h;
            const X = (x) => 130 + x * 470;
            return [
              line(130, y0, 600, y0, GRAY, {w: 1}),
              poly(Array.from({length: 101}, (_, j) => [X(j / 100), Y(f(j / 100)[k])]), color, 3),
              dot(X(u), Y(f(u)[k]), color, 6),
              t(118, y0 - 8, lab, {a: 'end', c: color, b: 1, z: 17}),
            ];
          }),
          line(130 + u * 470, 34, 130 + u * 470, 230, GRAY, {w: 1, dash: 1}),
        ]),
        stats: [
          {label: 'peak velocity', value: ['', '2', '1.57', '2'][law]},
          {label: 'peak acceleration', value: ['', '4', '4.93', '6.28'][law]},
        ],
        note: ['', 'Smallest peak acceleration, but it jumps instantly (infinite jerk).', 'Lower velocity; acceleration still jumps at the ends of a dwell.', 'Acceleration starts and ends at zero: smooth into dwells, at the cost of a higher peak.'][law],
      };
    },
  },
};

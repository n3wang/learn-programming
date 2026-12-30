import {AMBER, BLUE, GRAY, GREEN, INK, RED, arrow, dot, line, poly, r, series, sketch, t} from './lib';

export default {
  pier: {
    id: 'hb/ch034/pier',
    title: 'Local scour at a pier',
    subtitle: 'Depth 3 m, L/a = 8, K1 = 1 (aligned or skewed), K3 = 1.1',
    formula: '$y_s = 2.0\\,y_1K_2K_3(a/y_1)^{0.65}Fr^{0.43}$',
    params: [
      {key: 'a', label: 'a (m)', meaning: 'Pier width.', min: 0.5, max: 3, step: 0.1, default: 1},
      {key: 'V', label: 'V (m/s)', meaning: 'Approach velocity.', min: 0.5, max: 4, step: 0.1, default: 2},
      {key: 'th', label: 'θ (°)', meaning: 'Angle of attack.', min: 0, max: 45, step: 1, default: 0},
    ],
    compute: ({a, V, th}) => {
      const y1 = 3;
      const rad = (th * Math.PI) / 180;
      const K2 = (Math.cos(rad) + 8 * Math.sin(rad)) ** 0.65;
      const Fr = V / Math.sqrt(9.81 * y1);
      const depth = (w) => y1 * 2.0 * 1.1 * K2 * (w / y1) ** 0.65 * Fr ** 0.43;
      const ys = depth(a);
      const k = 11;
      const bed = 70;
      const hole = Math.min(ys * k, 165);
      const half = a * 14;
      return {
        chartType: 'line',
        yLabel: 'pier width, m; height is scour depth, m',
        series: series(0.5, 3, 25, depth, a),
        sketch: sketch([
          `<rect x="40" y="30" width="420" height="40" fill="${BLUE}" opacity="0.15"/>`,
          arrow(60, 50, 60 + V * 30, 50, BLUE, {w: 5}),
          `<path d="M40 ${bed} H${250 - half - hole} L${250 - half} ${bed + hole} H${250 + half} L${250 + half + hole} ${bed} H460" fill="none" stroke="${AMBER}" stroke-width="5"/>`,
          `<rect x="${250 - half}" y="12" width="${2 * half}" height="${bed + hole - 12}" fill="#e5e7eb" stroke="${INK}" stroke-width="2"/>`,
          line(40, bed, 460, bed, GRAY, {w: 1, dash: 1}),
          t(610, 100, `ys = ${r(ys, 1)} m`, {a: 'end', b: 1, z: 26, c: RED}),
          t(610, 134, `Fr = ${r(Fr, 2)}`, {a: 'end', z: 18}),
          t(610, 162, `K2 = ${r(K2, 2)}`, {a: 'end', z: 18, c: th > 5 ? RED : INK}),
        ]),
        stats: [
          {label: 'scour depth', value: `${r(ys, 2)} m`},
          {label: 'K2', value: `${r(K2, 2)}`},
          {label: 'Froude', value: `${r(Fr, 2)}`},
        ],
        note: 'Width and skew dominate; doubling the velocity adds far less.',
      };
    },
  },
};

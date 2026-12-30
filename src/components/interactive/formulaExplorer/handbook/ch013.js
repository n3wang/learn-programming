import {BLUE, GRAY, GREEN, INK, RED, circle, dot, force, line, r, series, sketch, t} from './lib';

export default {
  wheel: {
    id: 'hb/ch013/wheel',
    title: 'Velocity round a rolling wheel',
    subtitle: 'Radius 0.3 m, rolling without slipping to the right',
    formula: '$v_P = \\omega\\,d_{IC} = 2v\\sin(\\beta/2)$',
    params: [
      {key: 'v', label: 'Hub speed (m/s)', meaning: 'Speed of the wheel centre.', min: 0, max: 20, step: 1, default: 10},
      {key: 'b', label: 'β (deg)', meaning: 'Position of the point P, measured round from the contact point.', min: 0, max: 360, step: 15, default: 90},
    ],
    compute: ({v, b}) => {
      const rad = (b * Math.PI) / 180;
      const [cx, cy, R] = [320, 130, 90];
      const [px, py] = [cx - R * Math.sin(rad), cy + R * Math.cos(rad)];
      const speed = 2 * v * Math.abs(Math.sin(rad / 2));
      // velocity is perpendicular to the line from the contact point
      const k = 5.5;
      const vx = v * (1 - Math.cos(rad));
      const vy = -v * Math.sin(rad);
      return {
        chartType: 'line',
        yLabel: 'angle β from the contact point, deg; height is the speed of P in m/s',
        series: series(0, 360, 24, (a) => 2 * v * Math.abs(Math.sin((a * Math.PI) / 360)), b),
        sketch: sketch([
          line(80, cy + R, 560, cy + R, INK, {w: 4}),
          circle(cx, cy, R, '#eff6ff', INK, 4),
          line(cx, cy + R, px, py, GRAY, {w: 2, dash: 1}),
          dot(cx, cy, INK, 6),
          dot(cx, cy + R, RED, 9),
          force(cx, cy, cx + v * k, cy, GREEN, 4),
          force(px, py, px + vx * k, py + vy * k, BLUE, 6),
          dot(px, py, BLUE, 11),
          t(90, 40, `P: ${r(speed)} m/s`, {a: 'start', c: BLUE, b: 1, z: 22}),
          t(90, 68, `ω = ${r(v / 0.3)} rad/s`, {a: 'start', z: 17}),
          t(470, cy + R - 14, 'IC', {c: RED, b: 1, z: 17}),
        ]),
        stats: [
          {label: 'speed of P', value: `${r(speed, 2)} m/s`},
          {label: 'ω = v/r', value: `${r(v / 0.3, 1)} rad/s`},
        ],
        note: 'P is momentarily at rest at the contact (β = 0) and moves at twice the hub speed at the top.',
      };
    },
  },
};

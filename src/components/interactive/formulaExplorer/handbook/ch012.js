import {BLUE, GRAY, INK, RED, curve, dot, force, line, r, series, sketch, t} from './lib';

export default {
  curve: {
    id: 'hb/ch012/curve',
    title: 'Acceleration in path coordinates',
    subtitle: 'A car on a bend, speeding up or braking',
    formula: '$\\mathbf a = \\ddot s\\,\\mathbf e_t + \\dfrac{\\dot s^2}{R}\\,\\mathbf e_n$',
    params: [
      {key: 'v', label: 'Speed (m/s)', meaning: 'Speed along the path.', min: 0, max: 40, step: 2, default: 20},
      {key: 'R', label: 'R (m)', meaning: 'Radius of curvature of the bend.', min: 30, max: 300, step: 10, default: 100},
      {key: 'at', label: 'Along path (m/s²)', meaning: 'Rate of change of speed; negative is braking.', min: -8, max: 4, step: 1, default: 2},
    ],
    compute: ({v, R, at}) => {
      const an = (v * v) / R;
      const a = Math.hypot(an, at);
      const k = 14;
      const [px, py] = [200, 125];
      return {
        chartType: 'line',
        yLabel: 'speed, m/s; height is the total acceleration in m/s²',
        series: series(0, 40, 20, (s) => Math.hypot((s * s) / R, at), v),
        sketch: sketch([
          curve(`M200 245Q200 125 ${200 + Math.min(260, R)} ${125 - Math.min(110, 9000 / R)}`, '#d1d5db', {w: 26, plain: 1}),
          dot(px, py, BLUE, 14),
          force(px, py, px, py - at * k, INK, 5),
          force(px, py, px + Math.min(230, an * k), py, RED, 5),
          force(px, py, px + Math.min(230, an * k), py - at * k, BLUE, 5),
          line(px, py - at * k, px + Math.min(230, an * k), py - at * k, GRAY, {w: 2, dash: 1}),
          t(460, 210, `normal ${r(an)} m/s²`, {c: RED, b: 1, z: 18}),
          t(460, 234, `total ${r(a)} m/s²  (${r(a / 9.81, 2)} g)`, {c: BLUE, b: 1, z: 18}),
          t(90, py - at * k, `along ${at}`, {b: 1, z: 17}),
        ]),
        stats: [
          {label: 'v²/R', value: `${r(an, 2)} m/s²`},
          {label: 'total', value: `${r(a, 2)} m/s²`},
        ],
        note: 'Doubling the speed quadruples the normal acceleration. Tyres supply the vector sum of both.',
      };
    },
  },
};

import {AMBER, BLUE, GRAY, GREEN, INK, RED, dot, line, poly, r, series, sketch, t} from './lib';

const run = (P, spring) => {
  const dt = 0.02;
  const out = [];
  let u = 0;
  let v = 0;
  for (let i = 0; i <= 1000; i += 1) {
    out.push(u);
    v += (P - spring(u)) * dt;
    u += v * dt;
  }
  return out;
};

export default {
  sudden: {
    id: 'hb/ch033/sudden',
    title: 'Suddenly applied load',
    subtitle: 'Unit mass; spring force u (linear) or tanh u (softening)',
    formula: '$\\ddot u + \\tanh u = P$',
    params: [
      {key: 'P', label: 'P / capacity', meaning: 'Load as a fraction of the softening spring’s limit.', min: 0.1, max: 1.2, step: 0.01, default: 0.6},
    ],
    compute: ({P}) => {
      const lin = run(P, (u) => u);
      const non = run(P, Math.tanh);
      const top = 6;
      const X = (i) => 60 + (i / 1000) * 540;
      const Y = (u) => 195 - (Math.min(u, top) / top) * 175;
      const pts = (a) => a.filter((_, i) => i % 5 === 0).map((u, i) => [X(i * 5), Y(u)]);
      const peak = Math.max(...non);
      const unstable = P >= 1;
      return {
        chartType: 'line',
        yLabel: 'time; height is displacement',
        series: series(0, 20, 50, (s) => non[Math.round(s * 50)], 10),
        sketch: sketch([
          line(60, 195, 600, 195, GRAY, {w: 2}),
          line(60, 20, 60, 195, GRAY, {w: 2}),
          poly(pts(lin), GRAY, 2),
          poly(pts(non), unstable ? RED : BLUE, 4),
          t(72, 34, 'softening', {a: 'start', c: unstable ? RED : BLUE, b: 1, z: 18}),
          t(72, 58, 'linear', {a: 'start', c: GRAY, b: 1, z: 18}),
          t(330, 224, unstable ? 'load exceeds capacity: runaway' : `peak ${r(peak, 2)} against ${r(2 * P, 2)} if linear`, {b: 1, z: 20, c: unstable ? RED : INK}),
        ]),
        stats: [
          {label: 'linear peak', value: `${r(2 * P, 2)}`},
          {label: 'softening peak', value: unstable ? 'none' : `${r(peak, 2)}`},
        ],
        note: 'As the load nears capacity the softening curve swings higher and more slowly; past it, it never returns.',
      };
    },
  },
};

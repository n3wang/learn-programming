import {AMBER, BLUE, GRAY, GREEN, INK, RED, box, line, path, poly, r, range, series, sketch, t} from './lib';

const yOf = (a, b, s) => {
  if (s < 0) return 0;
  return Math.abs(a - b) < 1e-9 ? s * Math.exp(-a * s) : (Math.exp(-b * s) - Math.exp(-a * s)) / (a - b);
};

export default {
  slide: {
    id: 'hb/ch103/slide',
    title: 'Slide the folded signal',
    subtitle: 'x = e^(−ατ), h = e^(−βτ)',
    formula: '$y(t) = \\int_0^t x(\\tau)\\,h(t-\\tau)\\,d\\tau$',
    params: [
      {key: 't', label: 'time t (s)', meaning: 'Where h has slid to.', min: -0.5, max: 5, step: 0.1, default: 1},
      {key: 'a', label: 'α', meaning: 'Decay rate of the input.', min: 0.5, max: 5, step: 0.5, default: 2},
      {key: 'b', label: 'β', meaning: 'Decay rate of the system.', min: 0.5, max: 5, step: 0.5, default: 1},
    ],
    compute: ({t: now, a, b}) => {
      const x = (v) => 60 + ((v + 1) / 6) * 540;
      const y = (v) => 175 - v * 145;
      const curve = (from, to, f) => range(0, 80, 1).map((i) => from + ((to - from) * i) / 80).map((v) => [x(v), y(f(v))]);
      const product = (v) => Math.exp(-a * v) * Math.exp(-b * (now - v));
      const area =
        now > 0 ? path(`M${x(0)} ${y(0)}L` + curve(0, now, product).map(([p, q]) => `${p.toFixed(1)} ${q.toFixed(1)}`).join('L') + `L${x(now)} ${y(0)}Z`, '#bbf7d0', GREEN, 2) : '';
      return {
        chartType: 'line',
        yLabel: 'output y(t)',
        series: series(0, 5, 51, (s) => yOf(a, b, s), now),
        sketch: sketch([
          area,
          line(60, y(0), 610, y(0), INK, {w: 2}),
          poly(curve(0, 5, (v) => Math.exp(-a * v)), BLUE, 4),
          poly(curve(-1, now, (v) => Math.exp(-b * (now - v))), AMBER, 4),
          line(x(now), y(0), x(now), y(1), AMBER, {w: 2, d: 1}),
          t(450, 50, 'x(τ)', {c: BLUE, b: 1, z: 20}),
          t(450, 80, 'h(t − τ)', {c: AMBER, b: 1, z: 20}),
          t(450, 110, `area = ${r(yOf(a, b, now), 3)}`, {c: GREEN, b: 1, z: 20}),
          t(x(0), 195, '0', {z: 15}),
          t(x(now), 195, 't', {z: 15, c: AMBER, b: 1}),
        ]),
        stats: [{label: 'y(t)', value: r(yOf(a, b, now), 4)}],
        note: 'The output at t is the shaded area. Before t = 0 the two signals do not overlap.',
      };
    },
  },
  discrete: {
    id: 'hb/ch103/discrete',
    title: 'One output sample at a time',
    subtitle: 'x = 1, 1, 1 from n = 0; h from n = 1',
    formula: '$y(n) = \\sum_k x(k)\\,h(n-k)$',
    params: [
      {key: 'n', label: 'output index n', meaning: 'Which sample to build.', min: 0, max: 6, step: 1, default: 3},
      {key: 'h1', label: 'h(1)', meaning: 'First tap.', min: -3, max: 3, step: 1, default: 1},
      {key: 'h2', label: 'h(2)', meaning: 'Second tap.', min: -3, max: 3, step: 1, default: 2},
      {key: 'h3', label: 'h(3)', meaning: 'Third tap.', min: -3, max: 3, step: 1, default: 3},
    ],
    compute: ({n, h1, h2, h3}) => {
      const h = (j) => (j === 1 ? h1 : j === 2 ? h2 : j === 3 ? h3 : 0);
      const xv = (k) => (k >= 0 && k <= 2 ? 1 : 0);
      const out = (m) => [0, 1, 2].reduce((s, k) => s + h(m - k), 0);
      const terms = [0, 1, 2].map((k) => h(n - k));
      return {
        chartType: 'line',
        yLabel: 'y(n) against n',
        series: series(0, 6, 7, out, n),
        sketch: sketch([
          t(60, 40, 'k', {b: 1, z: 18}),
          t(60, 85, 'x(k)', {b: 1, z: 18, c: BLUE}),
          t(60, 135, 'h(n−k)', {b: 1, z: 18, c: AMBER}),
          ...[-3, -2, -1, 0, 1, 2, 3, 4, 5].map((k, i) => {
            const px = 120 + i * 55;
            return [
              t(px + 22, 40, `${k}`, {z: 15}),
              box(px, 62, 44, 44, `${xv(k)}`, xv(k) ? 'info' : 'plain'),
              box(px, 112, 44, 44, `${h(n - k)}`, h(n - k) ? 'warn' : 'plain'),
            ].join('');
          }),
          t(350, 195, `y(${n}) = ${terms.join(' + ')} = ${out(n)}`, {b: 1, z: 20}),
        ]),
        stats: [{label: `y(${n})`, value: out(n)}],
        note: 'Multiply the two rows column by column and add.',
      };
    },
  },
};

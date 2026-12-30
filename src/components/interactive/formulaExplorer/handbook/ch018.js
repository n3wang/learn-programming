import {AMBER, BLUE, GRAY, GREEN, INK, RED, circle, dot, line, path, poly, r, series, sketch, t} from './lib';

const run = (method, dt, T = 4 * Math.PI) => {
  const f = (x, v) => [v, -x];
  let [x, v, s] = [1, 0, 0];
  const out = [[0, 1, 0]];
  while (s < T - 1e-9) {
    const h = Math.min(dt, T - s);
    if (method === 'euler') {
      [x, v] = [x + h * v, v - h * x];
    } else {
      const a = f(x, v);
      const b = f(x + (h / 2) * a[0], v + (h / 2) * a[1]);
      const c = f(x + (h / 2) * b[0], v + (h / 2) * b[1]);
      const d = f(x + h * c[0], v + h * c[1]);
      x += (h / 6) * (a[0] + 2 * b[0] + 2 * c[0] + d[0]);
      v += (h / 6) * (a[1] + 2 * b[1] + 2 * c[1] + d[1]);
    }
    s += h;
    out.push([s, x, v]);
  }
  return out;
};

export default {
  integrators: {
    id: 'hb/ch018/integrators',
    title: 'Euler against Runge–Kutta',
    subtitle: 'ẍ = −x from x = 1, over two periods (exact amplitude stays 1)',
    formula: '$x_{i+1} = x_i + \\Delta t\\, f_i$ vs four-stage RK',
    params: [{key: 'dt', label: 'Δt (s)', meaning: 'Time step; the period is 6.28 s.', min: 0.05, max: 1, step: 0.05, default: 0.2}],
    compute: ({dt}) => {
      const e = run('euler', dt);
      const k = run('rk4', dt);
      const amp = (p) => Math.hypot(p[p.length - 1][1], p[p.length - 1][2]);
      const scale = Math.min(1, 1.9 / Math.max(...e.map((p) => Math.abs(p[1]))));
      const map = (p) => [50 + (p[0] / (4 * Math.PI)) * 540, 125 - p[1] * 55 * scale];
      return {
        chartType: 'line',
        yLabel: 'time step Δt, s; height is Euler’s amplitude after two periods',
        series: series(0.05, 1, 19, (h) => amp(run('euler', h)), dt),
        sketch: sketch([
          line(50, 125, 600, 125, GRAY, {w: 1, dash: 1}),
          poly(Array.from({length: 121}, (_, i) => map([(i / 120) * 4 * Math.PI, Math.cos((i / 120) * 4 * Math.PI)])), GRAY, 6),
          poly(k.map(map), GREEN, 2),
          poly(e.map(map), RED, 3),
          t(60, 24, `Euler amplitude ${r(amp(e), 2)}`, {a: 'start', c: RED, b: 1, z: 19}),
          t(330, 24, `RK4 ${r(amp(k), 4)}`, {a: 'start', c: GREEN, b: 1, z: 19}),
          t(600, 236, 'grey: exact', {a: 'end', c: GRAY, z: 15}),
        ]),
        stats: [
          {label: 'Euler amplitude', value: `${r(amp(e), 3)}`},
          {label: 'RK4 amplitude', value: `${r(amp(k), 5)}`},
        ],
        note: 'The same step size: four slope samples buy far more than four times the accuracy.',
      };
    },
  },
  nomograph: {
    id: 'hb/ch018/nomograph',
    title: 'Reading a nomograph',
    subtitle: 'Harmonic motion checked against 30 mm, 400 mm/s and 10⁴ mm/s²',
    formula: '$v = 2\\pi f A, \\quad a = (2\\pi f)^2 A$',
    params: [
      {key: 'f', label: 'f (Hz)', meaning: 'Frequency.', min: 2, max: 8, step: 0.5, default: 4},
      {key: 'x', label: 'A (mm)', meaning: 'Displacement amplitude.', min: 1, max: 40, step: 1, default: 10},
    ],
    compute: ({f, x}) => {
      const w = 2 * Math.PI * f;
      const [v, a] = [w * x, w * w * x];
      const rows = [['displacement', x, 30, 'mm'], ['velocity', v, 400, 'mm/s'], ['acceleration', a, 10000, 'mm/s²']];
      const ok = rows.every(([, val, lim]) => val <= lim);
      return {
        chartType: 'line',
        yLabel: 'frequency, Hz; height is the allowed displacement amplitude in mm',
        series: series(2, 8, 24, (g) => Math.min(30, 400 / (2 * Math.PI * g), 10000 / (2 * Math.PI * g) ** 2), f),
        sketch: sketch([
          rows.map(([name, val, lim, u], i) => {
            const y = 40 + i * 58;
            const len = Math.min(1.4, val / lim) * 250;
            return [
              t(170, y + 14, name, {a: 'end', b: 1, z: 17}),
              `<rect x="180" y="${y}" width="${Math.max(2, len).toFixed(1)}" height="28" rx="4" fill="${val <= lim ? GREEN : RED}"/>`,
              t(188 + len, y + 14, `${r(val, 0)} ${u}`, {a: 'start', z: 16}),
            ];
          }),
          line(430, 24, 430, 204, INK, {w: 3, dash: 1}),
          t(430, 224, 'limit', {z: 16}),
          t(600, 224, ok ? 'acceptable' : 'too much', {a: 'end', c: ok ? GREEN : RED, b: 1, z: 22}),
        ]),
        stats: [
          {label: 'v', value: `${r(v, 0)} mm/s`},
          {label: 'a', value: `${r(a, 0)} mm/s²`},
        ],
        note: 'Which limit bites depends on frequency: displacement low down, acceleration high up.',
      };
    },
  },
};

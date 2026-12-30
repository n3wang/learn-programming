import {AMBER, BLUE, GRAY, GREEN, INK, RED, line, poly, r, range, series, sketch, t} from './lib';

// Impulse shaped response of 1/(s² + 2a s + w²).
const resp = (a, w, s) => {
  const d = a * a - w * w;
  if (Math.abs(d) < 1e-9) return s * Math.exp(-a * s);
  if (d > 0) {
    const q = Math.sqrt(d);
    return (Math.exp((-a + q) * s) - Math.exp((-a - q) * s)) / (2 * q);
  }
  const wd = Math.sqrt(-d);
  return (Math.exp(-a * s) * Math.sin(wd * s)) / wd;
};

const axes = (x0 = 60, y0 = 170) => [line(x0, y0, 620, y0, INK, {w: 2}), line(x0, 15, x0, 200, INK, {w: 2})];

export default {
  parallel: {
    id: 'hb/ch107/parallel',
    title: 'Damp a parallel RLC',
    subtitle: '1 A step, L = 1 H, C = 1 F',
    formula: '$\\alpha = \\dfrac{1}{2RC},\\ \\omega_0 = \\dfrac{1}{\\sqrt{LC}}$',
    params: [{key: 'R', label: 'R (Ω)', meaning: 'A small R damps more.', min: 0.1, max: 5, step: 0.1, default: 2}],
    compute: ({R}) => {
      const a = 1 / (2 * R);
      const f = (s) => resp(a, 1, s);
      const x = (s) => 60 + (s / 12) * 560;
      const y = (v) => 135 - v * 75;
      const kind = Math.abs(a - 1) < 1e-9 ? 'critically damped' : a > 1 ? 'overdamped' : 'underdamped';
      return {
        chartType: 'line',
        yLabel: 'v(t) in volts against time (s)',
        series: series(0, 12, 61, f, 0),
        sketch: sketch([
          line(60, 135, 620, 135, INK, {w: 2}),
          line(60, 55, 60, 210, INK, {w: 2}),
          poly(range(0, 12, 0.05).map((s) => [x(s), y(f(s))]), BLUE, 4),
          t(440, 20, kind, {b: 1, z: 22, c: kind === 'underdamped' ? AMBER : GREEN}),
          t(440, 46, `α = ${r(a, 2)},  ω₀ = 1`, {z: 18}),
        ]),
        stats: [
          {label: 'case', value: kind},
          {label: 'damped frequency', value: a < 1 ? `${r(Math.sqrt(1 - a * a), 3)} rad/s` : 'none'},
        ],
        note: 'In parallel, a smaller resistance means more damping: critical at R = 0.5 Ω.',
      };
    },
  },
  series: {
    id: 'hb/ch107/series',
    title: 'Three series circuits, one step',
    subtitle: '1 V step, L = 1 H',
    formula: '$s^2 + Rs + 1/C = 0$',
    params: [
      {key: 'R', label: 'R (Ω)', meaning: 'Series resistance.', min: 1, max: 8, step: 0.5, default: 4},
      {key: 'C', label: 'C (F)', meaning: 'Series capacitance.', min: 0.1, max: 2, step: 0.1, default: 0.5},
    ],
    compute: ({R, C}) => {
      const rl = (s) => (1 - Math.exp(-R * s)) / R;
      const rc = (s) => Math.exp(-s / (R * C)) / R;
      const rlc = (s) => resp(R / 2, 1 / Math.sqrt(C), s);
      const top = 1.05 / R;
      const x = (s) => 60 + (s / 4) * 540;
      const y = (v) => 170 - (v / top) * 150;
      const draw = (f, c) => poly(range(0, 4, 0.02).map((s) => [x(s), y(f(s))]), c, 3);
      return {
        chartType: 'line',
        yLabel: 'RLC current (A) against time (s)',
        series: series(0, 4, 41, rlc, 0),
        sketch: sketch([
          ...axes(),
          draw(rl, GRAY),
          draw(rc, AMBER),
          draw(rlc, BLUE),
          t(520, 92, 'RLC', {c: BLUE, b: 1, z: 18}),
          t(520, 115, 'RL', {c: GRAY, b: 1, z: 18}),
          t(520, 138, 'RC', {c: AMBER, b: 1, z: 18}),
          t(330, 200, `RL τ = ${r(1 / R, 3)} s,  RC τ = ${r(R * C, 2)} s`, {z: 17}),
        ]),
        stats: [
          {label: 'RL time constant', value: `${r(1 / R, 3)} s`},
          {label: 'RC time constant', value: `${r(R * C, 2)} s`},
        ],
        note: 'The series RLC current starts like RL and ends like RC.',
      };
    },
  },
};

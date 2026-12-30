import {AMBER, BLUE, GRAY, GREEN, INK, RED, dot, line, poly, r, series, sketch, t} from './lib';

const CC = 0.3;
const CS = 0.05;
const settle = (dp, pc, h) => {
  const po = 100;
  const end = po + dp;
  let s = CS * Math.log10(Math.min(end, pc) / po);
  if (end > pc) s += CC * Math.log10(end / pc);
  return (1000 * h * s) / 1.8;
};
const rect = (x, y, w, h, fill) => `<rect x="${x}" y="${y}" width="${w}" height="${h.toFixed(1)}" fill="${fill}"/>`;
const degree = (T) => {
  if (T <= 0) return 0;
  const small = Math.sqrt((4 * T) / Math.PI);
  return small <= 0.6 ? small : 1 - Math.pow(10, (1.781 - T) / 0.933) / 100;
};

export default {
  settlement: {
    id: 'hb/ch081/settlement',
    title: 'Settlement of a clay layer',
    subtitle: 'p_o = 100 kPa, C_c = 0.30, C_s = 0.05, e_o = 0.8',
    formula: '$S = \\tfrac{H}{1+e_o}\\left[C_s\\log\\tfrac{p_c}{p_o} + C_c\\log\\tfrac{p_o+\\Delta p}{p_c}\\right]$',
    params: [
      {key: 'dp', label: 'added stress Δp (kPa)', meaning: 'From the new load.', min: 10, max: 300, step: 10, default: 100},
      {key: 'pc', label: 'preconsolidation p_c (kPa)', meaning: '100 means normally consolidated.', min: 100, max: 300, step: 10, default: 160},
      {key: 'h', label: 'clay thickness (m)', meaning: 'H.', min: 1, max: 10, step: 0.5, default: 3},
    ],
    compute: ({dp, pc, h}) => {
      const s = settle(dp, pc, h);
      const max = settle(300, 100, h);
      const x = (v) => 60 + (v / 300) * 520;
      const y = (v) => 30 + (v / max) * 165;
      const pts = Array.from({length: 61}, (_, i) => [x(i * 5), y(settle(i * 5, pc, h))]);
      return {
        chartType: 'line',
        yLabel: 'settlement (mm) against added stress (kPa)',
        series: series(10, 300, 29, (v) => settle(v, pc, h), dp),
        sketch: sketch([
          line(60, 30, 590, 30, GRAY, {w: 2}),
          line(60, 30, 60, 200, GRAY, {w: 2}),
          t(325, 20, 'added stress', {c: GRAY}),
          t(72, 190, 'settlement', {c: GRAY, a: 'start'}),
          poly(pts, BLUE, 4),
          pc > 100 && pc - 100 <= 300 ? line(x(pc - 100), 30, x(pc - 100), 200, AMBER, {w: 3, d: 1}) : '',
          dot(x(dp), y(s), RED, 8),
          t(575, 55, `${r(s, 0)} mm`, {c: INK, a: 'end', b: true, z: 24}),
        ]),
        stats: [
          {label: 'settlement', value: `${r(s, 1)} mm`},
          {label: 'state', value: 100 + dp <= pc ? 'recompression only' : pc > 100 ? 'passes p_c' : 'virgin compression'},
        ],
        note: 'The amber line marks where the load reaches the past maximum; the curve steepens there.',
      };
    },
  },
  time: {
    id: 'hb/ch081/time',
    title: 'How long settlement takes',
    subtitle: 'Uniform initial pore pressure',
    formula: '$T_v = C_v t / H_{dr}^2$',
    params: [
      {key: 't', label: 'time (years)', meaning: 'Since loading.', min: 0.25, max: 20, step: 0.25, default: 2},
      {key: 'cv', label: 'C_v (m²/year)', meaning: 'Coefficient of consolidation.', min: 0.5, max: 10, step: 0.5, default: 2},
      {key: 'h', label: 'clay thickness (m)', meaning: 'Layer thickness.', min: 1, max: 12, step: 0.5, default: 6},
      {key: 'faces', label: 'drained faces', meaning: '1 or 2.', min: 1, max: 2, step: 1, default: 1},
    ],
    compute: ({t: time, cv, h, faces}) => {
      const hdr = h / faces;
      const T = (cv * time) / (hdr * hdr);
      const U = degree(T);
      const t90 = (0.848 * hdr * hdr) / cv;
      return {
        chartType: 'line',
        yLabel: 'degree of consolidation (%) against years',
        series: series(0.25, 20, 39, (v) => 100 * degree((cv * v) / (hdr * hdr)), time),
        sketch: sketch([
          rect(100, 25, 300, 22, '#fde68a'),
          t(250, 41, 'sand'),
          rect(100, 50, 300, 130, '#d6d3d1'),
          rect(100, 50 + 130 * (1 - U), 300, 130 * U, '#86efac'),
          rect(100, 183, 300, 22, faces === 2 ? '#fde68a' : '#9ca3af'),
          t(250, 199, faces === 2 ? 'sand' : 'sealed'),
          t(500, 110, `${r(100 * U, 0)} %`, {c: GREEN, b: true, z: 34}),
          t(500, 145, 'consolidated', {c: GRAY}),
        ]),
        stats: [
          {label: 'H_dr', value: `${r(hdr, 2)} m`},
          {label: 'T_v', value: r(T, 3)},
          {label: 'time to 90 %', value: `${r(t90, 1)} years`},
        ],
        note: 'Switch to two drained faces and the time to 90 % drops to a quarter.',
      };
    },
  },
};

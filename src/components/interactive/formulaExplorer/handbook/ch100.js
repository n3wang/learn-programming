import {AMBER, BLUE, GRAY, GREEN, INK, RED, arrow, circle, line, path, poly, r, series, sketch, t} from './lib';

const node = (x, y) => circle(x, y, 8, INK, INK, 2);

export default {
  mason: {
    id: 'hb/ch100/mason',
    title: 'Two loops, one answer',
    subtitle: 'Mason’s theorem on a two loop graph',
    formula: '$H_{eq} = \\dfrac{H_1 H_2}{1 - G_2 + G_1 H_1}$',
    params: [
      {key: 'H1', label: 'H₁', meaning: 'Forward gain, first branch.', min: 0.5, max: 10, step: 0.5, default: 4},
      {key: 'H2', label: 'H₂', meaning: 'Forward gain, second branch.', min: 0.5, max: 5, step: 0.5, default: 1},
      {key: 'G1', label: 'G₁', meaning: 'Feedback around H₁.', min: 0, max: 2, step: 0.1, default: 0.5},
      {key: 'G2', label: 'G₂', meaning: 'Self-loop gain.', min: -0.9, max: 0.9, step: 0.1, default: 0.3},
    ],
    compute: ({H1, H2, G1, G2}) => {
      const det = 1 - G2 + G1 * H1;
      const gain = (H1 * H2) / det;
      return {
        chartType: 'line',
        yLabel: 'equivalent gain against H₁',
        series: series(0.5, 10, 20, (h) => (h * H2) / (1 - G2 + G1 * h), H1),
        sketch: sketch([
          arrow(80, 110, 230, 110, INK, {w: 3}),
          arrow(230, 110, 400, 110, INK, {w: 3}),
          arrow(400, 110, 560, 110, INK, {w: 3}),
          path('M400 110 C360 210 270 210 230 110', 'none', BLUE, 4),
          path('M400 110 C340 0 460 0 400 110', 'none', AMBER, 4),
          node(80, 110),
          node(230, 110),
          node(400, 110),
          node(560, 110),
          t(315, 90, `H₁ = ${r(H1, 1)}`, {z: 17}),
          t(480, 90, `H₂ = ${r(H2, 1)}`, {z: 17}),
          t(315, 205, `−G₁ = ${r(-G1, 1)}`, {c: BLUE, b: 1, z: 17}),
          t(495, 35, `G₂ = ${r(G2, 1)}`, {c: AMBER, b: 1, z: 17}),
          t(80, 140, 'U', {b: 1, z: 18}),
          t(560, 140, 'Y', {b: 1, z: 18}),
        ]),
        stats: [
          {label: 'determinant Δ', value: r(det, 2)},
          {label: 'H eq', value: r(gain, 3)},
        ],
        note: 'With a large H₁ the answer tends to H₂/G₁: the loop, not the forward gain, decides.',
      };
    },
  },
  initial: {
    id: 'hb/ch100/initial',
    title: 'Released from rest, or kicked',
    subtitle: 'x″ + a₁x′ + a₂x = 0 with starting values',
    formula: '$x(0),\\ \\dot x(0)$',
    params: [
      {key: 'x0', label: 'x(0)', meaning: 'Starting displacement.', min: -1, max: 1, step: 0.1, default: 1},
      {key: 'v0', label: 'x′(0)', meaning: 'Starting velocity.', min: -4, max: 4, step: 0.5, default: 0},
      {key: 'a1', label: 'a₁', meaning: 'Damping.', min: 0, max: 6, step: 0.25, default: 1},
      {key: 'a2', label: 'a₂', meaning: 'Stiffness.', min: 1, max: 20, step: 1, default: 9},
    ],
    compute: ({x0, v0, a1, a2}) => {
      const n = 160;
      const dt = 8 / n / 8;
      let x = x0;
      let v = v0;
      const data = [[0, x0]];
      for (let i = 1; i <= n; i++) {
        for (let j = 0; j < 8; j++) {
          const f = (p, q) => [q, -a1 * q - a2 * p];
          const k1 = f(x, v);
          const k2 = f(x + (dt / 2) * k1[0], v + (dt / 2) * k1[1]);
          const k3 = f(x + (dt / 2) * k2[0], v + (dt / 2) * k2[1]);
          const k4 = f(x + dt * k3[0], v + dt * k3[1]);
          x += (dt / 6) * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]);
          v += (dt / 6) * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1]);
        }
        data.push([i * 0.05, x]);
      }
      const top = Math.max(0.2, ...data.map((d) => Math.abs(d[1])));
      const px = (tt) => 50 + (tt / 8) * 560;
      const py = (val) => 105 - (val / top) * 85;
      const at = (tt) => data[Math.min(n, Math.max(0, Math.round(tt * 20)))][1];
      return {
        chartType: 'line',
        yLabel: 'x against time (s)',
        series: series(0, 8, 81, at, 0),
        sketch: sketch([
          line(50, 105, 620, 105, GRAY, {w: 2}),
          line(50, 15, 50, 195, INK, {w: 3}),
          poly(data.map(([a, b]) => [px(a), py(b)]), BLUE, 4),
          circle(px(0), py(x0), 7, RED),
          t(400, 205, `ζ = ${r(a1 / (2 * Math.sqrt(a2)), 2)}`, {b: 1, z: 18}),
        ]),
        stats: [
          {label: 'natural frequency', value: `${r(Math.sqrt(a2), 2)} rad/s`},
          {label: 'x at 8 s', value: r(data[n][1], 3)},
        ],
        note: 'With no input, the starting values are the only sources.',
      };
    },
  },
};

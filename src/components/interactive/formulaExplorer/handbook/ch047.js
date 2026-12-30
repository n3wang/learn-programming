import {AMBER, BLUE, GRAY, GREEN, INK, RED, dot, line, poly, r, series, sketch, t} from './lib';

const vdw = (v, T) => (8 * T) / (3 * v - 1) - 3 / (v * v);

const bubble = (x, A, B, P1) => {
  const x2 = 1 - x;
  const g1 = Math.exp((A + 3 * B) * x2 ** 2 - 4 * B * x2 ** 3);
  const g2 = Math.exp((A - 3 * B) * x ** 2 + 4 * B * x ** 3);
  const p1 = x * g1 * P1;
  const P = p1 + x2 * g2;
  return {P, y: p1 / P};
};

export default {
  vdw: {
    id: 'hb/ch047/vdw',
    title: 'One equation, liquid and vapour',
    subtitle: 'van der Waals in reduced form (1 = critical value)',
    formula: '$P_r = \\dfrac{8T_r}{3v_r-1} - \\dfrac{3}{v_r^2}$',
    params: [{key: 'T', label: 'T / Tc', meaning: 'Reduced temperature.', min: 0.85, max: 1.2, step: 0.01, default: 0.9}],
    compute: ({T}) => {
      const px = (v) => 60 + (v - 0.45) * 150;
      const py = (p) => 190 - p * 100;
      const pts = Array.from({length: 251}, (_, i) => 0.45 + i * 0.01)
        .map((v) => [px(v), py(vdw(v, T))])
        .filter(([x, y]) => x <= 450 && y >= 6 && y <= 228);
      return {
        chartType: 'line',
        yLabel: 'reduced pressure against reduced volume',
        series: series(0.55, 3, 49, (v) => vdw(v, T), 1),
        sketch: sketch([
          line(60, 190, 450, 190, GRAY, {w: 2}),
          line(60, 228, 60, 8, GRAY, {w: 2}),
          line(60, py(1), 450, py(1), GRAY, {w: 1, dash: true}),
          poly(pts, T < 1 ? BLUE : T > 1 ? AMBER : RED, 5),
          dot(px(1), py(1), RED, 7),
          t(450, 210, 'volume', {a: 'end', z: 16, c: GRAY}),
          t(625, 80, `T/Tc = ${r(T, 2)}`, {a: 'end', b: 1, z: 24}),
          t(625, 118, T < 1 ? 'loop: 3 roots' : T > 1 ? 'one root' : 'critical', {a: 'end', z: 20, c: T < 1 ? BLUE : AMBER}),
          t(625, 148, 'dot = critical point', {a: 'end', z: 16, c: RED}),
        ]),
        stats: [{label: 'pressure at v = vc', value: r(vdw(1, T), 3)}],
        note: 'Below the critical temperature the curve has a loop, so one pressure can match three volumes.',
      };
    },
  },
  pxy: {
    id: 'hb/ch047/pxy',
    title: 'Away from Raoult',
    subtitle: 'Binary with Margules activity coefficients; vapour pressure of 2 is taken as 1',
    formula: '$P = x_1\\gamma_1P_1 + x_2\\gamma_2P_2$',
    params: [
      {key: 'A', label: 'A', meaning: 'Margules constant; 0 is ideal.', min: -1.5, max: 1.5, step: 0.1, default: 0},
      {key: 'B', label: 'B', meaning: 'Asymmetry.', min: -0.4, max: 0.4, step: 0.05, default: 0},
      {key: 'P1', label: 'P1 / P2', meaning: 'Ratio of pure vapour pressures.', min: 1, max: 3, step: 0.1, default: 1.5},
    ],
    compute: ({A, B, P1}) => {
      const xs = Array.from({length: 101}, (_, i) => i / 100);
      const pts = xs.map((x) => ({x, ...bubble(x, A, B, P1)}));
      const top = Math.max(...pts.map((p) => p.P), P1) * 1.05;
      const low = Math.min(...pts.map((p) => p.P), 1) * 0.9;
      const px = (x) => 60 + x * 390;
      const py = (p) => 195 - ((p - low) / (top - low)) * 180;
      const azeo = pts.some((p, i) => i > 0 && i < 100 && (p.y - p.x) * (pts[i - 1].y - pts[i - 1].x) < 0);
      return {
        chartType: 'line',
        yLabel: 'bubble pressure against x1',
        series: series(0, 1, 40, (x) => bubble(x, A, B, P1).P, 0.5),
        sketch: sketch([
          line(60, 195, 450, 195, GRAY, {w: 2}),
          line(60, 195, 60, 10, GRAY, {w: 2}),
          line(px(0), py(1), px(1), py(P1), GRAY, {w: 2, dash: true}),
          poly(pts.map((p) => [px(p.x), py(p.P)]), BLUE, 5),
          poly(pts.map((p) => [px(p.y), py(p.P)]), GREEN, 4),
          t(450, 218, 'x1 or y1', {a: 'end', z: 16, c: GRAY}),
          t(625, 60, 'liquid line', {a: 'end', b: 1, z: 20, c: BLUE}),
          t(625, 90, 'vapour line', {a: 'end', b: 1, z: 20, c: GREEN}),
          t(625, 120, 'dashed: Raoult', {a: 'end', z: 16, c: GRAY}),
          t(625, 165, azeo ? 'azeotrope' : '', {a: 'end', b: 1, z: 24, c: RED}),
        ]),
        stats: [
          {label: 'pressure at x1 = 0.5', value: r(bubble(0.5, A, B, P1).P, 3)},
          {label: 'vapour y1 there', value: r(bubble(0.5, A, B, P1).y, 3)},
          {label: 'azeotrope', value: azeo ? 'yes' : 'no'},
        ],
        note: 'Where the two lines touch, vapour and liquid have the same composition and simple distillation stops.',
      };
    },
  },
};

import {AMBER, BLUE, GRAY, GREEN, INK, RED, arrow, line, path, r, series, sketch, t} from './lib';

const G = 1.4;
const area = (M) => (1 / M) * ((2 / (G + 1)) * (1 + 0.2 * M * M)) ** ((G + 1) / (2 * (G - 1)));

export default {
  nozzle: {
    id: 'hb/ch036/nozzle',
    title: 'Where in the nozzle?',
    subtitle: 'Air, isentropic flow, γ = 1.4',
    formula: '$T_0/T = 1 + 0.2M^2, \\quad p_0/p = (T_0/T)^{3.5}$',
    params: [{key: 'M', label: 'M', meaning: 'Local Mach number.', min: 0.2, max: 3, step: 0.05, default: 0.5}],
    compute: ({M}) => {
      const k = 1 + 0.2 * M * M;
      const A = area(M);
      const h = (x) => Math.min(24 * area(x), 72);
      // the section at Mach x sits left of the throat below 1 and right of it above
      const X = (x) => (x <= 1 ? 80 + ((x - 0.2) / 0.8) * 180 : 260 + ((x - 1) / 2) * 300);
      const ms = Array.from({length: 57}, (_, i) => 0.2 + i * 0.05);
      const top = ms.map((x) => `${X(x).toFixed(1)} ${(110 - h(x)).toFixed(1)}`);
      const bot = [...ms].reverse().map((x) => `${X(x).toFixed(1)} ${(110 + h(x)).toFixed(1)}`);
      const colour = M < 0.98 ? BLUE : M > 1.02 ? RED : GREEN;
      return {
        chartType: 'line',
        yLabel: 'Mach number; height is area ratio A/A*',
        series: series(0.2, 3, 56, area, M),
        sketch: sketch([
          path(`M${top.join('L')}L${bot.join('L')}Z`, '#dbeafe', INK, 3),
          line(260, 110 - h(1) - 8, 260, 110 + h(1) + 8, GRAY, {w: 2, dash: 1}),
          line(X(M), 110 - h(M), X(M), 110 + h(M), colour, {w: 7}),
          arrow(14, 110, 70, 110, BLUE, {w: 4}),
          t(260, 224, 'throat', {z: 16, c: GRAY}),
          t(300, 18, M < 0.98 ? 'subsonic' : M > 1.02 ? 'supersonic' : 'sonic', {b: 1, z: 24, c: colour}),
          t(610, 222, `A/A* = ${r(A, 2)}`, {a: 'end', z: 18, b: 1}),
        ]),
        stats: [
          {label: 'A/A*', value: `${r(A, 3)}`},
          {label: 'T/T0', value: `${r(1 / k, 3)}`},
          {label: 'p/p0', value: `${r(k ** -3.5, 3)}`},
        ],
        note: 'The same area ratio appears once on each side of the throat.',
      };
    },
  },
  shock: {
    id: 'hb/ch036/shock',
    title: 'Across a normal shock',
    subtitle: 'Air, γ = 1.4',
    formula: '$p_2/p_1 = (2.8M_1^2 - 0.4)/2.4$',
    params: [{key: 'M', label: 'M1', meaning: 'Upstream Mach number.', min: 1, max: 4, step: 0.1, default: 2}],
    compute: ({M}) => {
      const at = (m) => {
        const q = 2 * G * m * m - (G - 1);
        const M2 = Math.sqrt(((G - 1) * m * m + 2) / q);
        const p = q / (G + 1);
        const rho = ((G + 1) * m * m) / (2 + (G - 1) * m * m);
        const p0 = (rho ** (G / (G - 1))) * ((G + 1) / q) ** (1 / (G - 1));
        return {M2, p, rho, p0};
      };
      const s = at(M);
      return {
        chartType: 'line',
        yLabel: 'upstream Mach; height is total-pressure ratio p02/p01',
        series: series(1, 4, 30, (m) => at(m).p0, M),
        sketch: sketch([
          line(40, 50, 600, 50, INK, {w: 4}),
          line(40, 170, 600, 170, INK, {w: 4}),
          `<rect x="40" y="52" width="270" height="116" fill="${BLUE}" opacity="0.1"/>`,
          `<rect x="330" y="52" width="270" height="116" fill="${RED}" opacity="${Math.min(0.08 + s.p * 0.02, 0.4).toFixed(2)}"/>`,
          line(320, 50, 320, 170, RED, {w: 8}),
          arrow(70, 110, 70 + M * 50, 110, BLUE, {w: 6}),
          arrow(350, 110, 350 + s.M2 * 50, 110, RED, {w: 6}),
          t(170, 76, `M1 = ${r(M, 1)}`, {b: 1, z: 22, c: BLUE}),
          t(465, 76, `M2 = ${r(s.M2, 2)}`, {b: 1, z: 22, c: RED}),
          t(170, 204, `${r(s.p0 * 100, 0)} % of p0 survives`, {z: 18}),
          t(465, 204, `p jumps ×${r(s.p, 1)}`, {z: 18}),
        ]),
        stats: [
          {label: 'M2', value: `${r(s.M2, 3)}`},
          {label: 'p2/p1', value: `${r(s.p, 2)}`},
          {label: 'ρ2/ρ1', value: `${r(s.rho, 2)}`},
          {label: 'p02/p01', value: `${r(s.p0, 3)}`},
        ],
        note: 'Weak shocks near Mach 1 lose almost nothing; strong ones lose most of the total pressure.',
      };
    },
  },
};

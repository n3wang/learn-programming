import {AMBER, BLUE, GRAY, GREEN, INK, RED, arrow, circle, line, path, poly, r, series, sketch, t} from './lib';

export default {
  venturi: {
    id: 'hb/ch035/venturi',
    title: 'Narrowing a pipe',
    subtitle: 'Water, frictionless, level: inlet 100 mm',
    formula: '$p_1 - p_2 = \\tfrac12\\rho V_1^2\\left[(D_1/D_2)^4 - 1\\right]$',
    params: [
      {key: 'V', label: 'V1 (m/s)', meaning: 'Inlet speed.', min: 0.5, max: 4, step: 0.1, default: 2},
      {key: 'd', label: 'D2 (mm)', meaning: 'Throat diameter.', min: 40, max: 100, step: 5, default: 60},
    ],
    compute: ({V, d}) => {
      const drop = (x) => (0.5 * 1000 * V ** 2 * ((100 / x) ** 4 - 1)) / 1000;
      const dp = drop(d);
      const V2 = V * (100 / d) ** 2;
      const h = d * 0.5;
      const top = 150 - h;
      const bot = 150 + h;
      const tube = (x, len, name) => [
        `<rect x="${x - 9}" y="${100 - len}" width="18" height="${len}" fill="${BLUE}" opacity="0.55"/>`,
        t(x, 88 - len, name, {z: 16, b: 1}),
      ];
      const bar = Math.max(6, 65 - Math.min(dp, 59));
      return {
        chartType: 'line',
        yLabel: 'throat diameter, mm; height is pressure drop, kPa',
        series: series(40, 100, 24, drop, d),
        sketch: sketch([
          path(`M30 100 H200 C240 100 250 ${top} 290 ${top} H350 C400 ${top} 420 100 470 100 H610 V200 H470 C420 200 400 ${bot} 350 ${bot} H290 C250 ${bot} 240 200 200 200 H30 Z`, '#dbeafe', INK, 3),
          tube(110, 65, 'p1'),
          `<rect x="311" y="${top - bar}" width="18" height="${bar}" fill="${dp > 59 ? RED : BLUE}" opacity="0.55"/>`,
          t(320, top - bar - 12, 'p2', {z: 16, b: 1}),
          arrow(60, 150, 60 + V * 16, 150, BLUE, {w: 5}),
          arrow(292, 150, 292 + Math.min(V2 * 9, 120), 150, RED, {w: 5}),
          t(140, 226, `V1 = ${r(V, 1)} m/s`, {z: 18}),
          t(340, 226, `V2 = ${r(V2, 1)} m/s`, {z: 18, c: RED}),
          t(610, 40, `Δp = ${r(dp, 1)} kPa`, {a: 'end', b: 1, z: 24, c: RED}),
        ]),
        stats: [
          {label: 'throat speed', value: `${r(V2, 2)} m/s`},
          {label: 'pressure drop', value: `${r(dp, 2)} kPa`},
        ],
        note: 'The drop grows with the fourth power of the diameter ratio.',
      };
    },
  },
  pipe: {
    id: 'hb/ch035/pipe',
    title: 'Friction factor and velocity profile',
    subtitle: 'Turbulent f from the Swamee–Jain fit to the Moody curves',
    formula: '$f = 64/Re$ (laminar)',
    params: [
      {key: 'lg', label: 'log₁₀ Re', meaning: 'Reynolds number as a power of ten.', min: 2.6, max: 7, step: 0.1, default: 3},
      {key: 'eD', label: 'e/D', meaning: 'Relative roughness.', min: 0, max: 0.05, step: 0.001, default: 0.002},
    ],
    compute: ({lg, eD}) => {
      const fric = (x) => {
        const Re = 10 ** x;
        return Re < 2000 ? 64 / Re : 0.25 / Math.log10(eD / 3.7 + 5.74 / Re ** 0.9) ** 2;
      };
      const Re = 10 ** lg;
      const lam = Re < 2000;
      const f = fric(lg);
      const shape = (s) => (lam ? 1 - s * s : (1 - Math.abs(s)) ** (1 / 7));
      const peak = lam ? 2 : 1.22;
      const pts = Array.from({length: 61}, (_, i) => {
        const s = -1 + i / 30;
        return [150 + 130 * peak * shape(s), 120 - 80 * s];
      });
      const arrows = [-0.9, -0.6, -0.3, 0, 0.3, 0.6, 0.9].map((s) =>
        arrow(150, 120 - 80 * s, 150 + 130 * peak * shape(s), 120 - 80 * s, lam ? BLUE : RED, {w: 3}));
      return {
        chartType: 'line',
        yLabel: 'log₁₀ Re; height is friction factor f',
        series: series(2.6, 7, 44, fric, lg),
        sketch: sketch([
          line(60, 40, 580, 40, INK, {w: 5}),
          line(60, 200, 580, 200, INK, {w: 5}),
          line(150, 40, 150, 200, GRAY, {w: 1, dash: 1}),
          arrows.join(''),
          poly(pts, lam ? BLUE : RED, 4),
          t(580, 70, lam ? 'laminar' : 'turbulent', {a: 'end', b: 1, z: 26, c: lam ? BLUE : RED}),
          t(580, 106, `Re = ${Math.round(Re).toLocaleString('en-US')}`, {a: 'end', z: 18}),
          t(580, 134, `f = ${r(f, 4)}`, {a: 'end', z: 20, b: 1}),
          t(320, 226, 'same mean speed: parabola against blunt profile', {z: 16, c: GRAY}),
        ]),
        stats: [
          {label: 'friction factor', value: `${r(f, 4)}`},
          {label: 'regime', value: lam ? 'laminar' : 'turbulent'},
        ],
        note: 'Roughness only matters once the flow is turbulent.',
      };
    },
  },
};

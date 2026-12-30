import {AMBER, BLUE, GRAY, GREEN, INK, RED, bars, line, path, r, range, series, sketch, t} from './lib';

const lineChart = (fn, max, mark, labels) => {
  const px = (x) => 70 + (x / max) * 500;
  const py = (v) => 195 - v * 175;
  const d = range(0, max, max / 100).map((x, i) => `${i ? 'L' : 'M'}${px(x)} ${py(fn(x))}`).join(' ');
  return sketch([
    line(70, 15, 70, 195, GRAY, {w: 2}),
    line(70, 195, 570, 195, GRAY, {w: 2}),
    path(d, 'none', BLUE, 4),
    line(px(mark), 195, px(mark), py(fn(mark)), RED, {w: 2, dash: true}),
    `<circle cx="${px(mark)}" cy="${py(fn(mark))}" r="7" fill="${RED}"/>`,
    ...labels,
  ]);
};

const permeate = (alpha, x, ratio) => {
  let lo = 0;
  let hi = 1;
  for (let i = 0; i < 60; i++) {
    const y = (lo + hi) / 2;
    const a = x - ratio * y;
    const b = 1 - x - ratio * (1 - y);
    if (a < 0 || y * b - alpha * a * (1 - y) > 0) hi = y;
    else lo = y;
  }
  return lo;
};

export default {
  resist: {
    id: 'hb/ch063/resist',
    title: 'Which resistance controls dialysis?',
    subtitle: 'Feed layer, membrane and dialysate layer in series',
    formula: '$\\dfrac{1}{k_T}=\\dfrac{1}{k_F}+\\dfrac{\\ell}{P_M}+\\dfrac{1}{k_D}$',
    params: [
      {key: 'k', label: 'boundary coefficients (10⁻³ cm/s)', meaning: 'Both sides; higher means better stirred.', min: 0.5, max: 10, step: 0.5, default: 2},
      {key: 'l', label: 'thickness (µm)', meaning: 'Membrane thickness.', min: 5, max: 60, step: 5, default: 20},
      {key: 'P', label: 'permeability (10⁻⁶ cm²/s)', meaning: 'Falls sharply with solute size.', min: 0.2, max: 6, step: 0.2, default: 2},
    ],
    compute: ({k, l, P}) => {
      const boundary = 1000 / k;
      const membrane = (l * 1e-4) / (P * 1e-6);
      const total = 2 * boundary + membrane;
      return {
        chartType: 'line',
        yLabel: 'overall coefficient, 1e-4 cm/s, against thickness in µm',
        series: series(5, 60, 22, (x) => 1e4 / (2 * boundary + (x * 1e-4) / (P * 1e-6)), l),
        sketch: sketch([
          bars(
            [
              {label: 'feed layer', value: boundary, color: BLUE, text: `${r(boundary, 0)} s/cm`},
              {label: 'membrane', value: membrane, color: AMBER, text: `${r(membrane, 0)} s/cm`},
              {label: 'dialysate layer', value: boundary, color: GREEN, text: `${r(boundary, 0)} s/cm`},
            ],
            {max: Math.max(2000, membrane, boundary), x: 150, w: 360, y: 30, gap: 58},
          ),
        ]),
        stats: [
          {label: 'kT', value: `${r(1e4 / total, 2)} × 10⁻⁴ cm/s`},
          {label: 'membrane share', value: `${r((membrane / total) * 100, 0)} %`},
        ],
        note: membrane / total > 0.5 ? 'Membrane limited: a thinner or more permeable membrane helps.' : 'Boundary limited: stir better; a thinner membrane helps little.',
      };
    },
  },
  ro: {
    id: 'hb/ch063/ro',
    title: 'Pressure, flux and salt rejection',
    subtitle: 'A simple solution–diffusion model with NaCl',
    formula: '$J_w = A(\\Delta p - \\Delta\\pi),\\; R = \\dfrac{J_w}{J_w+B}$',
    params: [
      {key: 'c', label: 'feed salt (g/L)', meaning: 'Brackish about 5, seawater about 35.', min: 1, max: 45, step: 1, default: 35},
      {key: 'p', label: 'applied pressure (bar)', meaning: 'Across the membrane.', min: 5, max: 80, step: 1, default: 55},
    ],
    compute: ({c, p}) => {
      const pi = ((2 * c) / 58.44) * 0.08314 * 298;
      const flux = (x) => Math.max(0, 1.5 * (x - pi));
      const rej = (x) => flux(x) / (flux(x) + 0.3);
      return {
        chartType: 'line',
        yLabel: 'water flux, L/(m² h), against pressure in bar',
        series: series(5, 80, 26, flux, p),
        sketch: lineChart(rej, 80, p, [
          line(70 + (pi / 80) * 500, 20, 70 + (pi / 80) * 500, 195, AMBER, {w: 3, dash: true}),
          t(70 + (pi / 80) * 500 + 8, 100, 'osmotic pressure', {c: AMBER, a: 'start'}),
          t(75, 14, 'salt rejection', {c: GRAY, a: 'start'}),
          t(320, 218, 'applied pressure, 0 to 80 bar', {c: GRAY}),
        ]),
        stats: [
          {label: 'osmotic pressure', value: `${r(pi, 1)} bar`},
          {label: 'water flux', value: `${r(flux(p), 1)} L/(m² h)`},
          {label: 'rejection', value: `${r(rej(p) * 100, 1)} %`},
        ],
        note: flux(p) === 0 ? 'Below the osmotic pressure no product water flows.' : 'More pressure: more water, same salt leak.',
      };
    },
  },
  gas: {
    id: 'hb/ch063/gas',
    title: 'How pure can the permeate be?',
    subtitle: 'Well-mixed binary gas membrane',
    formula: '$\\dfrac{y}{1-y}=\\alpha\\,\\dfrac{x-ry}{(1-x)-r(1-y)},\\; r=p_{perm}/p_{feed}$',
    params: [
      {key: 'alpha', label: 'selectivity α', meaning: 'Ratio of permeabilities.', min: 2, max: 60, step: 1, default: 6},
      {key: 'x', label: 'feed fraction of fast gas', meaning: 'At the membrane.', min: 0.05, max: 0.6, step: 0.01, default: 0.21},
      {key: 'ratio', label: 'pressure ratio r', meaning: 'Permeate over feed; 0 is perfect vacuum.', min: 0, max: 0.6, step: 0.02, default: 0.2},
    ],
    compute: ({alpha, x, ratio}) => {
      const y = permeate(alpha, x, ratio);
      const ideal = permeate(alpha, x, 0);
      return {
        chartType: 'line',
        yLabel: 'permeate fraction, against pressure ratio',
        series: series(0, 0.6, 30, (q) => permeate(alpha, x, q), ratio),
        sketch: lineChart((q) => permeate(alpha, x, q), 0.6, ratio, [
          t(575, 12, `y = ${r(y, 3)}`, {c: INK, b: true, a: 'end'}),
          t(320, 218, 'pressure ratio, 0 to 0.6', {c: GRAY}),
        ]),
        stats: [
          {label: 'permeate fraction', value: r(y, 3)},
          {label: 'with perfect vacuum', value: r(ideal, 3)},
          {label: 'separation factor', value: r(y / (1 - y) / (x / (1 - x)), 2)},
        ],
        note: 'Back pressure eats into the selectivity the polymer offers.',
      };
    },
  },
};

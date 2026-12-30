import {AMBER, BLUE, GRAY, GREEN, INK, RED, line, path, poly, r, series, sketch, t} from './lib';

const G = 9.81;
const wavelength = (T, h) => {
  const L0 = (G * T * T) / (2 * Math.PI);
  let L = L0;
  for (let i = 0; i < 80; i++) L = (L + L0 * Math.tanh((2 * Math.PI * h) / L)) / 2;
  return L;
};

const WATER = 10047;
const armor = (H, KD, cot, gr) => (gr * H ** 3) / (KD * (gr / WATER - 1) ** 3 * cot);

export default {
  wave: {
    id: 'hb/ch087/wave',
    title: 'A wave feeling the bottom',
    subtitle: 'Linear (Airy) theory',
    formula: '$L = \\frac{gT^2}{2\\pi}\\tanh\\frac{2\\pi h}{L}$',
    params: [
      {key: 'T', label: 'period (s)', meaning: 'Time between crests.', min: 4, max: 16, step: 1, default: 10},
      {key: 'h', label: 'water depth (m)', meaning: 'Still water depth.', min: 2, max: 100, step: 2, default: 10},
      {key: 'H', label: 'wave height (m)', meaning: 'Trough to crest.', min: 0.5, max: 10, step: 0.5, default: 2},
    ],
    compute: ({T, h, H}) => {
      const L = wavelength(T, h);
      const ratio = h / L;
      const regime = ratio < 0.05 ? 'shallow' : ratio > 0.5 ? 'deep' : 'transitional';
      const breaking = H / h > 0.78;
      const surface = 55;
      const amp = Math.min(30, 4 + H * 3);
      const bed = surface + 35 + Math.min(1, h / 100) * 90;
      const pts = Array.from({length: 81}, (_, i) => [40 + i * 7, surface - amp * Math.cos((i / 40) * 2 * Math.PI)]);
      // Orbits under the middle crest: circles in deep water, flat ellipses near the bed.
      const k = (2 * Math.PI) / L;
      const a = amp * 0.6;
      const orbit = (f) => {
        const z = -h * f;
        const rx = a * (Math.cosh(k * (h + z)) / Math.cosh(k * h));
        const rz = a * (Math.sinh(k * (h + z)) / Math.cosh(k * h));
        const cy = surface + (bed - surface) * f;
        const rxp = Math.min(70, rx / Math.max(Math.tanh(k * h), 0.25));
        return `<ellipse cx="320" cy="${cy.toFixed(1)}" rx="${rxp.toFixed(1)}" ry="${Math.max(0.5, rz / Math.max(Math.tanh(k * h), 0.25)).toFixed(1)}" fill="none" stroke="${AMBER}" stroke-width="2.5"/>`;
      };
      return {
        chartType: 'line',
        yLabel: 'wavelength (m) against depth (m)',
        series: series(2, 100, 49, (d) => wavelength(T, d), h),
        sketch: sketch([
          poly([...pts, [600, bed], [40, bed]], 'none', 0, '#dbeafe'),
          poly(pts, BLUE, 4),
          line(40, bed, 600, bed, INK, {w: 4}),
          line(40, surface, 600, surface, GRAY, {w: 2, d: 1}),
          ...[0.12, 0.5, 0.9].map(orbit),
          t(590, 205, `h/L = ${r(ratio, 3)}: ${regime}`, {c: INK, a: 'end', b: 1, z: 18}),
          breaking ? t(60, 205, 'too high for this depth: breaks', {c: RED, a: 'start', b: 1, z: 18}) : '',
        ]),
        stats: [
          {label: 'wavelength', value: `${r(L, 1)} m`},
          {label: 'celerity', value: `${r(L / T, 2)} m/s`},
          {label: 'H / h (breaks above 0.78)', value: `${r(H / h, 2)}`},
        ],
        note: 'In shallow water the speed depends only on depth, so crests slow and bunch as they come ashore.',
      };
    },
  },
  hudson: {
    id: 'hb/ch087/hudson',
    title: 'How heavy must the armor be?',
    subtitle: 'Rock or concrete units in seawater',
    formula: '$W = \\frac{\\gamma_r H^3}{K_D (S_r - 1)^3 \\cot\\theta}$',
    params: [
      {key: 'H', label: 'design wave height (m)', meaning: 'At the structure.', min: 1, max: 8, step: 0.5, default: 3},
      {key: 'KD', label: 'stability coefficient', meaning: 'Higher for better interlocking units.', min: 2, max: 16, step: 1, default: 4},
      {key: 'cot', label: 'slope, cot θ', meaning: '2 means 2 horizontal to 1 vertical.', min: 1.5, max: 5, step: 0.5, default: 2},
      {key: 'gr', label: 'armor unit weight (kN/m³)', meaning: 'Saturated surface dry.', min: 22, max: 30, step: 0.5, default: 26},
    ],
    compute: ({H, KD, cot, gr}) => {
      const W = armor(H, KD, cot, gr * 1000);
      const side = Math.cbrt(W / (gr * 1000));
      const px = Math.min(120, side * 45);
      const run = Math.min(520, 150 * cot);
      return {
        chartType: 'line',
        yLabel: 'unit weight (kN) against wave height (m)',
        series: series(1, 8, 28, (v) => armor(v, KD, cot, gr * 1000) / 1000, H),
        sketch: sketch([
          poly([[40, 180], [40 + run, 30], [40 + run + 40, 30], [40 + run + 40, 180], [40, 180]], GRAY, 2, '#e5e7eb'),
          `<rect x="${(560 - px).toFixed(1)}" y="${(180 - px).toFixed(1)}" width="${px.toFixed(1)}" height="${px.toFixed(1)}" rx="10" fill="#9ca3af" stroke="${INK}" stroke-width="3"/>`,
          line(30, 180, 610, 180, INK, {w: 3}),
          t(500, 205, `one unit ≈ ${r(side, 2)} m cube`, {c: GREEN, b: 1, z: 18}),
        ]),
        stats: [
          {label: 'weight', value: `${r(W / 1000, 1)} kN`},
          {label: 'mass', value: `${r(W / 9810, 2)} t`},
          {label: 'equivalent side', value: `${r(side, 2)} m`},
        ],
        note: 'Raise the wave from 3 to 6 m and watch the weight go up eight times. Flatter slopes and interlocking shapes help.',
      };
    },
  },
};

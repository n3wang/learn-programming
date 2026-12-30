import {AMBER, BLUE, GRAY, GREEN, INK, RED, line, poly, r, range, series, sketch, t} from './lib';

const MATERIALS = [
  {name: 'copper', mu: 1, s: 1},
  {name: 'aluminium', mu: 1, s: 0.61},
  {name: 'steel', mu: 1000, s: 0.1},
];
const absorb = (t_, f, m) => 131 * t_ * Math.sqrt((f / 1e6) * m.mu * m.s);
const reflect = (f, m) => Math.max(0, 168.2 - 10 * Math.log10((f * m.mu) / m.s));
const slot = (L, S, f) => Math.max(0, 100 - 20 * Math.log10(L * f) + 20 * Math.log10(1 + Math.log(L / S)));

export default {
  shield: {
    id: 'hb/ch113/shield',
    title: 'Reflection against absorption',
    subtitle: 'Plane wave on a metal sheet',
    formula: '$SE = R + A$',
    params: [
      {key: 'm', label: 'metal: 0 Cu, 1 Al, 2 steel', meaning: 'Steel taken as μr = 1000.', min: 0, max: 2, step: 1, default: 0},
      {key: 'd', label: 'thickness (mm)', meaning: 'Sheet thickness.', min: 0.01, max: 1, step: 0.01, default: 0.1},
      {key: 'e', label: 'log₁₀ f (Hz)', meaning: '3 is 1 kHz, 8 is 100 MHz.', min: 2, max: 8, step: 0.5, default: 5},
    ],
    compute: ({m, d, e}) => {
      const mat = MATERIALS[m];
      const x = (v) => 70 + ((v - 2) / 6) * 540;
      const y = (v) => 190 - (Math.min(300, v) / 300) * 150;
      const R = (v) => reflect(10 ** v, mat);
      const A = (v) => absorb(d, 10 ** v, mat);
      const draw = (f, c, w) => poly(range(2, 8, 0.05).map((v) => [x(v), y(f(v))]), c, w);
      return {
        chartType: 'line',
        yLabel: 'total SE (dB) against log₁₀ f (Hz)',
        series: series(2, 8, 61, (v) => Math.min(300, R(v) + A(v)), e),
        sketch: sketch([
          line(70, 190, 610, 190, INK, {w: 2}),
          line(70, 40, 70, 190, INK, {w: 2}),
          draw(R, BLUE, 3),
          draw(A, AMBER, 3),
          draw((v) => R(v) + A(v), RED, 4),
          line(x(e), 40, x(e), 190, GRAY, {w: 2, d: 1}),
          t(40, y(100), '100', {z: 14}),
          t(40, y(200), '200', {z: 14}),
          t(150, 22, 'total', {c: RED, b: 1, z: 18}),
          t(230, 22, 'reflect', {c: BLUE, b: 1, z: 18}),
          t(330, 22, 'absorb', {c: AMBER, b: 1, z: 18}),
          t(70, 208, '100 Hz', {z: 15}),
          t(600, 208, '100 MHz', {z: 15}),
        ]),
        stats: [
          {label: 'metal', value: mat.name},
          {label: 'reflection', value: `${r(R(e), 1)} dB`},
          {label: 'absorption', value: `${r(A(e), 1)} dB`},
        ],
        note: 'Reflection falls with frequency while absorption climbs.',
      };
    },
  },
  slot: {
    id: 'hb/ch113/slot',
    title: 'One big slot or a short one',
    subtitle: 'Shielding left at an aperture, width 2 mm',
    formula: '$SE \\approx 100 - 20\\log(L f) + 20\\log(1 + \\ln(L/S))$',
    params: [
      {key: 'L', label: 'slot length (mm)', meaning: 'Longest dimension.', min: 5, max: 300, step: 5, default: 100},
      {key: 'f', label: 'frequency (MHz)', meaning: 'Interfering signal.', min: 30, max: 1000, step: 10, default: 300},
    ],
    compute: ({L, f}) => {
      const se = slot(L, 2, f);
      const half = 150000 / f;
      const w = 1.6;
      return {
        chartType: 'line',
        yLabel: 'SE (dB) against slot length (mm)',
        series: series(5, 300, 60, (v) => slot(v, 2, f), L),
        sketch: sketch([
          `<rect x="60" y="20" width="540" height="110" fill="#cbd5e1" stroke="${INK}" stroke-width="3"/>`,
          `<rect x="${330 - (L * w) / 2}" y="68" width="${L * w}" height="14" fill="#ffffff" stroke="${INK}" stroke-width="2"/>`,
          t(330, 110, `${L} mm slot, half wave = ${r(half, 0)} mm`, {z: 18}),
          t(330, 175, `${r(se, 0)} dB`, {b: 1, z: 36, c: se > 40 ? GREEN : se > 20 ? AMBER : RED}),
        ]),
        stats: [
          {label: 'shielding', value: `${r(se, 1)} dB`},
          {label: 'half wavelength', value: `${r(half, 0)} mm`},
        ],
        note: 'Halving the slot length buys several decibels: split big openings into small ones.',
      };
    },
  },
};

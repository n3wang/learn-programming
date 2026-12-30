import {AMBER, BLUE, GRAY, GREEN, INK, RED, line, poly, r, range, series, sketch, t} from './lib';

const MEDIA = [
  {name: 'copper', s: 5.8e7, er: 1},
  {name: 'sea water', s: 4, er: 81},
  {name: 'dry soil', s: 1e-3, er: 4},
  {name: 'glass', s: 1e-12, er: 6},
];
const E0 = 8.854e-12;
const ratio = (m, lf) => m.s / (2 * Math.PI * 10 ** lf * E0 * m.er);

export default {
  current: {
    id: 'hb/ch114/current',
    title: 'Conduction or displacement current',
    subtitle: 'The two terms of Ampère’s law',
    formula: '$\\dfrac{|J|}{|\\partial D/\\partial t|} = \\dfrac{\\sigma}{\\omega\\varepsilon}$',
    params: [
      {key: 'm', label: 'medium 0 to 3', meaning: 'Copper, sea water, dry soil, glass.', min: 0, max: 3, step: 1, default: 1},
      {key: 'lf', label: 'log₁₀ f (Hz)', meaning: '3 is 1 kHz, 10 is 10 GHz.', min: 1, max: 11, step: 0.5, default: 6},
    ],
    compute: ({m, lf}) => {
      const mat = MEDIA[m];
      const k = ratio(mat, lf);
      const share = k / (1 + k);
      return {
        chartType: 'line',
        yLabel: 'log₁₀ of σ/ωε against log₁₀ f',
        series: series(1, 11, 41, (v) => Math.log10(ratio(mat, v)), lf),
        sketch: sketch([
          `<rect x="60" y="70" width="${540 * share}" height="60" fill="${AMBER}"/>`,
          `<rect x="${60 + 540 * share}" y="70" width="${540 * (1 - share)}" height="60" fill="${BLUE}"/>`,
          `<rect x="60" y="70" width="540" height="60" fill="none" stroke="${INK}" stroke-width="3"/>`,
          t(60, 40, `${mat.name}`, {a: 'start', b: 1, z: 24}),
          t(150, 165, 'conduction', {c: AMBER, b: 1, z: 20}),
          t(500, 165, 'displacement', {c: BLUE, b: 1, z: 20}),
          t(330, 200, k > 100 ? 'behaves as a conductor' : k < 0.01 ? 'behaves as a dielectric' : 'in between', {z: 18, c: GRAY}),
        ]),
        stats: [
          {label: 'σ/ωε', value: k.toExponential(2)},
          {label: 'σ (S/m)', value: mat.s.toExponential(1)},
        ],
        note: 'The same material can conduct at low frequency and act as a dielectric at high frequency.',
      };
    },
  },
  wave: {
    id: 'hb/ch114/wave',
    title: 'Plane wave in a material',
    subtitle: 'E and H along the direction of travel, over 3 m',
    formula: '$u = \\dfrac{1}{\\sqrt{\\mu\\varepsilon}},\\; \\eta = \\sqrt{\\mu/\\varepsilon}$',
    params: [
      {key: 'er', label: 'relative permittivity', meaning: 'Nonmagnetic dielectric.', min: 1, max: 16, step: 1, default: 1},
      {key: 'f', label: 'frequency (MHz)', meaning: 'Source frequency.', min: 100, max: 600, step: 50, default: 200},
    ],
    compute: ({er, f}) => {
      const u = 3e8 / Math.sqrt(er);
      const eta = 377 / Math.sqrt(er);
      const lam = u / (f * 1e6);
      const x = (z) => 60 + z * 180;
      const curve = (amp, c) => poly(range(0, 3, 0.006).map((z) => [x(z), 105 - amp * Math.cos((2 * Math.PI * z) / lam)]), c, 4);
      return {
        chartType: 'line',
        yLabel: 'wavelength (m) against relative permittivity',
        series: series(1, 16, 31, (v) => 3e8 / Math.sqrt(v) / (f * 1e6), er),
        sketch: sketch([
          line(60, 105, 600, 105, INK, {w: 2}),
          curve(65, BLUE),
          curve((65 * eta) / 377, RED),
          t(90, 30, 'E', {c: BLUE, b: 1, z: 22}),
          t(130, 30, 'H (as ηH)', {c: RED, b: 1, z: 18, a: 'start'}),
          t(330, 200, `λ = ${r(lam, 3)} m`, {z: 20, c: GREEN, b: 1}),
        ]),
        stats: [
          {label: 'speed', value: `${r(u / 1e8, 2)} × 10⁸ m/s`},
          {label: 'wavelength', value: `${r(lam, 3)} m`},
          {label: 'impedance', value: `${r(eta, 1)} Ω`},
        ],
        note: 'A denser dielectric slows the wave, shortens it and lowers the impedance. In free space the two traces coincide.',
      };
    },
  },
};

import {AMBER, BLUE, GRAY, GREEN, INK, RED, circle, line, r, series, sketch, t} from './lib';

const planck = (l, T) => 3.743e8 / (l ** 5 * (Math.exp(1.4387e4 / (l * T)) - 1));

export default {
  cooling: {
    id: 'hb/ch051/cooling',
    title: 'Cooling a ball: is one temperature enough?',
    subtitle: 'Sphere at 200 °C dropped into fluid at 20 °C (ρc = 3.4 MJ/m³K)',
    formula: '$\\dfrac{T-T_\\infty}{T_0-T_\\infty} = e^{-6ht/\\rho c D},\\quad Bi = \\dfrac{hD}{6k}$',
    params: [
      {key: 'h', label: 'h (W/m²K)', meaning: 'About 10 still air, 100 blown air, 1000+ water.', min: 5, max: 2000, step: 5, default: 100},
      {key: 'D', label: 'diameter (mm)', meaning: 'Bigger balls cool more slowly.', min: 2, max: 100, step: 1, default: 20},
      {key: 'k', label: 'k (W/mK)', meaning: 'Solid: 400 copper, 15 stainless, 1 glass.', min: 0.5, max: 400, step: 0.5, default: 400},
    ],
    compute: ({h, D, k}) => {
      const tau = (3.4e6 * (D / 1000)) / (6 * h);
      const Bi = (h * (D / 1000)) / (6 * k);
      const T = (s) => 20 + 180 * Math.exp(-s / tau);
      const ok = Bi < 0.1;
      return {
        chartType: 'line',
        yLabel: 'temperature, °C, against time, s',
        series: series(0, 3 * tau, 40, T, tau),
        sketch: sketch([
          circle(150, 110, 25 + D * 0.7, ok ? '#fdba74' : '#fee2e2', INK, 3),
          ok ? '' : circle(150, 110, (25 + D * 0.7) * 0.5, '#f87171', 'none', 0),
          t(625, 70, `Bi = ${r(Bi, 3)}`, {a: 'end', b: 1, z: 28, c: ok ? GREEN : RED}),
          t(625, 112, ok ? 'one temperature: fine' : 'hot centre: not valid', {a: 'end', z: 20, c: ok ? GREEN : RED}),
          t(625, 150, `τ = ${r(tau, 1)} s`, {a: 'end', z: 20}),
        ]),
        stats: [
          {label: 'time constant', value: `${r(tau, 1)} s`},
          {label: 'Biot number', value: r(Bi, 4)},
        ],
        note: 'The curve is the lumped solution; above Bi = 0.1 it is only a rough guide.',
      };
    },
  },
  planck: {
    id: 'hb/ch051/planck',
    title: 'The blackbody spectrum',
    subtitle: 'Planck’s law; the visible band is 0.4 to 0.7 µm',
    formula: '$E_{b\\lambda} = \\dfrac{c_1}{\\lambda^5 (e^{c_2/\\lambda T}-1)}$',
    params: [{key: 'T', label: 'T (K)', meaning: '300 room, 1000 red hot, 5800 the Sun.', min: 300, max: 6000, step: 100, default: 3000}],
    compute: ({T}) => {
      const lp = 2897.6 / T;
      const hi = lp * 5;
      const px = (l) => 40 + (Math.log10(l / 0.1) / 3) * 560;
      return {
        chartType: 'line',
        yLabel: 'spectral emissive power, W/m² per µm, against wavelength, µm',
        series: series(lp / 8, hi, 60, (l) => planck(l, T), lp),
        sketch: sketch([
          `<rect x="${px(0.4)}" y="70" width="${px(0.7) - px(0.4)}" height="60" fill="#bbf7d0"/>`,
          line(40, 130, 600, 130, INK, {w: 3}),
          ...[0.1, 1, 10, 100].map((l) => t(px(l), 155, `${l} µm`, {z: 17})),
          t(px(0.53), 185, 'green band: visible', {z: 16, c: GREEN}),
          line(px(lp), 45, px(lp), 135, RED, {w: 4}),
          t(px(lp), 30, 'peak', {z: 18, c: RED, b: 1}),
          t(625, 200, `peak at ${r(lp, 2)} µm`, {a: 'end', b: 1, z: 24, c: RED}),
        ]),
        stats: [
          {label: 'total emission', value: `${r((5.67e-8 * T ** 4) / 1000, 2)} kW/m²`},
          {label: 'peak wavelength', value: `${r(lp, 3)} µm`},
        ],
        note: 'Hotter: far more power, shifted to shorter wavelengths.',
      };
    },
  },
};

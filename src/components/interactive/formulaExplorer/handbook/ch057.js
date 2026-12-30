import {AMBER, BLUE, GRAY, GREEN, INK, RED, line, r, series, sketch, t} from './lib';

// Water near 100 °C; permeability assumed to scale as 0.06 r².
const limit = (um, psi) => {
  const rc = um * 1e-6;
  const head = 2 / rc - (958 / 0.0589) * 9.8 * 0.3 * Math.cos((psi * Math.PI) / 180);
  return Math.max(0, ((958 * 0.0589 * 2.257e6) / 2.79e-4) * ((3.46e-5 * 0.06 * rc * rc) / 0.2) * head);
};

export default {
  capillary: {
    id: 'hb/ch057/capillary',
    title: 'Pores against gravity',
    subtitle: 'Water heat pipe, 0.3 m long: the capillary limit',
    formula: '$Q_c \\propto K\\left(\\dfrac{2}{r_c} - \\dfrac{\\rho g L_t \\cos\\psi}{\\sigma}\\right)$',
    params: [
      {key: 'um', label: 'pore radius (µm)', meaning: 'Capillary radius of the wick.', min: 10, max: 100, step: 1, default: 50},
      {key: 'psi', label: 'ψ from upward vertical (°)', meaning: '0: hot end on top. 180: hot end at the bottom.', min: 0, max: 180, step: 5, default: 90},
    ],
    compute: ({um, psi}) => {
      const q = limit(um, psi);
      const a = (psi * Math.PI) / 180;
      const hx = 320 + 90 * Math.sin(a);
      const hy = 110 - 90 * Math.cos(a);
      const cx = 640 - hx;
      const cy = 220 - hy;
      return {
        chartType: 'line',
        yLabel: 'capillary limit, W, against pore radius, µm',
        series: series(10, 100, 45, (x) => limit(x, psi), um),
        sketch: sketch([
          line(cx, cy, 320, 110, BLUE, {w: 16}),
          line(320, 110, hx, hy, RED, {w: 16}),
          t(110, 60, 'red: hot end', {c: RED, a: 'middle'}),
          t(110, 90, 'blue: cold end', {c: BLUE, a: 'middle'}),
          t(520, 115, q > 0 ? `${r(q, 0)} W` : 'dries out', {c: q > 0 ? INK : RED, a: 'middle', b: true, z: 22}),
        ]),
        stats: [
          {label: 'capillary limit', value: `${r(q, 0)} W`},
          {label: 'tilt', value: psi < 90 ? 'adverse' : psi > 90 ? 'favourable' : 'level'},
        ],
        note: 'Assumes permeability K = 0.06 r². Other limits may bite first.',
      };
    },
  },
};

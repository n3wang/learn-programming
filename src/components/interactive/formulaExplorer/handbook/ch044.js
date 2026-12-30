import {AMBER, BLUE, GRAY, GREEN, INK, RED, circle, dot, line, path, poly, r, series, sketch, t} from './lib';

export default {
  fringes: {
    id: 'hb/ch044/fringes',
    title: 'Flicker in the fringes',
    subtitle: 'Two beams cross; a particle passes through',
    formula: '$f_D = \\dfrac{2\\sin\\theta}{\\lambda}V$',
    params: [
      {key: 'theta', label: 'half-angle (°)', meaning: 'Half the angle between the beams.', min: 2, max: 20, step: 0.5, default: 8},
      {key: 'V', label: 'velocity (m/s)', meaning: 'Particle speed across the fringes.', min: 0.5, max: 20, step: 0.5, default: 5},
      {key: 'lam', label: 'wavelength (nm)', meaning: 'Laser colour.', min: 450, max: 650, step: 5, default: 515},
    ],
    compute: ({theta, V, lam}) => {
      const th = (theta * Math.PI) / 180;
      const delta = lam / 1000 / (2 * Math.sin(th));
      const fd = V / delta;
      const gap = Math.max(8, Math.min(60, delta * 14));
      const cx = 240;
      const cy = 115;
      const rise = Math.tan(th) * 210 * 1.6;
      const stripes = [];
      for (let x = cx - 55; x <= cx + 55; x += gap) stripes.push(line(x, cy - 28, x, cy + 28, GREEN, {w: 4}));
      return {
        chartType: 'line',
        yLabel: 'Doppler frequency (MHz) against half-angle',
        series: series(2, 20, 30, (a) => (V * 2 * Math.sin((a * Math.PI) / 180)) / (lam / 1000), theta),
        sketch: sketch([
          line(30, cy - rise, 450, cy + rise, GREEN, {w: 3}),
          line(30, cy + rise, 450, cy - rise, GREEN, {w: 3}),
          ...stripes,
          dot(cx - 80, cy, RED, 8),
          line(cx - 70, cy, cx + 90, cy, RED, {w: 3, dash: true}),
          t(625, 70, `δ = ${r(delta, 2)} µm`, {a: 'end', b: 1, z: 24, c: GREEN}),
          t(625, 112, `f = ${r(fd, 2)} MHz`, {a: 'end', b: 1, z: 26, c: BLUE}),
          t(625, 146, `V = ${r(V, 1)} m/s`, {a: 'end', z: 18}),
        ]),
        stats: [
          {label: 'fringe spacing', value: `${r(delta, 2)} µm`},
          {label: 'Doppler frequency', value: `${r(fd, 3)} MHz`},
        ],
        note: 'A wider beam angle packs the fringes closer and raises the frequency.',
      };
    },
  },
  orifice: {
    id: 'hb/ch044/orifice',
    title: 'Flow from a pressure difference',
    subtitle: 'Water, 100 mm pipe; typical discharge coefficients 0.61 and 0.98',
    formula: '$Q = C_D A_2\\sqrt{2\\Delta p/\\rho(1-\\beta^4)}$',
    params: [
      {key: 'beta', label: 'β = d/D', meaning: 'Throat over pipe diameter.', min: 0.3, max: 0.75, step: 0.05, default: 0.5},
      {key: 'dp', label: 'Δp (kPa)', meaning: 'Measured difference.', min: 1, max: 100, step: 1, default: 25},
      {key: 'kind', label: 'meter', meaning: '0 = orifice, 1 = venturi.', min: 0, max: 1, step: 1, default: 0},
    ],
    compute: ({beta, dp, kind}) => {
      const cd = kind ? 0.98 : 0.61;
      const q = (p) => cd * ((Math.PI * (0.1 * beta) ** 2) / 4) * Math.sqrt((2 * p * 1000) / (1000 * (1 - beta ** 4))) * 1000;
      const Q = q(dp);
      const h = 55 * (1 - beta);
      const px = (p) => 40 + p * 4;
      const py = (v) => 215 - (v / q(100)) * 65;
      return {
        chartType: 'line',
        yLabel: 'flow, L/s, against Δp',
        series: series(1, 100, 30, q, dp),
        sketch: sketch([
          kind
            ? path(`M60 20 H140 L200 ${20 + h} H240 L380 20 H420 M60 130 H140 L200 ${130 - h} H240 L380 130 H420`, 'none', INK, 5)
            : path(`M60 20 H420 M60 130 H420 M220 20 V${20 + h} M220 130 V${130 - h}`, 'none', INK, 5),
          line(75, 75, 170, 75, BLUE, {w: 5}),
          dot(170, 75, BLUE, 9),
          line(40, 215, 440, 215, GRAY, {w: 2}),
          poly(Array.from({length: 51}, (_, i) => [px(i * 2), py(q(i * 2))]), AMBER, 4),
          dot(px(dp), py(Q), RED, 8),
          t(625, 60, kind ? 'venturi' : 'orifice', {a: 'end', b: 1, z: 22, c: BLUE}),
          t(625, 105, `Q = ${r(Q, 1)} L/s`, {a: 'end', b: 1, z: 28}),
          t(625, 140, `Δp = ${r(dp, 0)} kPa`, {a: 'end', z: 18}),
        ]),
        stats: [
          {label: 'flow', value: `${r(Q, 2)} L/s`},
          {label: 'throat velocity', value: `${r(Q / 1000 / ((Math.PI * (0.1 * beta) ** 2) / 4), 2)} m/s`},
        ],
        note: 'Flow goes with the square root of Δp: a tenth of the flow leaves only a hundredth of the signal.',
      };
    },
  },
};

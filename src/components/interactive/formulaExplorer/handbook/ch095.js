import {AMBER, BLUE, GRAY, GREEN, INK, RED, circle, line, poly, r, series, sketch, t} from './lib';

export default {
  hazen: {
    id: 'hb/ch095/hazen',
    title: 'Friction loss in a pipe',
    subtitle: 'Hazen–Williams, solved for the slope',
    formula: '$s = \\left(\\dfrac{Q}{0.435\\,C\\,d^{2.63}}\\right)^{1/0.54}$',
    params: [
      {key: 'Q', label: 'flow (cfs)', meaning: '1 cfs is about 450 gpm.', min: 0.5, max: 10, step: 0.5, default: 3},
      {key: 'D', label: 'diameter (in.)', meaning: 'Pipe size.', min: 6, max: 24, step: 2, default: 12},
      {key: 'C', label: 'roughness C', meaning: 'Higher is smoother.', min: 90, max: 150, step: 5, default: 130},
    ],
    compute: ({Q, D, C}) => {
      const loss = (d) => Math.pow(Q / (0.435 * C * Math.pow(d / 12, 2.63)), 1 / 0.54) * 1000;
      const h = loss(D);
      const V = Q / ((Math.PI * (D / 12) ** 2) / 4);
      const drop = Math.min(110, h * 6);
      return {
        chartType: 'line',
        yLabel: 'head loss (ft per 1000 ft) against diameter (in.)',
        series: series(6, 24, 10, loss, D),
        sketch: sketch([
          `<rect x="60" y="${170 - D}" width="520" height="${D}" fill="#dbeafe" stroke="${INK}" stroke-width="3"/>`,
          line(60, 30, 580, 30 + drop, RED, {w: 4}),
          line(60, 30, 580, 30, GRAY, {w: 2, d: 1}),
          t(320, 18, 'grade line', {c: RED, z: 16}),
          t(320, 200, `${r(h, 2)} ft lost per 1000 ft at ${r(V, 1)} ft/s`, {b: 1, z: 18}),
        ]),
        stats: [
          {label: 'loss per 1000 ft', value: `${r(h, 2)} ft`},
          {label: 'in pressure', value: `${r(h * 0.433, 2)} psi`},
          {label: 'velocity', value: `${r(V, 2)} ft/s`},
        ],
        note: 'One pipe size up cuts the loss to roughly half or less.',
      };
    },
  },
  pump: {
    id: 'hb/ch095/pump',
    title: 'Where does the pump run?',
    subtitle: 'Pump curve meets system curve',
    formula: '$H_{pump} = H_{system} = Z + kQ^2$',
    params: [
      {key: 'Z', label: 'static lift (ft)', meaning: 'Height to raise the water.', min: 10, max: 100, step: 5, default: 40},
      {key: 'k', label: 'friction factor', meaning: 'ft per (100 gpm)²; a rougher or smaller pipe.', min: 1, max: 20, step: 1, default: 6},
      {key: 'n', label: 'identical pumps in parallel', meaning: 'One, two or three.', min: 1, max: 3, step: 1, default: 1},
    ],
    compute: ({Z, k, n}) => {
      const H0 = 120;
      const a = 6;
      // Flow q in hundreds of gpm; n pumps share it equally.
      const pump = (q) => H0 - a * (q / n) ** 2;
      const sys = (q) => Z + k * q * q;
      const q = Math.sqrt((H0 - Z) / (k + a / (n * n)));
      const H = sys(q);
      const x = (v) => 70 + (v / 8) * 510;
      const y = (v) => 180 - (v / 140) * 160;
      const curvePts = (f) => Array.from({length: 41}, (_, i) => i * 0.2).filter((v) => f(v) >= 0 && f(v) <= 140).map((v) => [x(v), y(f(v))]);
      return {
        chartType: 'line',
        yLabel: 'operating flow (gpm) against static lift (ft)',
        series: series(10, 100, 19, (v) => 100 * Math.sqrt((H0 - v) / (k + a / (n * n))), Z),
        sketch: sketch([
          line(70, 180, 590, 180, INK, {w: 3}),
          line(70, 180, 70, 15, INK, {w: 3}),
          poly(curvePts(pump), BLUE, 4),
          poly(curvePts(sys), AMBER, 4),
          circle(x(q), y(H), 9, RED),
          t(500, 30, 'pump', {c: BLUE, b: 1, z: 18}),
          t(500, 55, 'system', {c: AMBER, b: 1, z: 18}),
          t(330, 205, `${r(q * 100, 0)} gpm at ${r(H, 0)} ft`, {b: 1, z: 19}),
        ]),
        stats: [
          {label: 'flow', value: `${r(q * 100, 0)} gpm`},
          {label: 'head', value: `${r(H, 1)} ft`},
          {label: 'water horsepower', value: `${r((q * 100 * H) / 3960, 1)} hp`},
        ],
        note: 'A second pump adds less than double the flow, because friction rises too.',
      };
    },
  },
};

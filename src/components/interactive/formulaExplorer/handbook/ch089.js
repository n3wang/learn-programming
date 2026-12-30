import {AMBER, BLUE, GRAY, GREEN, INK, RED, line, poly, r, series, sketch, t} from './lib';

export default {
  deutsch: {
    id: 'hb/ch089/deutsch',
    title: 'Precipitator efficiency',
    subtitle: 'Deutsch equation',
    formula: '$E = 1 - e^{-wA/Q}$',
    params: [
      {key: 'w', label: 'drift velocity (m/min)', meaning: 'Toward the plates.', min: 1, max: 10, step: 0.5, default: 6},
      {key: 's', label: 'plate area per gas flow (min/m)', meaning: 'Specific collection area.', min: 0.25, max: 2.1, step: 0.05, default: 0.75},
    ],
    compute: ({w, s}) => {
      const E = 1 - Math.exp(-w * s);
      // Fraction of the dust still airborne at each point along the unit.
      const pts = Array.from({length: 41}, (_, i) => [70 + i * 12.5, 170 - Math.exp(-w * s * (i / 40)) * 130]);
      return {
        chartType: 'line',
        yLabel: 'efficiency (%) against specific collection area',
        series: series(0.25, 2.1, 37, (v) => 100 * (1 - Math.exp(-w * v)), s),
        sketch: sketch([
          poly([[70, 170], ...pts, [570, 170]], 'none', 0, '#e5e7eb'),
          poly(pts, AMBER, 5),
          line(70, 170, 570, 170, INK, {w: 3}),
          line(70, 35, 70, 170, INK, {w: 3}),
          t(70, 195, 'inlet', {c: GRAY, z: 16}),
          t(570, 195, 'outlet', {c: GRAY, z: 16}),
          t(560, 25, `${r(100 * (1 - E), 2)} % gets through`, {c: INK, b: 1, z: 20, a: 'end'}),
          t(85, 25, 'dust still airborne', {c: AMBER, b: 1, z: 16, a: 'start'}),
        ]),
        stats: [
          {label: 'efficiency', value: `${r(100 * E, 2)} %`},
          {label: 'penetration', value: `${r(100 * (1 - E), 2)} %`},
          {label: 'area for 100 m³/s', value: `${r(s * 6000, 0)} m²`},
        ],
        note: 'Each equal slice of plate removes the same fraction of what is left, so the last percent is the expensive one.',
      };
    },
  },
  tower: {
    id: 'hb/ch089/tower',
    title: 'How tall is the absorber?',
    subtitle: 'Dilute gas entering at 5 %, pure liquid at the top',
    formula: '$Z = H_y (y_b - y_t)/\\Delta y_{LM}$',
    params: [
      {key: 'E', label: 'removal (%)', meaning: 'Fraction of solute taken out.', min: 50, max: 99, step: 1, default: 90},
      {key: 'S', label: 'equilibrium / operating slope', meaning: 'Near 1 means the lines almost touch.', min: 0.1, max: 0.95, step: 0.05, default: 0.6},
      {key: 'H', label: 'height of a transfer unit (ft)', meaning: 'From the packing.', min: 1, max: 3, step: 0.25, default: 2},
    ],
    compute: ({E, S, H}) => {
      const yb = 0.05;
      const yt = yb * (1 - E / 100);
      const ybs = S * (yb - yt);
      const d1 = yb - ybs;
      const lm = Math.abs(d1 - yt) < 1e-12 ? d1 : (d1 - yt) / Math.log(d1 / yt);
      const N = (yb - yt) / lm;
      const x = (v) => 60 + v * 300;
      const y = (v) => 175 - (v / yb) * 145;
      const h = Math.min(160, H * N * 5);
      return {
        chartType: 'line',
        yLabel: 'height (ft) against removal (%)',
        series: series(50, 99, 49, (p) => {
          const top = yb * (1 - p / 100);
          const a = yb - S * (yb - top);
          const m = Math.abs(a - top) < 1e-12 ? a : (a - top) / Math.log(a / top);
          return (H * (yb - top)) / m;
        }, E),
        sketch: sketch([
          line(60, 175, 420, 175, GRAY, {w: 2}),
          line(60, 175, 60, 20, GRAY, {w: 2}),
          poly([[x(0), y(yt)], [x(1), y(yb)]], BLUE, 4),
          poly([[x(0), y(0)], [x(1), y(ybs)]], GREEN, 4),
          line(x(1), y(yb), x(1), y(ybs), RED, {w: 3, d: 1}),
          line(x(0), y(yt), x(0), y(0), RED, {w: 3, d: 1}),
          t(150, 35, 'operating', {c: BLUE, b: 1, z: 16}),
          t(300, 160, 'equilibrium', {c: GREEN, b: 1, z: 16}),
          `<rect x="500" y="${(180 - h).toFixed(1)}" width="55" height="${h.toFixed(1)}" rx="8" fill="#dbeafe" stroke="${INK}" stroke-width="3"/>`,
          t(527, 205, `${r(H * N, 1)} ft`, {c: INK, b: 1, z: 19}),
        ]),
        stats: [
          {label: 'transfer units', value: `${r(N, 2)}`},
          {label: 'packed height', value: `${r(H * N, 1)} ft`},
          {label: 'top driving force', value: `${r(yt, 4)}`},
        ],
        note: 'Push removal toward 99 % or the slopes toward each other, and the tower grows quickly.',
      };
    },
  },
};

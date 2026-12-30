import {AMBER, BLUE, GRAY, GREEN, INK, RED, arrow, dot, line, poly, r, series, sketch, t} from './lib';

export default {
  loadpath: {
    id: 'hb/ch031/loadpath',
    title: 'Wind through a one-storey box',
    subtitle: '10 ft walls; plan view of the roof',
    formula: '$w = p\\,h/2,\\; V = wL/2,\\; v = V/B$',
    params: [
      {key: 'p', label: 'p (psf)', meaning: 'Wind pressure on the long wall.', min: 10, max: 50, step: 1, default: 20},
      {key: 'L', label: 'L (ft)', meaning: 'Span between shearwalls.', min: 20, max: 100, step: 5, default: 60},
      {key: 'B', label: 'B (ft)', meaning: 'Shearwall length.', min: 10, max: 50, step: 1, default: 30},
    ],
    compute: ({p, L, B}) => {
      const w = (p * 10) / 2;
      const V = (w * L) / 2;
      const v = V / B;
      const k = 3.6;
      const x0 = 320 - (L * k) / 2;
      const x1 = 320 + (L * k) / 2;
      const depth = B * 2.2;
      return {
        chartType: 'line',
        yLabel: 'span between shearwalls, ft; height is unit shear, plf',
        series: series(20, 100, 40, (s) => (w * s) / 2 / B, L),
        sketch: sketch([
          `<rect x="${x0}" y="60" width="${x1 - x0}" height="${depth}" fill="#e5e7eb" stroke="${GRAY}" stroke-width="2"/>`,
          Array.from({length: 7}, (_, i) => arrow(x0 + ((x1 - x0) * i) / 6, 18, x0 + ((x1 - x0) * i) / 6, 56, BLUE, {w: 3})),
          line(x0, 60, x0, 60 + depth, INK, {w: 9}),
          line(x1, 60, x1, 60 + depth, INK, {w: 9}),
          t(320, 12, `w = ${r(w, 0)} lb per ft`, {c: BLUE, b: 1, z: 16}),
          t(320, 60 + depth / 2 + 6, L >= 40 ? 'roof diaphragm' : '', {c: GRAY, z: 16}),
          t(x0 - 10, 60 + depth, `${r(V, 0)} lb`, {a: 'end', c: RED, b: 1, z: 18}),
          t(x1 + 10, 60 + depth, `${r(V, 0)} lb`, {a: 'start', c: RED, b: 1, z: 18}),
          t(320, 228, `unit shear in each wall: ${r(v, 0)} plf`, {b: 1, z: 20}),
        ]),
        stats: [
          {label: 'w', value: `${r(w, 0)} plf`},
          {label: 'V per wall', value: `${r(V, 0)} lb`},
          {label: 'unit shear', value: `${r(v, 0)} plf`},
        ],
        note: 'Half the wall height goes to the roof, half to the foundation. Longer spans or shorter shearwalls need heavier nailing.',
      };
    },
  },
};

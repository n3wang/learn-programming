import {AMBER, BLUE, GRAY, GREEN, INK, RED, line, poly, r, series, sketch, t} from './lib';

const G = (P, V, mu) => Math.sqrt(P / (mu * V));

export default {
  gvalue: {
    id: 'hb/ch088/gvalue',
    title: 'How hard are you stirring?',
    subtitle: 'Velocity gradient of a mixing tank',
    formula: '$G = \\sqrt{P/\\mu V}$',
    params: [
      {key: 'P', label: 'net power (W)', meaning: 'Delivered to the water.', min: 10, max: 1000, step: 10, default: 100},
      {key: 'V', label: 'tank volume (m³)', meaning: 'Water being mixed.', min: 1, max: 100, step: 1, default: 50},
      {key: 'T', label: 'water temperature (°C)', meaning: 'Sets the viscosity.', min: 0, max: 30, step: 5, default: 20},
    ],
    compute: ({P, V, T}) => {
      const mu = {0: 1.79e-3, 5: 1.52e-3, 10: 1.31e-3, 15: 1.14e-3, 20: 1.0e-3, 25: 0.89e-3, 30: 0.8e-3}[T] ?? 1e-3;
      const g = G(P, V, mu);
      const band = g >= 10 && g <= 60 ? 'flocculation range' : g > 60 ? 'above flocculation: breaks flocs' : 'too gentle';
      const x = (v) => 40 + (Math.log10(Math.max(1, Math.min(v, 3000))) / Math.log10(3000)) * 560;
      return {
        chartType: 'line',
        yLabel: 'G (1/s) against power (W)',
        series: series(10, 1000, 33, (p) => G(p, V, mu), P),
        sketch: sketch([
          `<rect x="${x(10)}" y="80" width="${x(60) - x(10)}" height="50" fill="#bbf7d0"/>`,
          line(40, 130, 600, 130, INK, {w: 3}),
          ...[1, 10, 100, 1000].map((v) => [line(x(v), 130, x(v), 140, INK, {w: 3}), t(x(v), 160, String(v), {c: GRAY, z: 15})]),
          line(x(g), 60, x(g), 130, RED, {w: 6}),
          t(x(g), 45, `G = ${r(g, 0)}`, {c: RED, b: 1, z: 20}),
          t((x(10) + x(60)) / 2, 105, 'flocculate', {c: GREEN, b: 1, z: 15}),
          t(320, 195, band, {c: INK, b: 1, z: 19}),
        ]),
        stats: [
          {label: 'G', value: `${r(g, 1)} 1/s`},
          {label: 'G·t in 20 min', value: `${r((g * 1200) / 1000, 0)} thousand`},
          {label: 'viscosity', value: `${r(mu * 1000, 2)} mN·s/m²`},
        ],
        note: 'Cold water is more viscous, so the same power stirs less sharply.',
      };
    },
  },
  settling: {
    id: 'hb/ch088/settling',
    title: 'Will the floc settle in time?',
    subtitle: 'Ideal rectangular basin, discrete particles',
    formula: '$v_0 = Q/A,\\quad \\text{removed} = \\min(1,\\; v_s/v_0)$',
    params: [
      {key: 'Q', label: 'flow (m³/h)', meaning: 'Through the basin.', min: 100, max: 2000, step: 50, default: 600},
      {key: 'A', label: 'surface area (m²)', meaning: 'Plan area of the basin.', min: 100, max: 1000, step: 50, default: 300},
      {key: 'vs', label: 'settling velocity (m/h)', meaning: 'Of the particle.', min: 0.2, max: 4, step: 0.1, default: 1.5},
    ],
    compute: ({Q, A, vs}) => {
      const v0 = Q / A;
      const frac = Math.min(1, vs / v0);
      const depth = 120;
      const fall = (depth * vs) / v0;
      const end = fall >= depth ? 80 + 480 * (depth / fall) : 560;
      return {
        chartType: 'line',
        yLabel: 'fraction removed against settling velocity (m/h)',
        series: series(0.2, 4, 38, (v) => Math.min(1, v / v0), vs),
        sketch: sketch([
          `<rect x="80" y="40" width="480" height="${depth}" fill="#dbeafe" stroke="${INK}" stroke-width="3"/>`,
          poly([[80, 40], [end, 40 + Math.min(depth, fall)]], AMBER, 5),
          line(80, 40, 560, 40 + depth, GRAY, {w: 2, d: 1}),
          t(70, 30, 'in', {c: BLUE, b: 1, z: 18}),
          t(575, 30, 'out', {c: BLUE, b: 1, z: 18}),
          t(320, 190, frac >= 1 ? 'all reach the floor' : `${r(100 * frac, 0)} % of those entering are caught`, {c: INK, b: 1, z: 19}),
        ]),
        stats: [
          {label: 'overflow rate', value: `${r(v0, 2)} m/h`},
          {label: 'removed', value: `${r(100 * frac, 0)} %`},
          {label: 'typical design', value: '1.25 to 2.5 m/h'},
        ],
        note: 'The path shown starts at the surface. Depth does not appear in the result: area is what counts.',
      };
    },
  },
};

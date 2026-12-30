import {AMBER, BLUE, GRAY, GREEN, INK, RED, circle, dot, line, poly, r, series, sketch, t} from './lib';

const eddy = (pv, mu) => ((mu / 1e6) ** 3 / pv) ** 0.25 * 1e6;

export default {
  eddy: {
    id: 'hb/ch043/eddy',
    title: 'How small do the eddies get?',
    subtitle: 'Density 1000 kg/m³',
    formula: '$L = (\\nu^3/\\varepsilon)^{1/4}$',
    params: [
      {key: 'pv', label: 'P/V (kW/m³)', meaning: 'Power per volume; with water density this equals ε in W/kg.', min: 0.1, max: 20, step: 0.1, default: 1},
      {key: 'mu', label: 'viscosity (mPa·s)', meaning: 'Water is 1.', min: 1, max: 100, step: 1, default: 1},
    ],
    compute: ({pv, mu}) => {
      const L = eddy(pv, mu);
      const px = (v) => 70 + v * 18.5;
      const py = (v) => 200 - (Math.log10(v) - 0.8) * 70;
      const curve = Array.from({length: 100}, (_, i) => 0.1 + i * 0.2).map((v) => [px(v), py(eddy(v, mu))]);
      return {
        chartType: 'line',
        yLabel: 'eddy size (log scale) against power per volume',
        series: series(0.1, 20, 30, (v) => eddy(v, mu), pv),
        sketch: sketch([
          line(70, 200, 460, 200, GRAY, {w: 2}),
          line(70, 200, 70, 14, GRAY, {w: 2}),
          line(70, py(100), 460, py(100), GREEN, {w: 2, dash: true}),
          t(455, py(100) - 6, '100 µm', {a: 'end', z: 15, c: GREEN}),
          poly(curve, BLUE, 5),
          dot(px(pv), py(L), RED, 9),
          t(455, 222, 'P/V', {a: 'end', z: 16, c: GRAY}),
          t(625, 90, `L = ${r(L, 0)} µm`, {a: 'end', b: 1, z: 28, c: BLUE}),
          t(625, 126, `${r(pv, 1)} kW/m³`, {a: 'end', z: 20}),
        ]),
        stats: [
          {label: 'smallest eddy', value: `${r(L, 1)} µm`},
          {label: '10 × the power shrinks it to', value: `${r(eddy(pv * 10, mu), 1)} µm`},
        ],
        note: 'The fourth root means power is a weak lever on eddy size; viscosity is a much stronger one.',
      };
    },
  },
  scale: {
    id: 'hb/ch043/scale',
    title: 'What can you keep constant?',
    subtitle: 'Geometrically similar tanks, turbulent flow',
    formula: '$P/V \\propto N^3D^2,\\quad \\text{tip} \\propto ND,\\quad Re \\propto ND^2$',
    params: [
      {key: 'k', label: 'size ratio D2/D1', meaning: 'Plant diameter over pilot diameter.', min: 1, max: 10, step: 0.5, default: 5},
      {key: 'rule', label: 'rule', meaning: '0 = constant P/V, 1 = constant tip speed, 2 = constant speed.', min: 0, max: 2, step: 1, default: 0},
    ],
    compute: ({k, rule}) => {
      const name = ['constant P/V', 'constant tip speed', 'constant speed'][rule];
      const n = [k ** (-2 / 3), 1 / k, 1][rule];
      const pv = n ** 3 * k * k;
      const tip = n * k;
      const re = n * k * k;
      const blend = 1 / n;
      const items = [
        ['P/V', pv],
        ['tip speed', tip],
        ['blend time', blend],
        ['Reynolds', re],
      ];
      const h = (v) => Math.max(-90, Math.min(90, Math.log10(v) * 45));
      return {
        chartType: 'line',
        yLabel: 'plant over pilot (log scale); line is 1',
        series: series(1, 10, 30, (s) => s * s * [s ** (-2 / 3), 1 / s, 1][rule], k),
        sketch: sketch([
          line(40, 115, 440, 115, INK, {w: 2}),
          ...items.flatMap(([label, v], i) => [
            `<rect x="${70 + i * 95}" y="${h(v) >= 0 ? 115 - h(v) : 115}" width="50" height="${Math.max(Math.abs(h(v)), 3)}" fill="${h(v) > 0.5 ? AMBER : h(v) < -0.5 ? BLUE : GREEN}"/>`,
            t(95 + i * 95, 222, label, {z: 16}),
            t(95 + i * 95, 16, `×${r(v, v < 1 ? 2 : 1)}`, {z: 18, b: 1}),
          ]),
          t(625, 90, name, {a: 'end', b: 1, z: 20, c: BLUE}),
          t(625, 124, `speed ×${r(n, 2)}`, {a: 'end', z: 18}),
        ]),
        stats: [
          {label: 'speed', value: `×${r(n, 3)}`},
          {label: 'P/V', value: `×${r(pv, 2)}`},
          {label: 'blend time', value: `×${r(blend, 2)}`},
          {label: 'Reynolds number', value: `×${r(re, 1)}`},
        ],
        note: 'Every rule raises the Reynolds number.',
      };
    },
  },
};

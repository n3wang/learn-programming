import {AMBER, BLUE, GRAY, GREEN, INK, RED, dot, line, path, poly, r, series, sketch, t} from './lib';

const work = (n, ratio) => {
  const PV = 20;
  if (Math.abs(n - 1) < 1e-9) return PV * Math.log(ratio);
  return (PV * ratio ** (1 - n) - PV) / (1 - n);
};

export default {
  polytropic: {
    id: 'hb/ch045/polytropic',
    title: 'Work is the area under the path',
    subtitle: 'Air from 200 kPa and 0.1 m³, along P·Vⁿ = constant',
    formula: '$_1W_2 = \\int P\\,dV,\\qquad Q = \\Delta U + W$',
    params: [
      {key: 'n', label: 'exponent n', meaning: '0 = constant pressure, 1 = isothermal, 1.4 = adiabatic for air.', min: 0, max: 1.6, step: 0.1, default: 1},
      {key: 'ratio', label: 'V2/V1', meaning: 'Final over initial volume.', min: 0.4, max: 3, step: 0.1, default: 2},
    ],
    compute: ({n, ratio}) => {
      const W = work(n, ratio);
      const dU = (20 * ratio ** (1 - n) - 20) / 0.4;
      const Q = dU + W;
      const px = (v) => 60 + v * 1300;
      const py = (p) => 200 - p * 0.45;
      const V1 = 0.1;
      const V2 = 0.1 * ratio;
      const P = (v) => 200 * (V1 / v) ** n;
      const pts = Array.from({length: 61}, (_, i) => {
        const v = V1 + ((V2 - V1) * i) / 60;
        return [px(v), Math.max(py(P(v)), 6)];
      });
      const color = ratio >= 1 ? '#bbf7d0' : '#fecaca';
      return {
        chartType: 'line',
        yLabel: 'work, kJ, against volume ratio',
        series: series(0.4, 3, 26, (k) => work(n, k), ratio),
        sketch: sketch([
          poly([[px(V1), 200], ...pts, [px(V2), 200], [px(V1), 200]], 'none', 0, color),
          poly(pts, BLUE, 5),
          line(60, 200, 460, 200, GRAY, {w: 2}),
          line(60, 200, 60, 8, GRAY, {w: 2}),
          dot(px(V1), Math.max(py(200), 6), INK, 8),
          dot(px(V2), Math.max(py(P(V2)), 6), RED, 8),
          t(455, 222, 'V', {a: 'end', z: 16, c: GRAY}),
          t(68, 18, 'P', {a: 'start', z: 16, c: GRAY}),
          t(625, 70, `W = ${r(W, 1)} kJ`, {a: 'end', b: 1, z: 26, c: ratio >= 1 ? GREEN : RED}),
          t(625, 108, `ΔU = ${r(dU, 1)} kJ`, {a: 'end', z: 20}),
          t(625, 140, `Q = ${r(Q, 1)} kJ`, {a: 'end', z: 20, c: AMBER}),
        ]),
        stats: [
          {label: 'work by gas', value: `${r(W, 2)} kJ`},
          {label: 'change in U', value: `${r(dU, 2)} kJ`},
          {label: 'heat in', value: `${r(Q, 2)} kJ`},
        ],
        note: 'At n = 1.4 no heat flows: the work comes straight out of the internal energy. Constant Cv with γ = 1.4 is assumed.',
      };
    },
  },
};

import {AMBER, BLUE, GRAY, GREEN, INK, RED, dot, line, poly, r, series, sketch, t} from './lib';

const freeze = (Tm, L, x) => 1 / (1 / Tm - (8.314 * Math.log(x)) / (L * 1000));

export default {
  eutectic: {
    id: 'hb/ch049/eutectic',
    title: 'Where the two freezing curves meet',
    subtitle: 'Ideal liquid; pure, separate solids',
    formula: '$\\ln x_i = -\\dfrac{L_i}{R}\\left(\\dfrac1T - \\dfrac1{T_{mi}}\\right)$',
    params: [
      {key: 'TA', label: 'Tm of A (K)', meaning: 'Melting point of pure A (left edge).', min: 250, max: 450, step: 10, default: 400},
      {key: 'TB', label: 'Tm of B (K)', meaning: 'Melting point of pure B (right edge).', min: 250, max: 450, step: 10, default: 340},
      {key: 'L', label: 'heat of fusion (kJ/mol)', meaning: 'Taken equal for both.', min: 5, max: 30, step: 1, default: 15},
    ],
    compute: ({TA, TB, L}) => {
      // x is the mole fraction of B
      let lo = 0.001;
      let hi = 0.999;
      for (let i = 0; i < 40; i++) {
        const mid = (lo + hi) / 2;
        if (freeze(TA, L, 1 - mid) > freeze(TB, L, mid)) lo = mid;
        else hi = mid;
      }
      const xe = (lo + hi) / 2;
      const Te = freeze(TA, L, 1 - xe);
      const top = Math.max(TA, TB) + 15;
      const bottom = Te - 40;
      const px = (x) => 60 + x * 380;
      const py = (T) => 195 - ((T - bottom) / (top - bottom)) * 180;
      const left = Array.from({length: 41}, (_, i) => (xe * i) / 40).map((x) => [px(x), py(x === 0 ? TA : freeze(TA, L, 1 - x))]);
      const right = Array.from({length: 41}, (_, i) => xe + ((1 - xe) * i) / 40).map((x) => [px(x), py(freeze(TB, L, x))]);
      return {
        chartType: 'line',
        yLabel: 'liquidus temperature, K, against mole fraction of B',
        series: series(0, 1, 40, (x) => (x <= xe ? freeze(TA, L, Math.max(1 - x, 1e-3)) : freeze(TB, L, Math.max(x, 1e-3))), xe),
        sketch: sketch([
          line(60, 195, 440, 195, GRAY, {w: 2}),
          line(60, 195, 60, 10, GRAY, {w: 2}),
          line(440, 195, 440, 10, GRAY, {w: 2}),
          poly(left, BLUE, 5),
          poly(right, AMBER, 5),
          line(60, py(Te), 440, py(Te), INK, {w: 2}),
          dot(px(xe), py(Te), RED, 9),
          t(60, 218, 'A', {z: 18, b: 1}),
          t(440, 218, 'B', {z: 18, b: 1}),
          t(250, 40, 'liquid', {z: 18, c: GRAY}),
          t(625, 70, `E at ${r(Te, 0)} K`, {a: 'end', b: 1, z: 26, c: RED}),
          t(625, 108, `x_B = ${r(xe, 2)}`, {a: 'end', z: 22}),
        ]),
        stats: [
          {label: 'eutectic temperature', value: `${r(Te, 1)} K`},
          {label: 'eutectic mole fraction of B', value: r(xe, 3)},
        ],
        note: 'The eutectic sits nearer the component with the lower melting point.',
      };
    },
  },
};

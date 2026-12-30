import {AMBER, BLUE, GRAY, GREEN, INK, RED, dot, line, poly, r, series, sketch, t} from './lib';

// isothermal ideal gas, P from 2 to 1 (atm), V1 = 1: work in units of P1·V1
const stepped = (n) => {
  let W = 0;
  let V = 1;
  for (let k = 1; k <= n; k++) {
    const P = 2 - k / n;
    const next = 2 / P;
    W += P * (next - V);
    V = next;
  }
  return W / 2;
};
const REV = Math.log(2);

export default {
  grains: {
    id: 'hb/ch046/grains',
    title: 'Smaller steps, more work',
    subtitle: 'Gas expanding at constant temperature from 2 atm to 1 atm',
    formula: '$W_N = \\sum P_{ext}\\,\\Delta V \\;\\to\\; P_1V_1\\ln\\dfrac{P_1}{P_2}$',
    params: [{key: 'n', label: 'number of weights', meaning: 'How many pieces the load is removed in.', min: 1, max: 40, step: 1, default: 2}],
    compute: ({n}) => {
      const W = stepped(n);
      const px = (V) => 60 + (V - 0.6) * 260;
      const py = (P) => 200 - (P - 0.5) * 115;
      const curve = Array.from({length: 41}, (_, i) => 1 + i / 40).map((V) => [px(V), py(2 / V)]);
      const stairs = [[px(1), 200]];
      let V = 1;
      for (let k = 1; k <= n; k++) {
        const P = 2 - k / n;
        const next = 2 / P;
        stairs.push([px(V), py(P)], [px(next), py(P)]);
        V = next;
      }
      stairs.push([px(2), 200]);
      return {
        chartType: 'line',
        yLabel: 'work, fraction of P1V1, against number of steps',
        series: series(1, 40, 39, (k) => stepped(Math.round(k)), n),
        sketch: sketch([
          poly([...stairs, [px(1), 200]], 'none', 0, '#bbf7d0'),
          poly(stairs, GREEN, 3),
          poly(curve, BLUE, 4),
          line(60, 200, 460, 200, GRAY, {w: 2}),
          line(60, 200, 60, 12, GRAY, {w: 2}),
          t(455, 222, 'V', {a: 'end', z: 16, c: GRAY}),
          t(68, 20, 'P', {a: 'start', z: 16, c: GRAY}),
          t(625, 80, `${r((100 * W) / REV, 1)} %`, {a: 'end', b: 1, z: 30, c: GREEN}),
          t(625, 116, 'of reversible work', {a: 'end', z: 18}),
          t(625, 150, n === 1 ? '1 weight' : `${n} weights`, {a: 'end', z: 18, c: GRAY}),
        ]),
        stats: [
          {label: 'work obtained', value: `${r(W, 4)} P1V1`},
          {label: 'reversible limit', value: `${r(REV, 4)} P1V1`},
          {label: 'lost', value: `${r(REV - W, 4)} P1V1`},
        ],
        note: 'The blue curve is the reversible path. The gap above the staircase is work that was never collected.',
      };
    },
  },
  quality: {
    id: 'hb/ch046/quality',
    title: 'What is heat worth?',
    subtitle: '100 kJ of heat, surroundings at T0',
    formula: '$\\text{exergy} = Q\\,(1 - T_0/T)$',
    params: [
      {key: 'T', label: 'heat at (K)', meaning: 'Temperature at which the heat is available.', min: 300, max: 2200, step: 10, default: 600},
      {key: 'T0', label: 'surroundings (K)', meaning: 'Dead-state temperature.', min: 260, max: 300, step: 1, default: 298},
    ],
    compute: ({T, T0}) => {
      const f = 1 - T0 / T;
      const split = 60 + 400 * f;
      return {
        chartType: 'line',
        yLabel: 'exergy of 100 kJ against temperature',
        series: series(300, 2200, 38, (x) => 100 * (1 - T0 / x), T),
        sketch: sketch([
          `<rect x="60" y="80" width="${(400 * f).toFixed(1)}" height="60" fill="${GREEN}"/>`,
          `<rect x="${split.toFixed(1)}" y="80" width="${(400 - 400 * f).toFixed(1)}" height="60" fill="${GRAY}"/>`,
          t(60, 60, 'can become work', {a: 'start', z: 18, c: GREEN, b: 1}),
          t(460, 170, 'cannot', {a: 'end', z: 18, c: GRAY, b: 1}),
          t(625, 90, `${r(100 * f, 1)} kJ`, {a: 'end', b: 1, z: 30, c: GREEN}),
          t(625, 130, `at ${T} K`, {a: 'end', z: 20}),
        ]),
        stats: [
          {label: 'exergy', value: `${r(100 * f, 2)} kJ`},
          {label: 'unavailable', value: `${r(100 - 100 * f, 2)} kJ`},
        ],
        note: 'Condenser heat near 312 K is worth under 5 %; flame heat at 2000 K is worth 85 %.',
      };
    },
  },
};

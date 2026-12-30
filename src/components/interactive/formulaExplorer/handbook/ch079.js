import {AMBER, BLUE, GRAY, GREEN, INK, RED, bars, dot, line, poly, r, series, sketch, t} from './lib';

const axes = (xl, yl) => [line(60, 190, 590, 190, GRAY, {w: 2}), line(60, 190, 60, 15, GRAY, {w: 2}), t(325, 222, xl, {c: GRAY}), t(70, 20, yl, {c: GRAY, a: 'start'})];
const grid = (from, to, n) => Array.from({length: n + 1}, (_, i) => from + ((to - from) * i) / n);

export default {
  sizing: {
    id: 'hb/ch079/sizing',
    title: 'CSTR against plug flow',
    subtitle: 'First order gas reaction, υ₀/k = 100 dm³',
    formula: '$V_{PFR} = \\tfrac{\\upsilon_0}{k}[(1+\\varepsilon)\\ln\\tfrac{1}{1-X} - \\varepsilon X]$',
    params: [
      {key: 'X', label: 'conversion', meaning: 'Target.', min: 0.1, max: 0.95, step: 0.05, default: 0.8},
      {key: 'e', label: 'ε', meaning: 'Volume change: negative shrinks.', min: -0.5, max: 1, step: 0.1, default: 0},
    ],
    compute: ({X, e}) => {
      const pfr = (x) => 100 * ((1 + e) * Math.log(1 / (1 - x)) - e * x);
      const cstr = (x) => (100 * x * (1 + e * x)) / (1 - x);
      return {
        chartType: 'line',
        yLabel: 'plug flow volume (dm³) against conversion',
        series: series(0.1, 0.95, 17, pfr, X),
        sketch: sketch([
          ...bars(
            [
              {label: 'CSTR', value: cstr(X), color: AMBER, text: `${r(cstr(X), 0)} dm³`},
              {label: 'PFR', value: pfr(X), color: BLUE, text: `${r(pfr(X), 0)} dm³`},
            ],
            {max: Math.max(cstr(X), pfr(X)), x: 100, w: 390, y: 60, gap: 70},
          ),
        ]),
        stats: [
          {label: 'CSTR', value: `${r(cstr(X), 0)} dm³`},
          {label: 'PFR', value: `${r(pfr(X), 0)} dm³`},
          {label: 'ratio', value: `${r(cstr(X) / pfr(X), 2)}`},
        ],
        note: 'The penalty of back-mixing grows steeply at high conversion.',
      };
    },
  },
  steady: {
    id: 'hb/ch079/steady',
    title: 'Multiple steady states',
    subtitle: 'E/R = 10,000 K, k = 0.05 /min at 350 K',
    formula: '$X_{EB} = (T - T_0)/\\Delta T_{ad}$',
    params: [
      {key: 'T0', label: 'feed temperature (K)', meaning: 'Shifts the straight line.', min: 270, max: 340, step: 5, default: 300},
      {key: 'dT', label: 'adiabatic rise (K)', meaning: 'Heat of reaction over heat capacity.', min: 50, max: 250, step: 10, default: 150},
      {key: 'tau', label: 'residence time (min)', meaning: 'Volume over flow.', min: 2, max: 100, step: 2, default: 10},
    ],
    compute: ({T0, dT, tau}) => {
      const k = (T) => 0.05 * Math.exp(10000 * (1 / 350 - 1 / T));
      const mb = (T) => (tau * k(T)) / (1 + tau * k(T));
      const eb = (T) => (T - T0) / dT;
      const roots = [];
      for (let T = T0; T < T0 + dT + 1; T += 0.25) {
        const a = mb(T) - eb(T);
        const b = mb(T + 0.25) - eb(T + 0.25);
        if (a === 0 || a * b < 0) roots.push(T + (0.25 * a) / (a - b));
      }
      const x = (T) => 60 + ((T - 270) / 330) * 520;
      const y = (v) => 190 - v * 165;
      return {
        chartType: 'line',
        yLabel: 'mole balance conversion against temperature (K)',
        series: series(270, 550, 28, mb, roots[0] ?? T0),
        sketch: sketch([
          ...axes('temperature, 270 to 600 K', 'conversion'),
          poly(grid(270, 600, 110).map((T) => [x(T), y(mb(T))]), BLUE, 4),
          line(x(T0), y(0), x(T0 + dT), y(1), RED, {w: 4}),
          ...roots.map((T) => dot(x(T), y(mb(T)), GREEN, 8)),
          t(575, 60, `${roots.length} steady state${roots.length === 1 ? '' : 's'}`, {c: INK, a: 'end', b: true, z: 20}),
        ]),
        stats: roots.slice(0, 3).map((T, i) => ({label: `state ${i + 1}`, value: `${r(T, 0)} K, ${r(mb(T) * 100, 0)} %`})),
        note: 'With three states the middle one is unstable; the reactor ignites or goes out.',
      };
    },
  },
};

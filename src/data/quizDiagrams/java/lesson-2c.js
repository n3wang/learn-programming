import {t, box} from '../kit.js';

export default {
  'math-pow': {
    hook: 'pow: the base times itself, as often as the power says.',
    draw: ({q}) => [t(320, 38, 'Math.pow(2, 5)', {b: 1, z: 21, w: 600, m: 1}), q(40, 92, 560, 100, box(40, 92, 560, 100, '2 · 2 · 2 · 2 · 2 = 32.0', 'good', {m: 1, z: 23}))],
  },
  'ceil-floor': {
    hook: 'ceil = ceiling, up. floor = floor, down.',
    draw: (p) => p.rows([['Math.ceil(4.1)', '5.0  up', 'good'], ['Math.floor(4.9)', '4.0  down', 'info']], {z: 23}),
  },
};

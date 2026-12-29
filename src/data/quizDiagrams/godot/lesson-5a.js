import {t, box} from '../kit.js';

export default {
  'vector-length': {
    hook: 'Three, four, five.',
    draw: ({q}) => [t(320, 38, 'Vector2(3, 4)', {b: 1, z: 21, w: 600, m: 1}), q(40, 60, 560, 75, box(40, 60, 560, 75, '√(3² + 4²)', 'good', {m: 1, z: 23})), q(40, 149, 560, 75, box(40, 149, 560, 75, '5', 'good', {m: 1, z: 23}))],
  },
  'vector-up': {
    hook: 'Up is minus: y grows down.',
    draw: (p) => p.rows([['DOWN', '(0, 1)', 'info'], ['UP', '(0, −1)', 'good']], {m: 0}),
  },
  'velocity-vector': {
    hook: 'Which way, times how fast.',
    draw: ({q, chain}) => [chain([['direction', 'info', 0, {z: 21}], ['length 1', 'gray', 0, {z: 21}], ['× speed', 'gray', 0, {z: 21}], ['velocity', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
};

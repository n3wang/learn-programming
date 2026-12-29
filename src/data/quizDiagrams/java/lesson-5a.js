import {t, box} from '../kit.js';

export default {
  'next-int-six': {
    hook: 'nextInt(6): six numbers, starting at 0.',
    draw: ({q, cells}) => [t(320, 38, 'rand.nextInt(6)', {b: 1, z: 21, w: 600, m: 1}), cells(['0', '1', '2', '3', '4', '5'], {y: 72, h: 64, hide: [0, 1, 2, 3, 4, 5], idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, '6 values, but never 6', 'good', {z: 21}))],
  },
  'die-roll': {
    hook: 'The computer counts from 0, the die from 1: add 1.',
    draw: (p) => p.rows([['nextInt(6)', '0 1 2 3 4 5', 'warn'], ['nextInt(6) + 1', '1 2 3 4 5 6', 'good']], {z: 23, rm: 1}),
  },
};

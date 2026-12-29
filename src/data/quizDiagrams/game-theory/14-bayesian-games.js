import {box} from '../kit.js';

export default {
  'plan-both-types': {
    hook: 'I do not know who you are.',
    draw: ({rows, q}) => [rows([['type 1 does', 'A', 'info'], ['type 2 does', 'B', 'info']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'Player 1 must think of both', 'good', {z: 20}))],
  },
  'four-strategies': {
    hook: 'Two types, two moves each.',
    draw: ({rows, q}) => [rows([['type 1', '2 moves', 'info'], ['type 2', '2 moves', 'info']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, '2 × 2 = 4', 'good', {m: 1, z: 20}))],
  },
  'common-prior': {
    hook: 'We all saw the same dice.',
    draw: ({q, chain}) => [chain([['one probability', 'info', 0, {z: 21}], ['known to all', 'gray', 0, {z: 21}], ['then each sees\nthe own type', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
};

import {box} from '../kit.js';

export default {
  'four-characters': {
    hook: 'Four on each side.',
    draw: ({q, cells}) => [cells(['you 1', 'you 2', 'you 3', 'you 4'], {y: 55, h: 64, hide: [0, 1, 2, 3], idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, '4 each', 'good', {z: 21}))],
  },
  'both-hit': {
    hook: 'You hit me, I hit you, at once.',
    draw: (p) => p.rows([['A: 3, 5', '5 − 2 = 3', 'good'], ['B: 2, 4', '4 − 3 = 1', 'good']], {m: 0, heads: ['attack, life', 'after the fight']}),
  },
  'life-zero': {
    hook: 'Empty heart, out.',
    draw: (p) => p.rows([['life 2', 'stays', 'info', ''], ['life 0 or less', 'goes out', 'good', 'l']], {m: 0}),
  },
  'draw-game': {
    hook: 'Both down: nobody wins.',
    draw: ({q, chain}) => [chain([['last one of A', 'info', 0, {z: 21}], ['hits', 'gray', 0, {z: 21}], ['last one of B', 'info', 0, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'both at 0: a draw', 'good', {z: 21}))],
  },
};

import {t} from '../kit.js';

export default {
  'scamper': {
    hook: 'Seven letters, seven questions.',
    draw: ({rows}) => [t(320, 32, 'S C A M P E R', {b: 1, z: 19, w: 600}), rows([['S, C, A', 'Substitute,\nCombine, Adapt', 'good'], ['M, P', 'Modify, Put to\nanother use', 'good'], ['E, R', 'Eliminate, Reverse', 'good']], {heads: ['', ''], m: 0})],
  },
  'bad-ideas': {
    hook: 'Let them all out. Judge later.',
    draw: ({q, chain}) => [chain([['a "bad" idea', 'info', 0, {z: 21}], ['write it down', 'good', 1, {z: 21}], ['judge later', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'write-before-playtest': {
    hook: 'First on paper, then on the table.',
    draw: ({q, chain}) => [chain([['many ideas', 'info', 0, {z: 21}], ['write the\nbest 3', 'good', 1, {z: 21}], ['playtest', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'one-focus': {
    hook: 'One question for one test.',
    draw: (p) => p.rows([['test everything', 'you learn nothing', 'bad'], ['test one thing', 'a clear answer', 'good']], {m: 0}),
  },
};

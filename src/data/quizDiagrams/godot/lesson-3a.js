import {box} from '../kit.js';

export default {
  'if-else-ten': {
    hook: 'Ten is also ">= 10".',
    draw: ({q, term}) => [term(20, 41, 370, 168, ['if score >= 10:  {d|# score = 10}', '    print("A")', 'else:', '    print("B")'], {z: 20}), q(410, 75, 210, 100, box(410, 75, 210, 100, 'A', 'good', {m: 1, z: 21}))],
  },
  'not-equal': {
    hook: 'The ! says no.',
    draw: (p) => p.rows([['equal', '==', 'info'], ['not equal', '!=', 'good']], {heads: ['meaning','sign'], m: 0, rm: 1}),
  },
};

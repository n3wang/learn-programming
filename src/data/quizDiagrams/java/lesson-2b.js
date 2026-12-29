import {box} from '../kit.js';

export default {
  'cast-int': {
    hook: 'A cast cuts, it does not round.',
    draw: ({q, chain}) => [chain([['9.9', 'info', 0, {m: 1, z: 21}], ['(int)', 'gray', 0, {m: 1, z: 21}], ['9', 'good', 1, {m: 1, z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, '.9 is cut off, not rounded', 'bad', {z: 21}))],
  },
  'widening': {
    hook: 'A small cup fits in a big cup by itself.',
    draw: (p) => p.rows([['int → double', 'fits: automatic', 'good'], ['double → int', 'may lose data:\nneeds (int)', 'bad']], {z: 21}),
  },
};

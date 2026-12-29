import {box} from '../kit.js';

export default {
  'throws-exception': {
    hook: '"Something may go wrong" helps nobody.',
    draw: (p) => p.rows([['throws Exception', 'which one? hidden', 'bad'], ['throws IOException,\n  ParseException', 'now I can react', 'good', 'b']], {z: 20}),
  },
  'unchecked-docs': {
    hook: 'Unchecked: in the comment, not in the signature.',
    draw: (p) => p.rows([['checked', '@throws + throws clause', 'info', ''], ['unchecked', '@throws only', 'good']], {z: 22, m: 0}),
  },
  'pop-empty': {
    hook: 'Look into the fridge before you take one off the count.',
    draw: ({q, chain}) => [chain([['size = 0', 'info', 0, {z: 21}], ['size--', 'gray', 0, {m: 1, z: 21}], ['size = −1', 'bad', 1, {z: 21}], ['exception', 'bad', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'object is broken: check first', 'bad', {z: 21}))],
  },
  'immutable-atomicity': {
    hook: 'What cannot change cannot break halfway.',
    draw: ({q, chain}) => [chain([['immutable A', 'info', 0, {z: 21}], ['method throws', 'gray', 0, {z: 21}], ['A is untouched', 'good', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'failure atomicity for free', 'good', {z: 21}))],
  },
};

import {t, box, line, arrow, curve, cross, tick, dot, person, disk, folder, lock, INK, GRAY, RED, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  'one-iterable': {
    hook: 'Sequences eat one iterable, like list does.',
    draw: (p) => p.rows([['list([3, 4, 5])', 'one iterable', 'gray', ''], ['array("d", [3, 4, 5])', 'one iterable', 'gray', ''], ['Vector([3, 4, 5])', 'one iterable too', 'good', 'b']], {heads: ['constructor', 'takes']}),
  },
};

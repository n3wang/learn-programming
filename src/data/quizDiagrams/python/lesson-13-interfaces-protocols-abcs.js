import {t, box, line, arrow, curve, cross, tick, dot, person, disk, folder, lock, INK, GRAY, RED, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  'getitem-only': {
    hook: 'The interpreter is relaxed. The type checker wants every method.',
    draw: (p) => p.rows([['for x in obj', 'works: tries obj[0],\nobj[1], obj[2] …', 'good'], ['static Protocol', 'demands every\ndeclared method', 'bad']], {heads: ['only __getitem__', 'result']}),
  },
};

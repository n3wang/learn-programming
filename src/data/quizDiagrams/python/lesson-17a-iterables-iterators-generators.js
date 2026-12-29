import {t, box, line, arrow, curve, cross, tick, dot, person, disk, folder, lock, INK, GRAY, RED, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  'spent-iterator': {
    hook: 'An iterator is a one-way ticket. Buy a new one with iter(s).',
    draw: (p) => p.rows([['list(it)', "['a', 'b', 'c']", 'gray', ''], ['list(it)   again', '[ ]   spent', 'bad'], ['list(iter(s))', "['a', 'b', 'c']", 'good']], {rm: 1}),
  },
};

import {t, box, line, arrow, curve, cross, tick, dot, person, disk, folder, lock, INK, GRAY, RED, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  'new-returns-list': {
    hook: 'Not one of mine? Then __init__ stays out of it.',
    draw: (p) => p.rows([['__new__ returns\na FrozenJSON', '__init__ runs', 'gray', ''], ['__new__ returns\na list', '__init__ is skipped', 'good']], {}),
  },
  'keyword-key': {
    hook: 'Python took the word "class". Add an underscore.',
    draw: (p) => p.rows([['student.class', 'SyntaxError', 'bad'], ['student.class_', 'works', 'good', 'b']], {heads: ['JSON key "class"', 'result']}),
  },
  'property-recursion': {
    hook: 'Asking yourself for the answer never ends.',
    draw: ({q, back}) => [box(20, 30, 260, 75, 'speakers property', 'info', {z: 21}), arrow(285, 55, 353, 55), box(360, 30, 260, 75, 'self.speakers', 'warn', {m: 1, z: 21}), back(arrow(355, 85, 288, 85, RED)), q(20, 125, 600, 46, box(20, 125, 600, 46, 'calls itself again and again: RecursionError', 'bad', {z: 19})), q(20, 184, 600, 46, box(20, 184, 600, 46, "fix: self.__dict__['speakers']", 'good', {m: 1, z: 19}))],
  },
  'cached-property-field': {
    hook: 'cached_property only cooks when the plate is empty.',
    draw: (p) => p.rows([['no speakers in __dict__', 'runs once, stores it', 'gray', ''], ['JSON already has\nspeakers', 'never runs:\nyou get the raw ids', 'bad']]),
  },
};

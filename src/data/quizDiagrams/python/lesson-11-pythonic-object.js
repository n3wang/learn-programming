import {t, box, line, arrow, curve, cross, tick, dot, person, disk, folder, lock, INK, GRAY, RED, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  'print-v': {
    hook: 'print(v) = str(v). __repr__ only steps in when __str__ is missing.',
    draw: (p) => p.rows([['print(v)', '__str__', 'good'], ['v  at the >>> prompt', '__repr__', 'gray']], {rm: 1, heads: ['you do', 'Python uses']}),
  },
  'good-repr': {
    hook: 'A good repr can be pasted back into Python.',
    draw: (p) => p.rows([['repr(v)', 'Vector2d(3.0, 4.0)', 'good'], ['eval(repr(v)) == v', 'True', 'good']], {rm: 1, lw: 270}),
  },
  'classmethod-cls': {
    hook: 'classmethod gets the class: cls. A subclass gets itself.',
    draw: (p) => p.rows([['def area(self)', 'the instance', 'gray', ''], ['@classmethod\ndef make(cls)', 'the class', 'good']], {heads: ['method', 'first argument is']}),
  },
  'staticmethod': {
    hook: 'staticmethod: a guest in the class that brings nothing along.',
    draw: (p) => p.rows([['method', 'self', 'gray'], ['classmethod', 'cls', 'gray'], ['staticmethod', 'nothing extra', 'good']], {heads: ['kind', 'gets for free']}),
  },
  'hash-stable': {
    hook: 'Move house after registering and nobody can find you.',
    draw: ({q}) => [
      box(20, 25, 170, 70, 'v.x = 3', 'info', {m: 1, z: 20}), arrow(195, 60, 253, 60), box(260, 25, 360, 70, 'set puts it in drawer 3', 'gray', {z: 20}),
      box(20, 145, 170, 70, 'v.x = 9', 'warn', {m: 1, z: 20}), arrow(195, 180, 253, 180), q(260, 145, 360, 70, box(260, 145, 360, 70, 'set looks in drawer 9: lost', 'bad', {z: 20})),
    ],
  },
  'name-mangling': {
    hook: 'Two underscores: Python writes the class name in front.',
    draw: (p) => p.rows([['self._n', '_n', 'gray', ''], ['self.__n', '_Box__n', 'good']], {rm: 1, heads: ['you write in class Box', 'stored in __dict__ as']}),
  },
};

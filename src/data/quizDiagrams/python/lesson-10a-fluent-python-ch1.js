import {t, box, line, arrow, curve, cross, tick, dot, person, disk, folder, lock, INK, GRAY, RED, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  'call-len': {
    hook: 'You call len(). Python calls the dunder.',
    draw: ({q}) => [box(20, 85, 130, 80, 'you', 'info', {z: 22}), arrow(155, 125, 193, 125), q(200, 85, 180, 80, box(200, 85, 180, 80, 'len(deck)', 'good', {m: 1, z: 22})), arrow(385, 125, 423, 125), box(430, 85, 190, 80, '__len__()', 'gray', {m: 1, z: 20}), t(525, 192, 'called by Python', {c: GRAY})],
  },
  'sequence-dunders': {
    hook: '__len__ + __getitem__ = it walks like a list.',
    draw: ({q}) => [
      box(20, 30, 230, 80, '__len__', 'info', {m: 1, z: 22}), box(20, 140, 230, 80, '__getitem__', 'info', {m: 1, z: 22}), arrow(255, 70, 313, 110), arrow(255, 180, 313, 140),
      q(320, 50, 300, 150, box(320, 50, 300, 150, 'a sequence\n[i]  [a:b]  for  in', 'good', {z: 24})),
    ],
  },
  'print-str': {
    hook: 'print asks __str__ first. __repr__ is the backup.',
    draw: ({q}) => [box(20, 85, 150, 80, 'print(obj)', 'info', {m: 1, z: 20}), arrow(175, 125, 208, 125), q(215, 85, 160, 80, box(215, 85, 160, 80, '1  __str__', 'good', {m: 1, z: 20})), arrow(380, 125, 453, 125, GRAY, {d: 1}), t(418, 112, 'missing?', {c: GRAY}), q(460, 85, 160, 80, box(460, 85, 160, 80, '2  __repr__', 'gray', {m: 1, z: 20}))],
  },
  'only-repr': {
    hook: 'repr can stand in for str. Never the other way round.',
    draw: (p) => p.rows([['only __repr__', 'repr() ok,  str() ok', 'good', 'b'], ['only __str__', 'str() ok,  repr() is\n<obj at 0x7f…>', 'bad', 'b']], {heads: ['you write', 'you get'], lw: 240}),
  },
};

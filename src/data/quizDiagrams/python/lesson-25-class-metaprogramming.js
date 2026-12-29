import {t, box, line, arrow, curve, cross, tick, dot, person, disk, folder, lock, INK, GRAY, RED, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  'slots-metaclass': {
    hook: '__slots__ must be in the bag before the class is built.',
    draw: ({q}) => [q(20, 50, 210, 90, box(20, 50, 210, 90, 'metaclass __new__\nadds __slots__', 'good', {z: 19})), arrow(235, 95, 263, 95), box(270, 50, 150, 90, 'class is built', 'info', {z: 19}), arrow(425, 95, 453, 95), box(460, 50, 160, 90, '__init_subclass__\ndecorator', 'gray', {z: 17}), q(460, 160, 160, 50, box(460, 160, 160, 50, 'too late', 'bad', {z: 20}))],
  },
  'class-build-order': {
    hook: 'Names first, parents second, decorator last.',
    draw: (p) => [t(320, 50, 'after type.__new__ returns the class', {b: 1, z: 18}), p.chain([['__set_name__', 'info', 1, {m: 1}], ['__init_subclass__', 'info', 1, {m: 1}], ['decorator', 'good', 1]], {y: 85, h: 85})],
  },
  'metaclass-conflict': {
    hook: 'One child, one metaclass: it must fit every parent.',
    draw: (p) => p.rows([['class PersistentMeta(type)', 'TypeError: conflict\nwith ABCMeta', 'bad'], ['class PersistentMeta(ABCMeta)', 'fine', 'good', 'b']], {heads: ['Record(ABC, metaclass=…)', 'result'], lw: 330}),
  },
  'wily-dict': {
    hook: 'Name not found? WilyDict makes up the next number.',
    draw: ({q, term}) => [term(20, 45, 260, 150, ['class Flavor(AutoConst):', '    banana', '    coconut', '    vanilla'], {z: 18}), arrow(285, 120, 333, 120), q(340, 45, 280, 150, box(340, 45, 280, 150, '__missing__ gives\n0\n1\n2', 'good', {z: 22}))],
  },
};

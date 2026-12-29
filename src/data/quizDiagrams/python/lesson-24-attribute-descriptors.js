import {t, box, line, arrow, curve, cross, tick, dot, person, disk, folder, lock, INK, GRAY, RED, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  'set-on-instance': {
    hook: 'One descriptor for all carts: write on the cart, not on it.',
    draw: ({q}) => [box(230, 20, 180, 60, 'one Quantity', 'warn', {z: 20}), arrow(270, 85, 150, 118), arrow(370, 85, 490, 118), box(40, 125, 230, 45, 'LineItem 1', 'info', {z: 19}), box(370, 125, 230, 45, 'LineItem 2', 'info', {z: 19}), q(40, 182, 560, 48, box(40, 182, 560, 48, 'instance.__dict__: each keeps its own weight', 'good', {z: 19}))],
  },
  'get-instance-none': {
    hook: 'No instance? Then introduce yourself: return self.',
    draw: (p) => p.rows([['item.weight', 'the value', 'gray', ''], ['LineItem.weight\n(instance is None)', 'the descriptor itself', 'good']]),
  },
  'overriding-get': {
    hook: 'Has __set__? Then the descriptor always wins.',
    draw: (p) => p.rows([['__get__ and __set__', 'obj.over runs __get__', 'good'], ['only __get__', 'obj.over is 8', 'gray']], {heads: ["obj.__dict__['over'] = 8", 'then'], lw: 270}),
  },
  'readonly-descriptor': {
    hook: 'To say no, you need a __set__ that says no.',
    draw: (p) => p.rows([['only __get__', 'obj.x = 1 just\ncovers it up', 'bad'], ['__get__ + __set__\nthat raises', 'AttributeError:\nread-only', 'good', 'b']]),
  },
};

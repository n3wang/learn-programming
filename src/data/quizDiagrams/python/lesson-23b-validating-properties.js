import {t, box, line, arrow, curve, cross, tick, dot, person, disk, folder, lock, INK, GRAY, RED, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  'property-wins': {
    hook: 'A property stands in front of __dict__.',
    draw: ({q}) => [box(20, 85, 150, 80, 'obj.prop', 'info', {m: 1, z: 22}), arrow(175, 125, 233, 125), q(240, 25, 380, 85, box(240, 25, 380, 85, '1  Class.prop getter: used', 'good', {z: 21})), q(240, 140, 380, 85, box(240, 140, 380, 85, "2  obj.__dict__['prop']: hidden", 'gray', {z: 20}))],
  },
  'quantity-recursion': {
    hook: 'The public name is the property itself. Go to __dict__.',
    draw: (p) => p.rows([['instance.weight', 'getter calls getter:\nendless', 'bad'], ["instance.__dict__\n[storage_name]", 'the stored value', 'good', 'b']], {heads: ['inside the getter', 'result']}),
  },
};

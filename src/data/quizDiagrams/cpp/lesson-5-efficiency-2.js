import {t, box, arrow} from '../kit.js';

export default {
  'overload-long': {
    hook: 'An exact fit needs no adapter.',
    draw: (p) => p.rows([['BigNum + BigNum(5)', 'temporary built', 'warn'], ['operator+(const\nBigNum&, long)', 'no temporary', 'good', 'b']], {lw: 350, z: 19}),
  },
  'plus-via-plus-equals': {
    hook: '+ borrows the work of +=.',
    draw: ({q, term}) => [term(20, 77, 370, 96, ['T operator+(T a, const T& b)', '{ {?|a += b;} return a; }'], {z: 20}), q(410, 75, 210, 100, box(410, 75, 210, 100, 'one place for\nthe logic', 'good', {z: 21}))],
  },
  'three-plus-equals': {
    hook: 'Every + leaves a cup behind.',
    draw: (p) => p.rows([['a = b + c + d', '2 temporaries', 'warn'], ['a = b; a += c; a += d;', '0 temporaries', 'good']], {lw: 330, z: 20}),
  },
  'alternative-libraries': {
    hook: 'Same job, other strengths: measure, then pick.',
    draw: (p) => p.rows([['iostream', 'type-safe, extensible', 'info'], ['stdio', 'often faster', 'info'], ['which one?', 'profile, then choose', 'good']], {m: 0, z: 21}),
  },
  'hidden-vptr': {
    hook: 'One menu per class, one pointer per object.',
    draw: ({q}) => [box(30, 60, 200, 60, 'int x', 'info', {m: 1, z: 22}), q(30, 125, 200, 60, box(30, 125, 200, 60, 'vptr', 'good', {m: 1, z: 22})), t(130, 40, 'object', {b: 1, z: 19}), q(235, 60, 385, 125, arrow(238, 155, 353, 120), box(360, 70, 240, 100, 'vtable of the class\n(only one)', 'gray', {z: 20}))],
  },
  'virtual-inline': {
    hook: 'You cannot copy the text if you do not know which text.',
    draw: (p) => p.rows([['normal call', 'known when compiling: inline', 'info'], ['virtual call', 'known at run time: hard to inline', 'good']], {m: 0, z: 19, lw: 200}),
  },
  'virtual-base': {
    hook: 'Virtual bases put hidden pointers in too.',
    draw: (p) => p.rows([['static functions', '+ 0 bytes', 'gray'], ['inline, templates', '+ 0 bytes', 'gray'], ['virtual base class', '+ hidden pointer', 'good']], {m: 0, z: 21}),
  },
};

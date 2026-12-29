import {box} from '../kit.js';

export default {
  'class-blueprint': {
    hook: 'Class: the plan. Object: the house.',
    draw: ({q, chain}) => [chain([['class\n= plan', 'good', 1, {z: 21}], ['object', 'gray', 0, {z: 21}], ['object', 'gray', 0, {z: 21}], ['object', 'gray', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'object-instance': {
    hook: 'Class: the plan. Object: the house.',
    draw: ({q, term}) => [term(20, 77, 370, 96, ['class Dog { … };', 'Dog rex("Rex");'], {z: 20}), q(410, 75, 210, 100, box(410, 75, 210, 100, 'rex: one object', 'good', {z: 21}))],
  },
  'members': {
    hook: 'An object has things and does things.',
    draw: (p) => p.rows([['name, age', 'data (attributes)', 'good'], ['bark()', 'functions (methods)', 'good']], {z: 23}),
  },
  'destructor-when': {
    hook: 'Leave the room, lights off.',
    draw: ({q, term}) => [term(20, 59, 370, 132, ['{', '  Dog rex;', '} {?|// ~Dog() runs here}'], {z: 20}), q(410, 75, 210, 100, box(410, 75, 210, 100, 'when it is\ndestroyed', 'good', {z: 21}))],
  },
  'this-pointer': {
    hook: 'this = me.',
    draw: ({q, term}) => [term(20, 59, 370, 132, ['void setX(int x) {', '  {?|this->x} = x;', '}'], {z: 20}), q(410, 75, 210, 100, box(410, 75, 210, 100, 'pointer to\nthis object', 'good', {z: 21}))],
  },
  'tilde-name': {
    hook: 'The wave ~ means goodbye.',
    draw: (p) => p.rows([['MyClass()', 'constructor', 'info'], ['~MyClass()', 'destructor', 'good', 'b']], {z: 24}),
  },
};

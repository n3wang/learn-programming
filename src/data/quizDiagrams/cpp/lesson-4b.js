import {box, arrow} from '../kit.js';

export default {
  'public-inheritance': {
    hook: 'A dog is an animal.',
    draw: ({q}) => [box(220, 25, 200, 65, 'Animal', 'info', {m: 1, z: 23}), arrow(320, 155, 320, 97), box(220, 160, 200, 65, 'Dog', 'gray', {m: 1, z: 23}), q(440, 80, 180, 100, box(440, 80, 180, 100, 'gets the public\nmembers', 'good', {z: 21}))],
  },
  'base-constructor-call': {
    hook: 'First the parent, then the child.',
    draw: ({q, term}) => [term(20, 77, 370, 96, ['Dog(string n, int a)', '  : {?|Animal(n, a)} { }'], {z: 20}), q(410, 75, 210, 100, box(410, 75, 210, 100, 'base first', 'good', {z: 21}))],
  },
  'private-not-visible': {
    hook: 'Private is private, also from your children.',
    draw: (p) => p.rows([['public', 'Dog can use it', 'info'], ['protected', 'Dog can use it', 'info'], ['private', 'Dog cannot', 'good']], {heads: ['member of Animal', ''], z: 22}),
  },
  'base-virtual-destructor': {
    hook: 'Deleted through the parent? Then virtual.',
    draw: (p) => p.rows([['~Animal()', '~Dog() may not run', 'bad'], ['virtual ~Animal()', '~Dog(), then ~Animal()', 'good', 'b']], {z: 21}),
  },
  'pure-virtual': {
    hook: '= 0 is a hole: the children must fill it.',
    draw: ({q, term}) => [term(20, 95, 370, 60, ['virtual double area() = 0;'], {z: 20}), q(410, 75, 210, 100, box(410, 75, 210, 100, 'no body: the class\nis abstract, children\nmust write it', 'good', {z: 21}))],
  },
  'abstract-no-object': {
    hook: 'You cannot buy "a shape", only a circle.',
    draw: (p) => p.rows([['Shape s;', 'compile error', 'bad'], ['Circle c;', 'works', 'good']], {z: 24}),
  },
  'circle-derived': {
    hook: 'A circle is a shape.',
    draw: ({q}) => [box(220, 25, 200, 65, 'Shape', 'info', {m: 1, z: 23}), arrow(320, 155, 320, 97), box(220, 160, 200, 65, 'Circle', 'gray', {m: 1, z: 23}), q(440, 160, 180, 65, box(440, 160, 180, 65, 'derived class', 'good', {z: 21}))],
  },
  'multiple-inheritance': {
    hook: 'A duck can fly and swim: two parents.',
    draw: ({q}) => [q(60, 25, 520, 65, box(60, 25, 220, 65, 'Flyable', 'good', {m: 1, z: 22}), box(360, 25, 220, 65, 'Swimmable', 'good', {m: 1, z: 22})), arrow(280, 150, 180, 97), arrow(360, 150, 460, 97), box(220, 155, 200, 65, 'Duck', 'info', {m: 1, z: 23})],
  },
  'diamond': {
    hook: 'Two roads to the same grandparent.',
    draw: ({q}) => [q(230, 12, 180, 48, box(230, 12, 180, 48, 'Animal', 'warn', {m: 1, z: 20})), arrow(170, 97, 270, 66), arrow(470, 97, 370, 66), box(60, 100, 200, 48, 'Flyer', 'info', {m: 1, z: 20}), box(380, 100, 200, 48, 'Swimmer', 'info', {m: 1, z: 20}), arrow(270, 186, 180, 153), arrow(370, 186, 460, 153), box(230, 190, 180, 48, 'Duck', 'gray', {m: 1, z: 20}), q(20, 190, 195, 48, box(20, 190, 195, 48, '2 × Animal inside', 'bad', {z: 19}))],
  },
};

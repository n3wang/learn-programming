import {box, arrow} from '../kit.js';

export default {
  'virtual-constructor': {
    hook: 'No virtual constructor? Ask for a clone().',
    draw: ({q, chain}) => [chain([['Shape* p', 'info', 0, {z: 21}], ['p->clone()', 'good', 1, {m: 1, z: 21}], ['the right type', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'virtual-print': {
    hook: '<< knocks, print() opens.',
    draw: ({q, term}) => [term(20, 48, 600, 88, ['ostream& operator<<(ostream& o, const Shape& s)', '{ return {?|s.print(o)}; }'], {z: 20}), q(20, 172, 600, 60, box(20, 172, 600, 60, 'print is virtual', 'good', {z: 21}))],
  },
  'singleton-local-static': {
    hook: 'One, built at the first knock.',
    draw: ({q, term}) => [term(20, 59, 370, 132, ['static Printer& instance() {', '  {?|static Printer p;}', '  return p; }'], {z: 20}), q(410, 75, 210, 100, box(410, 75, 210, 100, 'lazy, one,\nthread-safe', 'good', {z: 21}))],
  },
  'heap-only': {
    hook: 'Nobody may end it from outside, so the stack cannot have it.',
    draw: (p) => p.rows([['Widget w;', 'compile error', 'bad'], ['new Widget', 'works', 'good']], {z: 22, heads: ['~Widget() is private', '']}),
  },
  'no-heap': {
    hook: 'Take the word new away from them.',
    draw: ({q, term}) => [term(20, 65, 600, 54, ['void* operator new(size_t) {?|= delete;}'], {z: 20}), q(20, 172, 600, 60, box(20, 172, 600, 60, 'new Widget → compile error', 'good', {z: 21}))],
  },
  'unique-no-copy': {
    hook: 'Two owners would throw it away twice.',
    draw: ({q}) => [box(20, 40, 150, 60, 'ptr 1', 'info', {z: 21}), box(20, 150, 150, 60, 'copy?', 'gray', {z: 21}), q(175, 40, 445, 170, arrow(178, 70, 293, 110), arrow(178, 180, 293, 140), box(300, 85, 130, 80, 'object', 'warn', {z: 21}), box(450, 80, 170, 90, 'deleted\ntwice', 'bad', {z: 22}))],
  },
  'shared-when': {
    hook: 'The last one out turns off the light.',
    draw: (p) => p.rows([['one owner', 'unique_ptr', 'info'], ['many owners', 'shared_ptr: the last one deletes', 'good']], {m: 0, z: 20, lw: 220}),
  },
  'explicit-bool': {
    hook: 'explicit: only where a yes or no is asked.',
    draw: (p) => p.rows([['if (p)', 'still works', 'info'], ['p1 + p2, int x = p', 'compile error', 'good']], {z: 22}),
  },
};

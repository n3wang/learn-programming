import {t, box, arrow, RED} from '../kit.js';

export default {
  'one-vtable': {
    hook: 'One menu for the restaurant, one pointer per table.',
    draw: ({q}) => [...[0, 1, 2, 3].map((i) => box(20, 18 + i * 55, 190, 46, i === 3 ? '… 1000 Widgets' : `Widget ${i + 1}: vptr`, 'info', {z: 18})), q(215, 18, 405, 212, ...[0, 1, 2, 3].map((i) => arrow(218, 41 + i * 55, 393, 95 + i * 18)), box(400, 75, 200, 100, '1 vtable', 'good', {z: 26}))],
  },
  'profile-hot-spot': {
    hook: 'Do not guess. Measure.',
    draw: ({q, chain}) => [chain([['slow', 'warn', 0, {z: 21}], ['profiler', 'good', 1, {z: 21}], ['the hot\n20%', 'info', 1, {z: 21}], ['fix it', 'gray', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'copy-on-write': {
    hook: 'Share until somebody writes.',
    draw: ({q, chain}) => [chain([['b = a', 'info', 0, {m: 1, z: 21}], ['shared,\nno copy', 'gray', 0, {z: 21}], ['b[0]\n= \'j\'', 'warn', 0, {m: 1, z: 21}], ['copy now', 'good', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'lazy: work only when needed', 'good', {z: 21}))],
  },
  'amortize': {
    hook: 'Buy a big bag now, shop less later.',
    draw: (p) => p.rows([['copy-on-write', 'later: lazy', 'info', ''], ['cache, vector × 2', 'earlier: amortize,\nover-eager', 'good']], {m: 0, z: 21}),
  },
  'temporary-string': {
    hook: 'The literal gets a string for one call.',
    draw: ({q, chain}) => [chain([['"abc"', 'info', 0, {m: 1, z: 21}], ['temporary\nstring', 'warn', 1, {z: 21}], ['f(const\nstring&)', 'gray', 0, {m: 1, z: 21}], ['destroyed', 'gray', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'return-in-place': {
    hook: 'Build it where it will live.',
    draw: (p) => p.rows([['Rational r; … return r;', 'usually no copy', 'warn'], ['return new …', 'who deletes it?', 'bad'], ['return Rational(n, d);', 'never a copy (C++17)', 'good', 'b']], {z: 19, lw: 320}),
  },
  'plus-from-plus-equals': {
    hook: '+ borrows the work of +=.',
    draw: ({q, term}) => [term(20, 31, 600, 122, ['T& operator+=(const T& b);  {d|// member}', '{?|T operator+(T a, const T& b)}', '{?|{ return a += b; }}'], {z: 20}), q(20, 172, 600, 60, box(20, 172, 600, 60, 'the logic lives in one place', 'good', {z: 21}))],
  },
  'first-virtual': {
    hook: 'The first virtual costs a pointer per object.',
    draw: ({q}) => [t(165, 38, 'before', {b: 1, z: 20}), t(475, 38, 'after "virtual"', {b: 1, z: 20}), box(60, 60, 210, 70, 'int x', 'info', {m: 1, z: 22}), box(370, 60, 210, 70, 'int x', 'info', {m: 1, z: 22}), q(370, 135, 210, 70, box(370, 135, 210, 70, 'hidden vptr', 'good', {z: 22}))],
  },
  'virtual-clone': {
    hook: 'Ask the shape to copy itself: it knows what it is.',
    draw: ({q, chain}) => [chain([['unique_ptr\n<Shape>', 'info', 0, {m: 1, z: 21}], ['p->clone()', 'good', 1, {m: 1, z: 21}], ['a real Circle\nor Square', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'local-static': {
    hook: 'The local static wakes up at the first knock.',
    draw: (p) => p.rows([['program starts', 'nothing yet', 'gray'], ['1st instance()', 'l is built', 'good'], ['2nd instance()', 'the same l', 'info']], {z: 21}),
  },
  'private-destructor': {
    hook: 'Nobody may end it from outside, so the stack cannot have it.',
    draw: (p) => p.rows([['Widget w;', 'compile error:\nwho destroys it?', 'bad'], ['new Widget', 'works', 'good'], ['p->destroy()', 'the member may do it', 'info']], {z: 20}),
  },
  'unique-ptr-copy': {
    hook: 'One owner. Give it away, or keep it.',
    draw: (p) => p.rows([['unique_ptr<T> b = a;', 'compile error', 'bad'], ['b = std::move(a);', 'a is now empty', 'good', 'b']], {z: 22}),
  },
  'shared-cycle': {
    hook: 'Two people holding each other\'s hand never leave.',
    draw: ({q}) => [box(60, 60, 160, 80, 'A', 'info', {z: 28}), box(420, 60, 160, 80, 'B', 'info', {z: 28}), arrow(225, 82, 413, 82), arrow(415, 118, 227, 118), q(230, 145, 180, 34, t(320, 170, 'count stays 1', {b: 1, z: 19, c: RED})), q(60, 185, 250, 45, box(60, 185, 250, 45, 'leak', 'bad', {z: 22})), q(330, 185, 250, 45, box(330, 185, 250, 45, 'one link: weak_ptr', 'good', {z: 20}))],
  },
};

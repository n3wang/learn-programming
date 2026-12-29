import {t, box, arrow, RED, GREEN} from '../kit.js';

export default {
  'reference-vs-pointer': {
    hook: 'A reference is a nickname for life.',
    draw: (p) => p.rows([['T* p', 'may be null, may move', 'warn'], ['T& r = x', 'always x, never null', 'good']], {z: 22}),
  },
  'subscript-reference': {
    hook: '[] hands you the real slot.',
    draw: (p) => p.rows([['T* operator[]', '*v[i] = x (ugly)', 'warn'], ['T& operator[]', 'v[i] = x', 'good', 'b']], {z: 21, rm: 1}),
  },
  'const-cast': {
    hook: 'const_cast takes off the const label.',
    draw: (p) => p.rows([['static_cast', 'normal conversions', 'gray'], ['dynamic_cast', 'checks the real type', 'gray'], ['reinterpret_cast', 'raw bits', 'gray'], ['const_cast', 'removes const', 'good', 'b']], {z: 19}),
  },
  'dynamic-cast-null': {
    hook: 'Wrong guess? You get nullptr.',
    draw: (p) => p.rows([['it is a Circle', 'a Circle*', 'info'], ['it is a Square', 'nullptr', 'good']], {heads: ['dynamic_cast<Circle*>(p)', 'result'], m: 0, z: 22}),
  },
  'reinterpret-cast': {
    hook: 'Reading a word as if it were a number.',
    draw: ({q, chain}) => [chain([['function\npointer', 'info', 0, {z: 21}], ['reinterpret\n_cast', 'gray', 0, {m: 1, z: 21}], ['int: the\nraw bits', 'bad', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'other machine, other result', 'bad', {z: 21}))],
  },
  'array-of-derived': {
    hook: 'The step is one Base long, but the objects are longer.',
    draw: ({q}) => [...[0, 1, 2].map((i) => box(50 + i * 180, 60, 172, 60, `Derived ${i}`, i % 2 ? 'info' : 'gray', {z: 20})), t(50, 38, 'arr[i], arr is a Base*', {a: 'start', m: 1, b: 1, z: 19}), q(20, 125, 600, 100, ...[0, 1, 2].map((i) => arrow(55 + i * 115, 160, 55 + i * 115, 125, i ? RED : GREEN)), box(60, 170, 520, 50, 'lands inside objects: undefined behavior', 'bad', {z: 20}))],
  },
  'no-default-constructor': {
    hook: 'No id, no person.',
    draw: (p) => p.rows([['Person p;', 'half an object', 'bad'], ['Person p(4711);', 'always complete', 'good', 'b']], {z: 23}),
  },
};

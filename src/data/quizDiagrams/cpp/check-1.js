import {t, box, arrow, RED} from '../kit.js';

export default {
  'array-step': {
    hook: 'The step is one Base long, but the objects are longer.',
    draw: ({q}) => [...[0, 1, 2].map((i) => box(50 + i * 180, 90, 172, 60, `Derived ${i}: 12 bytes`, i % 2 ? 'info' : 'gray', {z: 17})), t(50, 40, 'Base* b;  b[1] = 8 bytes further', {a: 'start', m: 1, b: 1, z: 20}), arrow(55, 185, 55, 155), t(55, 208, 'b[0]', {m: 1, z: 18}), q(100, 155, 520, 70, arrow(170, 190, 170, 155, RED), t(170, 213, 'b[1]', {m: 1, b: 1, z: 19, c: RED}), t(400, 200, 'inside the first object: garbage', {b: 1, z: 19, c: RED}))],
  },
  'unwind-order': {
    hook: 'Going out: last in, first out. The nurse comes after.',
    draw: ({q, chain}) => [chain([['parse()\nthrows', 'bad', 0, {z: 21}], ['buffer', 'info', 1, {z: 21}], ['lock', 'info', 1, {z: 21}], ['File f\ncloses', 'good', 1, {z: 21}], ['handler', 'gray', 1, {z: 21}]], {y: 87, h: 80, gap: 26})],
  },
  'may-be-nothing': {
    hook: 'A reference must point at something. A pointer may say "nothing".',
    draw: (p) => p.rows([['T&', 'must always\nbe an object', 'bad'], ['T* or std::optional<T>', 'can be empty', 'good', 'b']], {z: 21}),
  },
  'reference-assign': {
    hook: 'A reference is glued on: = changes the thing, not the glue.',
    draw: ({q, term}) => [term(20, 77, 370, 96, ['int& r = a;', 'r = b;'], {z: 20}), q(410, 25, 210, 93, box(410, 25, 210, 93, 'a gets the\nvalue of b', 'good', {z: 21})), q(410, 132, 210, 93, box(410, 132, 210, 93, 'r is still a', 'info', {z: 21}))],
  },
  'checked-cast': {
    hook: 'dynamic asks "who are you?" at run time.',
    draw: (p) => p.rows([['static_cast', 'trusts you', 'warn'], ['const_cast', 'only removes const', 'gray'], ['reinterpret_cast', 'raw bits', 'bad'], ['dynamic_cast', 'checks the real type', 'good', 'b']], {m: 1, z: 19}),
  },
  'array-polymorphic': {
    hook: 'An array of objects cannot pretend.',
    draw: ({q, chain}) => [t(320, 38, 'void f(const Base* arr, int n)', {b: 1, z: 21, w: 600, m: 1}), chain([['Derived array', 'info', 0, {z: 21}], ['arr[i] steps\nsizeof(Base)', 'gray', 0, {z: 21}], ['wrong address', 'bad', 1, {z: 21}]], {y: 70, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'store pointers instead', 'good', {z: 21}))],
  },
  'implicit-array-int': {
    hook: 'One lonely argument is a secret door. Lock it: explicit.',
    draw: ({q, chain}) => [chain([['a == 5', 'info', 0, {m: 1, z: 21}], ['a == Array(5)', 'warn', 1, {m: 1, z: 21}], ['compiles!', 'bad', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'explicit Array(int size);', 'good', {m: 1, z: 21}))],
  },
  'postfix-copy': {
    hook: 'x++ must remember the old one: a copy.',
    draw: (p) => p.rows([['++x', 'add, return x', 'good'], ['x++', 'copy, add,\nreturn the copy', 'warn']], {z: 23}),
  },
  'overload-or': {
    hook: 'Your own || always asks both.',
    draw: (p) => p.rows([['a || b (built in)', 'a true: b is skipped', 'info', ''], ['your operator||', 'both always run', 'bad']], {z: 22}),
  },
  'placement-new': {
    hook: 'The plot is already there: just build on it.',
    draw: (p) => p.rows([['new T', 'memory + constructor', 'gray', ''], ['operator new(n)', 'memory only', 'gray'], ['new (buffer) T', 'constructor only', 'good', 'b']], {z: 21}),
  },
  'raw-pointer-leak': {
    hook: 'The road to delete is blocked by the accident.',
    draw: ({q, term}) => [term(20, 59, 370, 132, ['Widget* w = new Widget;', 'use(w);     {r|// throws}', 'delete w;'], {z: 20}), q(410, 25, 210, 93, box(410, 25, 210, 93, 'delete never\nruns: leak', 'bad', {z: 21})), q(410, 132, 210, 93, box(410, 132, 210, 93, 'unique_ptr', 'good', {z: 21}))],
  },
  'partial-constructor': {
    hook: 'Only what was finished is taken down again.',
    draw: ({q, chain}) => [chain([['member a: ready', 'info', 0, {z: 21}], ['throws', 'bad', 0, {z: 21}], ['member b:\nnot yet', 'gray', 0, {z: 21}]], {y: 52, h: 80}), q(20, 172, 290, 60, box(20, 172, 290, 60, 'a is destroyed', 'good', {z: 21})), q(330, 172, 290, 60, box(330, 172, 290, 60, '~Class() does not run', 'bad', {z: 21}))],
  },
  'destructor-swallow': {
    hook: 'A destructor never shouts.',
    draw: ({q, term}) => [term(20, 41, 370, 168, ['~Conn() {', '  {?|try { close(); }}', '  {?|catch (...) { log(); }}', '}'], {z: 20}), q(410, 75, 210, 100, box(410, 75, 210, 100, 'swallow it here', 'good', {z: 21}))],
  },
  'slicing-catch': {
    hook: 'Catch by value and you keep only half.',
    draw: ({q, chain}) => [chain([['runtime_error\n"disk full"', 'info', 0, {m: 1, z: 21}], ['catch\n(exception e)', 'gray', 0, {z: 21}], ['"std::exception"', 'bad', 1, {m: 1, z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'catch (const exception& e)', 'good', {m: 1, z: 21}))],
  },
  'handler-order': {
    hook: 'First match wins, so the special one goes first.',
    draw: ({q, term}) => [term(20, 48, 600, 88, ['catch (const exception&)     {?|// this one runs}', 'catch (const runtime_error&) {?|// never}'], {z: 20}), q(20, 172, 600, 60, box(20, 172, 600, 60, 'first match wins: put the derived one first', 'good', {z: 21}))],
  },
  'noexcept-move': {
    hook: 'vector moves house only if nothing can break.',
    draw: (p) => p.rows([['T(T&&) noexcept', 'vector moves', 'good'], ['T(T&&)', 'vector copies,\nto be safe', 'warn']], {heads: ['the vector grows', ''], z: 22}),
  },
};

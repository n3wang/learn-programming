import {t, box, line, arrow, curve, cross, tick, dot, person, disk, folder, lock, INK, GRAY, RED, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  'function-alias': {
    hook: 'No brackets = the function itself. Now it has two names.',
    draw: ({q}) => [box(30, 35, 180, 65, 'factorial', 'info', {m: 1, z: 22}), box(30, 150, 180, 65, 'fact', 'info', {m: 1, z: 22}), q(215, 40, 405, 170, arrow(215, 68, 363, 110), arrow(215, 182, 363, 140), box(370, 85, 250, 80, 'one function object', 'good', {z: 21}))],
  },
  'function-as-argument': {
    hook: 'A function is a thing. You can hand it over like a number.',
    draw: ({q}) => [q(30, 35, 230, 70, box(30, 35, 230, 70, 'factorial\n= an object', 'good', {z: 20})), box(30, 145, 230, 70, 'range(6)', 'info', {m: 1, z: 21}), arrow(265, 70, 353, 110), arrow(265, 180, 353, 140), box(360, 85, 250, 80, 'map( • , • )', 'gray', {m: 1, z: 23})],
  },
  'sorted-key-len': {
    hook: 'key asks every item one question, then sorts by the answers.',
    draw: ({q}) => [box(20, 30, 600, 60, "'banana'   'fig'   'apple'", 'info', {m: 1, z: 22}), t(320, 122, 'key=len', {m: 1, b: 1, z: 20}), q(20, 140, 600, 85, box(20, 140, 600, 85, "'fig' 3    'apple' 5    'banana' 6", 'good', {m: 1, z: 22}))],
  },
  'sorted-key-reverse': {
    hook: 'key looks in a mirror, but the fruit keeps its face.',
    draw: (p) => p.rows([['ananab', "'banana'", 'good'], ['elppa', "'apple'", 'good'], ['gif', "'fig'", 'good']], {rm: 1, heads: ['sorted by this (hidden)', 'the list contains'], z: 22}),
  },
  'reduce-sum': {
    hook: 'Adding up? Python already has a word for it.',
    draw: (p) => p.rows([['reduce(add, items)', 'works, hard to read', 'gray', ''], ['sum(items)', 'the same, clear', 'good', 'b']]),
  },
  'all-any-empty': {
    hook: 'Empty class: "all did homework" is true, "anyone here" is not.',
    draw: (p) => p.rows([['all([])', 'True', 'good'], ['any([])', 'False', 'bad']], {z: 28, rm: 1}),
  },
  'lambda-body': {
    hook: 'lambda has room for one expression. No more.',
    draw: (p) => p.rows([['lambda x: x * 2', 'one expression: ok', 'good'], ['lambda x: y = x', 'SyntaxError', 'bad'], ['lambda x: while …', 'SyntaxError', 'bad']]),
  },
  'lambda-sugar': {
    hook: 'Two spellings, the same function object.',
    draw: ({q}) => [box(20, 30, 280, 75, 'lambda w: w[::-1]', 'info', {m: 1, z: 20}), box(20, 145, 280, 75, 'def f(w):\n    return w[::-1]', 'info', {m: 1, z: 19}), arrow(305, 68, 373, 110), arrow(305, 182, 373, 140), q(380, 75, 240, 100, box(380, 75, 240, 100, 'a function object\nboth times', 'good', {z: 21}))],
  },
  'call-class': {
    hook: '__new__ builds the house, __init__ furnishes it.',
    draw: ({q}) => [box(20, 85, 140, 80, 'MyClass()', 'info', {m: 1, z: 20}), arrow(165, 125, 183, 125), q(190, 85, 430, 80, box(190, 85, 130, 80, '__new__', 'good', {m: 1, z: 20}), arrow(325, 125, 338, 125), box(345, 85, 130, 80, '__init__', 'good', {m: 1, z: 20}), arrow(480, 125, 493, 125), box(500, 85, 120, 80, 'instance', 'warn', {z: 20}))],
  },
  'callable-check': {
    hook: 'Can I call it? Ask callable().',
    draw: ({q}) => [...['function', 'class', 'instance with __call__', 'method'].map((s, i) => box(20, 20 + i * 54, 260, 46, s, 'gray', {z: 19})), arrow(288, 125, 343, 125), q(350, 80, 270, 90, box(350, 80, 270, 90, 'callable(obj)\nTrue', 'good', {m: 1, z: 22}))],
  },
  'dunder-call': {
    hook: '__call__ puts a start button on every instance.',
    draw: (p) => p.rows([['bingo = BingoCage()', 'makes an instance', 'gray', ''], ['bingo()', 'runs __call__\non the instance', 'good']]),
  },
  'call-with-state': {
    hook: 'A function forgets. An instance remembers.',
    draw: ({q}) => [t(20, 40, 'bingo()  bingo()  bingo()', {m: 1, b: 1, z: 20, a: 'start'}), ...[['[3, 1, 2]'], ['[3, 1]'], ['[3]']].flatMap(([s], i) => [q(20 + i * 208, 60, 184, 80, box(20 + i * 208, 60, 184, 80, s, 'good', {m: 1, z: 22})), i < 2 ? arrow(207 + i * 208, 100, 224 + i * 208, 100) : '']), q(20, 165, 600, 55, box(20, 165, 600, 55, 'self._items is kept between the calls', 'info', {z: 21}))],
  },
  'keyword-only': {
    hook: 'After the star: say its name.',
    draw: (p) => p.rows([['f(1, 2)', 'TypeError', 'bad'], ['f(1, b=2)', '(1, 2)', 'good', 'b']], {heads: ['def f(a, *, b)', 'result'], z: 24, rm: 1}),
  },
  'positional-only': {
    hook: 'Before the slash: no names allowed.',
    draw: (p) => p.rows([['divmod(10, 4)', '(2, 2)', 'good', ''], ['divmod(a=10, b=4)', 'TypeError', 'bad']], {heads: ['def divmod(a, b, /)', 'result'], z: 22, rm: 1}),
  },
  'itemgetter': {
    hook: 'itemgetter(1) = a little hand that grabs [1]. Counting starts at 0.',
    draw: ({q, cells}) => [cells(["'JP'", "'Tokyo'", '36.9'], {y: 55, h: 70, hit: [1]}), t(320, 160, 'itemgetter(1)(row)', {m: 1, b: 1, z: 20}), q(210, 175, 220, 55, box(210, 175, 220, 55, "'Tokyo'", 'good', {m: 1, z: 23}))],
  },
  'attrgetter-dotted': {
    hook: 'The dot goes one room further.',
    draw: ({q}) => [box(20, 85, 150, 80, 'city', 'info', {m: 1, z: 22}), arrow(175, 125, 243, 125), q(250, 85, 370, 80, box(250, 85, 150, 80, '.coord', 'info', {m: 1, z: 22}), arrow(405, 125, 463, 125), box(470, 85, 150, 80, '.lat\n35.7', 'good', {m: 1, z: 22})), t(320, 45, "attrgetter('coord.lat')(city)", {m: 1, b: 1, z: 20})],
  },
  'partial-returns': {
    hook: 'partial fills in one blank and gives you the form back.',
    draw: ({q}) => [box(20, 85, 180, 80, 'mul( _ , _ )', 'info', {m: 1, z: 22}), arrow(205, 125, 303, 125), t(254, 112, 'partial', {m: 1, b: 1, z: 16}), q(310, 60, 310, 130, box(310, 60, 310, 130, 'new callable\nmul( 3 , _ )', 'good', {m: 1, z: 24}))],
  },
  'partial-with-map': {
    hook: 'map brings one item. partial makes a function that needs one.',
    draw: (p) => p.rows([['map(mul, range(1, 6))', 'TypeError: mul\nneeds 2 arguments', 'bad'], ['map(partial(mul, 3),\n    range(1, 6))', '3 6 9 12 15', 'good', '']]),
  },
};

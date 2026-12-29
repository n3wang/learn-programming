import {t, box, line, arrow, curve, cross, tick, dot, person, disk, folder, lock, INK, GRAY, RED, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  'unannotated-any': {
    hook: 'No hints? The checker shrugs: Any.',
    draw: (p) => p.rows([['def f(x):', 'x is Any: silent', 'good'], ['def f(x: int):', 'x is checked', 'gray', '']]),
  },
  'hint-runtime': {
    hook: 'Python never reads the sign. It just drives.',
    draw: (p) => p.rows([['mypy', 'error: str is not int', 'bad', 'b'], ['python', 'body runs normally', 'good']], {heads: ['f("oops")  with x: int', 'result'], z: 21}),
  },
  'duck-typing-when': {
    hook: 'You learn if it quacks when you ask it to quack.',
    draw: ({q}) => [box(20, 85, 160, 80, 'write code', 'gray', {z: 20}), arrow(185, 125, 223, 125), box(230, 85, 160, 80, 'pass obj', 'gray', {z: 20}), arrow(395, 125, 433, 125), box(440, 85, 180, 80, 'obj.quack()', 'info', {m: 1, z: 20}), q(400, 180, 230, 50, t(530, 212, 'checked only here', {c: GREEN, b: 1, z: 19}))],
  },
  'mypy-bird': {
    hook: 'Mypy reads the label on the box, not what is inside.',
    draw: ({q}) => [box(20, 40, 270, 75, 'birdie: Bird', 'info', {m: 1, z: 22}), arrow(295, 77, 343, 77), q(350, 40, 270, 75, box(350, 40, 270, 75, 'mypy: Bird has\nno .quack: error', 'bad', {z: 20})), box(20, 145, 270, 75, 'really a Duck', 'gray', {z: 22}), arrow(295, 182, 343, 182), box(350, 145, 270, 75, 'Python: quack!', 'good', {z: 21})],
  },
  'any-meaning': {
    hook: 'Any = the joker. It fits everywhere, checks nothing.',
    draw: (p) => p.rows([['x = 5,  "hi",  None', 'all accepted', 'good'], ['x * 2,  x.foo()', 'all accepted', 'good']], {heads: ['x: Any', 'type checker'], z: 22}),
  },
  'object-vs-any': {
    hook: 'object takes everyone in, but can do almost nothing.',
    draw: (p) => p.rows([['x: Any     x * 2', 'ok', 'gray', ''], ['x: object  x * 2', 'error: object has\nno __mul__', 'bad']]),
  },
  'optional-param': {
    hook: 'Optional says "None is allowed". = None says "you may skip it".',
    draw: ({q}) => [box(30, 25, 580, 75, 'plural: Optional[str] = None', 'dark', {m: 1, z: 28}), arrow(300, 145, 300, 107, BLUE), arrow(530, 145, 530, 107, GREEN), q(90, 150, 310, 70, box(90, 150, 310, 70, 'type: str or None', 'info', {z: 21})), q(420, 150, 200, 70, box(420, 150, 200, 70, 'may be left out', 'good', {z: 20}))],
  },
  'union-return': {
    hook: 'Return a mystery box, and every caller must open it first.',
    draw: ({q}) => [box(20, 85, 190, 80, 'f() -> \nUnion[str, float]', 'warn', {m: 1, z: 17}), arrow(215, 125, 253, 125), q(260, 85, 170, 80, box(260, 85, 170, 80, 'isinstance?\nevery caller', 'bad', {z: 20})), arrow(435, 110, 473, 70), arrow(435, 140, 473, 180), box(480, 35, 140, 65, 'use as str', 'gray', {z: 19}), box(480, 150, 140, 65, 'use as float', 'gray', {z: 19})],
  },
  'bare-list': {
    hook: 'Nothing in the brackets = anything in the list.',
    draw: ({q}) => [box(30, 85, 200, 80, 'list', 'info', {m: 1, z: 26}), q(240, 85, 160, 80, t(320, 140, '=', {b: 1, z: 48, c: GREEN})), box(410, 85, 200, 80, 'list[Any]', 'info', {m: 1, z: 24})],
  },
  'annotate-empty-dict': {
    hook: 'An empty box needs a label.',
    draw: (p) => p.rows([['index = {"a": {"b"}}', 'checker can work it out', 'gray', ''], ['index = {}', 'dict of what?\nneeds a hint', 'warn']]),
  },
  'mapping-param': {
    hook: 'Ask for less, accept more.',
    draw: (p) => p.rows([['x: dict[str, int]', 'dict yes,\nUserDict no', 'gray'], ['x: Mapping[str, int]', 'dict yes,\nUserDict yes', 'good']], {heads: ['parameter', 'accepts']}),
  },
  'tuple-ellipsis': {
    hook: 'Three dots = and so on, all the same type.',
    draw: (p) => p.rows([['(1, 2)', 'fits', 'good'], ['(1, 2, 3, 4, 5)', 'fits', 'good'], ['(1, "a")', 'no: mixed types', 'bad']], {heads: ['value', 'tuple[int, ...]']}),
  },
  'namedtuple-consistent': {
    hook: 'A Coordinate is a tuple. A tuple is not a Coordinate.',
    draw: (p) => p.rows([['pass a Coordinate where\ntuple[float, float] is asked', 'accepted', 'good'], ['pass a plain tuple where\nCoordinate is asked', 'rejected', 'bad']], {m: 0, lw: 330}),
  },
  'typevar-first': {
    hook: 'T in = T out.',
    draw: ({q}) => [t(320, 45, 'def first(seq: Sequence[T]) -> T', {m: 1, b: 1, z: 22}), box(20, 90, 170, 80, '"hello"', 'info', {m: 1, z: 23}), arrow(195, 130, 233, 130), q(240, 90, 160, 80, box(240, 90, 160, 80, 'T = str', 'warn', {m: 1, z: 23})), arrow(405, 130, 443, 130), q(450, 90, 170, 80, box(450, 90, 170, 80, 'returns str', 'good', {z: 22}))],
  },
  'typevar-restricted-bound': {
    hook: 'Restricted: a guest list. Bound: a dress code.',
    draw: ({q}) => [t(160, 40, "TypeVar('N', float,", {m: 1, z: 17}), t(160, 62, 'Decimal, Fraction)', {m: 1, z: 17}), t(480, 40, "TypeVar('H',", {m: 1, z: 17}), t(480, 62, 'bound=Hashable)', {m: 1, z: 17}), q(20, 85, 280, 140, box(20, 85, 280, 140, 'closed list:\nonly these 3', 'info', {z: 23})), q(340, 85, 280, 140, box(340, 85, 280, 140, 'open: anything\nHashable', 'good', {z: 23}))],
  },
  'protocol-structural': {
    hook: 'Have the right methods and you are in. No sign-up.',
    draw: ({q}) => [box(20, 60, 230, 130, 'Protocol asks for\n\n__lt__', 'info', {z: 21}), box(390, 60, 230, 130, 'your class has\n\n__lt__', 'gray', {z: 21}), q(262, 90, 116, 70, box(262, 90, 116, 70, 'match', 'good', {z: 22}))],
  },
  'runtime-checkable': {
    hook: 'The decorator unlocks isinstance.',
    draw: (p) => p.rows([['plain Protocol', 'isinstance: TypeError', 'bad'], ['@runtime_checkable', 'isinstance: checks that\nthe methods exist', 'good']]),
  },
  'callable-hint': {
    hook: 'What goes in, in brackets. What comes out, last.',
    draw: ({q}) => [box(60, 25, 520, 80, 'Callable[ [int, int], int ]', 'dark', {m: 1, z: 28}), arrow(385, 145, 385, 112, BLUE), arrow(530, 145, 530, 112, GREEN), q(230, 150, 220, 70, box(230, 150, 220, 70, 'takes two ints', 'info', {z: 21})), q(465, 150, 155, 70, box(465, 150, 155, 70, 'returns int', 'good', {z: 21}))],
  },
  'noreturn': {
    hook: 'NoReturn: the door only opens outward.',
    draw: (p) => p.rows([['-> None', 'comes back, with None', 'gray', ''], ['-> NoReturn', 'never comes back:\nit raises or exits', 'good']]),
  },
  'star-args-type': {
    hook: 'The hint is for one item. The star packs them in a tuple.',
    draw: ({q}) => [t(320, 45, '*content: str', {m: 1, b: 1, z: 26}), ...["'a'", "'b'", "'c'"].map((s, i) => box(20 + i * 85, 95, 76, 70, s, 'info', {m: 1, z: 22})), arrow(280, 130, 323, 130), q(330, 85, 290, 90, box(330, 85, 290, 90, "tuple[str, ...]\n('a', 'b', 'c')", 'good', {m: 1, z: 21}))],
  },
};

import {t, box, line, arrow, curve, cross, tick, dot, person, disk, folder, lock, INK, GRAY, RED, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  'namedtuple-kind': {
    hook: 'namedtuple = a tuple with name tags. Still carved in stone.',
    draw: (p) => p.rows([['p[0]   p.x', 'both work', 'good', 'b'], ['isinstance(p, tuple)', 'True', 'good'], ['p.x = 5', 'AttributeError', 'bad']]),
  },
  'dataclass-mutable': {
    hook: 'Not frozen? Then you can change it.',
    draw: (p) => p.rows([['@dataclass', 'p.x = 5  works:\nmutable', 'good'], ['@dataclass(\n  frozen=True)', 'p.x = 5  raises', 'gray']]),
  },
  'hints-not-enforced': {
    hook: 'Hints are road signs, not barriers.',
    draw: (p) => p.rows([['mypy reads\nPair("x")', 'error: expected int', 'bad'], ['Python runs\nPair("x")', "Pair(a='x')\nno complaint", 'good']], {heads: ['class Pair:  a: int', 'result']}),
  },
  'namedtuple-default': {
    hook: '= value on a field: used when you say nothing.',
    draw: ({q, term}) => [term(20, 30, 290, 180, ['class P(NamedTuple):', '    x: int', '    y: int {y|= 0}'], {z: 19}), arrow(315, 120, 353, 120), q(360, 30, 260, 180, box(360, 30, 260, 180, 'P(3)\n\nP(x=3, y=0)\ndefault used', 'good', {m: 1, z: 20}))],
  },
  'mutable-default-field': {
    hook: 'One list for everyone? Dataclass refuses. Use a factory.',
    draw: (p) => p.rows([['guests: list = []', 'ValueError', 'bad'], ['field(\n default_factory=list)', 'a new list for\neach instance', 'good', 'b']]),
  },
  'frozen-meaning': {
    hook: 'The door is locked. The fridge inside is not.',
    draw: (p) => p.rows([['p.x = 5', 'FrozenInstanceError', 'bad'], ['p.items.append(5)', 'still works:\nnot a deep freeze', 'warn', 'b']], {heads: ['frozen=True', 'result']}),
  },
  'case-float-bug': {
    hook: 'No brackets: it is just a new name, and it takes anything.',
    draw: (p) => p.rows([['case float:', 'takes everything,\nnames it float', 'bad'], ['case float():', 'only floats', 'good', 'b']]),
  },
  'data-class-smell': {
    hook: 'If others always dig in its pockets, give it its own hands.',
    draw: ({q}) => [...['module A', 'module B', 'module C'].map((s, i) => box(20, 25 + i * 70, 130, 56, s, 'gray', {z: 18})), ...[53, 123, 193].map((y) => arrow(155, y, 213, 123 + (y - 123) / 3, RED)), box(220, 85, 150, 80, 'only fields\nx, y, z', 'warn', {z: 20}), arrow(376, 125, 423, 125), q(430, 60, 190, 130, box(430, 60, 190, 130, 'smell: move the\nbehavior into\nthe class', 'good', {z: 19}))],
  },
  'class-attr-or-field': {
    hook: 'Hint = field. No hint, or ClassVar = stays on the class.',
    draw: (p) => p.rows([['repeat: int', 'field', 'info'], ['repeat: int = 99', 'field', 'info'], ['repeat = 99', 'class attribute', 'good'], ['repeat: ClassVar[int] = 99', 'class attribute', 'good']], {lw: 340, z: 19}),
  },
  'dataclass-needs-hints': {
    hook: 'No annotation, no field.',
    draw: (p) => p.rows([['x: float', 'seen: becomes a field', 'good'], ['x = 0.0', 'not seen as a field', 'bad']], {heads: ['in the class body', 'what @dataclass does']}),
  },
  'field-with-default': {
    hook: 'Hint makes it a field, = gives the default.',
    draw: ({q}) => [box(110, 25, 420, 75, 'repeat : int = 99', 'dark', {m: 1, z: 32}), arrow(320, 145, 320, 107, BLUE), arrow(470, 145, 470, 107, GREEN), q(120, 150, 250, 70, box(120, 150, 250, 70, 'hint: instance field', 'info', {z: 20})), q(390, 150, 210, 70, box(390, 150, 210, 70, 'default value', 'good', {z: 20}))],
  },
};

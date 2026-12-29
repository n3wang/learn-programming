import {t, box, arrow, RED} from '../kit.js';

export default {
  'final-array': {
    hook: 'final locks the drawer, not the socks inside.',
    draw: (p) => p.rows([['VALUES = other;', 'compile error', 'gray'], ['VALUES[0] = evil;', 'works!', 'bad']], {heads: ['public static final Thing[] VALUES', ''], z: 22}),
  },
  'immutable-rules': {
    hook: 'Everything locked: class, fields, no setters.',
    draw: (p) => p.rows([['no mutators', 'rule', 'gray'], ['final class', 'rule', 'gray'], ['private final fields', 'rule', 'gray'], ['public no-arg constructor', 'not a rule', 'bad']], {m: 0, z: 19}),
  },
  'addall-double-count': {
    hook: 'The parent calls add behind your back.',
    draw: ({q, chain}) => [chain([['addAll(3)', 'info', 0, {m: 1, z: 21}], ['count + 3', 'gray', 0, {z: 21}], ['add × 3', 'warn', 1, {m: 1, z: 21}], ['count + 3', 'gray', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, '3 + 3 = 6', 'bad', {z: 21}))],
  },
  'constructor-no-override': {
    hook: 'Do not ask the child to work before it is born.',
    draw: ({q, chain}) => [chain([['parent\nconstructor', 'info', 0, {z: 21}], ['calls hook()', 'gray', 0, {z: 21}], ['child\'s hook runs:\nfields still empty', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'interface-over-abstract': {
    hook: 'One mother, many jobs.',
    draw: (p) => p.rows([['extends', 'only one class', 'bad'], ['implements', 'as many as you like', 'good']], {z: 23}),
  },
  'constant-interface': {
    hook: 'An interface is a job, not a cupboard.',
    draw: ({q, term}) => [term(20, 59, 370, 132, ['interface Physics {', '  double AVOGADRO = 6.022e23;', '}'], {z: 20}), q(410, 25, 210, 93, box(410, 25, 210, 93, 'anti-pattern', 'bad', {z: 21})), q(410, 132, 210, 93, box(410, 132, 210, 93, 'utility class\nor enum', 'good', {z: 21}))],
  },
  'static-member-class': {
    hook: 'Not static? Then the child holds the parent\'s hand forever.',
    draw: ({q}) => [box(20, 40, 180, 70, 'inner object', 'info', {z: 21}), box(440, 40, 180, 70, 'outer object', 'gray', {z: 21}), q(205, 40, 230, 70, arrow(210, 75, 432, 75, RED), t(320, 62, 'hidden reference', {b: 1, z: 17, c: RED})), q(60, 150, 520, 65, box(60, 150, 520, 65, 'costs memory, can leak: make it static', 'bad', {z: 21}))],
  },
  'raw-type': {
    hook: 'A raw list takes anything, and explodes later.',
    draw: ({q, term}) => [term(20, 59, 370, 132, ['List list = new ArrayList();', 'list.add("oops");', 'Integer i = (Integer) list.get(0);'], {z: 20}), q(410, 75, 210, 100, box(410, 75, 210, 100, 'compiles, then a\nClassCastException\nfar away', 'bad', {z: 21}))],
  },
  'arrays-vs-lists': {
    hook: 'Lists complain early, arrays complain late.',
    draw: (p) => p.rows([['Object[] a = new Long[1]', 'compiles, fails at runtime', 'bad'], ['List<Object> l =\n  new ArrayList<Long>()', 'fails at compile time', 'good']], {z: 19}),
  },
  'suppress-warnings': {
    hook: 'Prove it, put it on the smallest place, say why.',
    draw: (p) => p.rows([['on the whole class', 'hides real problems', 'bad'], ['on one variable + a comment', 'proven safe', 'good', 'b']], {m: 0, z: 21}),
  },
  'pecs-read': {
    hook: 'PECS: Producer Extends, Consumer Super.',
    draw: (p) => p.rows([['? extends E', 'you read from it: producer', 'good', 'l'], ['? super E', 'you write into it: consumer', 'info', 'l']], {z: 22}),
  },
  'return-wildcard': {
    hook: 'Do not hand your question mark to the caller.',
    draw: ({q, chain}) => [chain([['List<?> get()', 'info', 0, {m: 1, z: 21}], ['List<?> x\n= get();', 'warn', 1, {z: 21}], ['the caller is stuck\nwith a wildcard', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'safe-varargs': {
    hook: 'Look, but do not store and do not share.',
    draw: (p) => p.rows([['store into the array', 'not safe', 'bad'], ['hand the array out', 'not safe', 'bad'], ['neither of them', '@SafeVarargs is fine', 'good']], {m: 0, z: 21}),
  },
  'typesafe-container': {
    hook: 'The key is the class itself, so the value must fit.',
    draw: (p) => p.rows([['String.class', '"Java"', 'info'], ['Integer.class', '42', 'info'], ['the pattern', 'typesafe heterogeneous\ncontainer', 'good']], {z: 19}),
  },
};

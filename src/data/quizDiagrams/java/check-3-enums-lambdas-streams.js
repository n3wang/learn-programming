import {box, arrow} from '../kit.js';

export default {
  'enum-vs-int': {
    hook: 'Ints mix apples and oranges. Enums do not.',
    draw: (p) => p.rows([['int APPLE == ORANGE', 'compiles!', 'bad'], ['Apple == Orange', 'compile error', 'good']], {z: 22}),
  },
  'no-ordinal': {
    hook: 'The number moves when someone cuts the line.',
    draw: (p) => p.rows([['before: DUET is 1', '1 + 1 = 2 musicians', 'info'], ['SOLO, NEW, DUET: now 2', '2 + 1 = 3, wrong', 'bad', 'b'], ['DUET(2)', 'store it in a field', 'good', 'b']], {m: 0, z: 19}),
  },
  'enumset': {
    hook: 'A set of enums, packed like bits.',
    draw: (p) => p.rows([['BOLD | ITALIC', 'an int: anything goes', 'warn'], ['EnumSet.of(BOLD, ITALIC)', 'as small, type-safe', 'good', 'b']], {z: 19}),
  },
  'enummap': {
    hook: 'An enum as key? EnumMap.',
    draw: (p) => p.rows([['arr[plant.ordinal()]', 'wrong number, wrong shelf', 'bad'], ['EnumMap<LifeCycle, Set>', 'just as fast, safe', 'good', 'b']], {z: 19}),
  },
  'extensible-enum': {
    hook: 'An enum cannot have children, but it can share a job.',
    draw: ({q}) => [q(200, 20, 240, 65, box(200, 20, 240, 65, 'interface Operation', 'good', {m: 1, z: 19})), arrow(160, 150, 260, 90), arrow(480, 150, 380, 90), box(30, 155, 260, 65, 'enum Basic: + − × ÷', 'info', {z: 20}), box(350, 155, 260, 65, 'enum Extra: ^ %', 'info', {z: 20})],
  },
  'naming-pattern-typo': {
    hook: 'A misspelled name is silent. A misspelled @ is loud.',
    draw: (p) => p.rows([['void tsetSafety()', 'never runs, no warning', 'bad'], ['@Tset void safety()', 'compile error', 'good']], {z: 21}),
  },
  'override-annotation': {
    hook: '@Override = "check me, please".',
    draw: (p) => p.rows([['equals(Bigram b)', 'a second method: HashSet\nstill uses Object\'s', 'bad'], ['@Override equals(Bigram b)', 'compile error: found it', 'good']], {z: 19}),
  },
  'anonymous-class': {
    hook: 'A lambda has no "me". An anonymous class does.',
    draw: (p) => p.rows([['this in a lambda', 'the class around it', 'info'], ['this in an anonymous class', 'the object itself', 'good'], ['fields, 2 methods', 'only anonymous class', 'good', 'b']], {m: 0, z: 19}),
  },
  'method-reference': {
    hook: 'If the name says it all, use the name.',
    draw: (p) => p.rows([['(count, incr) -> count + incr', 'says it in 5 words', 'gray'], ['Integer::sum', 'says it in 1', 'good']], {lw: 370, z: 21}),
  },
  'predicate': {
    hook: 'Predicate: a yes or no question.',
    draw: (p) => p.rows([['Supplier<T>', '() → T', 'gray'], ['Consumer<T>', 'T → nothing', 'gray'], ['Predicate<T>', 'T → boolean', 'good', 'b']], {rm: 1, z: 21}),
  },
  'stream-overuse': {
    hook: 'If you need a map to read the stream, use a loop.',
    draw: (p) => p.rows([['.filter().map().flatMap()\n.reduce().peek()…', 'harder than a loop', 'bad'], ['break, change a local', 'a loop can, a stream cannot', 'good', 'b']], {z: 18}),
  },
  'foreach-side-effect': {
    hook: 'forEach is for showing, collect is for building.',
    draw: (p) => p.rows([['forEach(w -> freq.merge(…))', 'changes things outside', 'bad'], ['collect(groupingBy(…,\n  counting()))', 'builds the map', 'good', 'b']], {lw: 330, z: 19}),
  },
  'return-collection': {
    hook: 'Collection: walk it or stream it, your choice.',
    draw: (p) => p.rows([['Stream<E>', 'no for-each', 'bad'], ['Iterator<E>', 'no stream()', 'bad'], ['Collection<E>', 'both', 'good', 'b']], {z: 22}),
  },
  'parallel-streams': {
    hook: 'Easy to cut + heavy work = parallel pays.',
    draw: (p) => p.rows([['Stream.iterate, limit', 'cannot be split', 'bad'], ['small list', 'more overhead than work', 'bad'], ['array, range, heavy work', 'splits well: faster', 'good', 'b']], {m: 0, z: 19}),
  },
};

export default {
  'declare-map': {
    hook: 'Say "a Map", not which one.',
    draw: (p) => p.rows([['HashMap<K, V> m', 'tied to one class', 'warn'], ['Map<K, V> m', 'swap to EnumMap later', 'good', 'b']], {z: 21}),
  },
  'order-contract': {
    hook: 'If you need the order, keep a class that keeps it.',
    draw: (p) => p.rows([['LinkedHashSet', 'a, b, c in order', 'info', ''], ['HashSet', 'any order: code breaks', 'bad']], {z: 21}),
  },
  'jni-measure': {
    hook: 'A fast car on a bad road: measure first.',
    draw: (p) => p.rows([['native code', 'crashes, hard to move, to debug', 'bad'], ['modern JVM', 'fast enough: measure first', 'good', 'b']], {m: 0, z: 19}),
  },
  'native-corruption': {
    hook: 'One hole and the whole ship sinks.',
    draw: ({q, chain}) => [chain([['native code', 'gray', 0, {m: 1, z: 21}], ['writes to the\nwrong memory', 'warn', 0, {z: 21}], ['the whole JVM\nis damaged', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'report-concat': {
    hook: 'First a better way, then a faster way.',
    draw: (p) => p.rows([['s += line (1000 lines)', 'copies everything each time', 'bad'], ['sb.append(line)', 'adds at the end', 'good', 'b']], {z: 20}),
  },
  'profile-first': {
    hook: 'Measure, change one thing, measure.',
    draw: ({q, chain}) => [chain([['slow', 'warn', 0, {z: 21}], ['profile', 'good', 1, {z: 21}], ['fix the\nhot spot', 'info', 1, {z: 21}], ['measure\nagain', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'constant-name': {
    hook: 'CONSTANTS SHOUT.',
    draw: (p) => p.rows([['class', 'HttpClient', 'gray', ''], ['method, variable', 'maxConnections', 'gray', ''], ['static final constant', 'MAX_CONNECTIONS', 'good']], {m: 0, rm: 1, z: 21}),
  },
  'is-empty': {
    hook: 'A yes or no question starts with is or has.',
    draw: (p) => p.rows([['queue.size()', 'how many?', 'gray', ''], ['queue.isEmpty()', 'yes or no', 'good', 'b']], {z: 22}),
  },
};

import {t, box} from '../kit.js';

export default {
  'fail-fast': {
    hook: 'Check the ticket at the door, not in row 20.',
    draw: ({q, chain}) => [chain([['null comes in', 'bad', 0, {z: 21}], ['check at the start:\nclear error', 'good', 1, {z: 21}]], {y: 39, h: 80, gap: 30}), chain([['null comes in', 'bad', 0, {z: 21}], ['step 1, 2, 3 …', 'gray', 0, {z: 21}], ['strange error,\nor a wrong result', 'bad', 1, {z: 21}]], {y: 135, h: 80, gap: 30})],
  },
  'defensive-copy': {
    hook: 'You kept a key to my house. Make copies.',
    draw: ({q, chain}) => [chain([['Date end', 'info', 0, {m: 1, z: 21}], ['new Period(start,\nend)', 'gray', 0, {m: 1, z: 21}]], {y: 52, h: 80}), q(20, 172, 290, 60, box(20, 172, 290, 60, 'end.setYear(78)', 'bad', {m: 1, z: 21})), q(330, 172, 290, 60, box(330, 172, 290, 60, 'store new Date(end)', 'good', {z: 21}))],
  },
  'method-signature': {
    hook: 'true, false, true: nobody knows what that means.',
    draw: (p) => p.rows([['draw(true, false, true)', 'what is what?', 'bad'], ['draw(CELSIUS, map)', 'short list, clear types', 'good', 'b']], {z: 21}),
  },
  'overload-static': {
    hook: 'Overload: the compiler reads the label, not the box.',
    draw: ({q, term}) => [term(20, 77, 370, 96, ['Collection<?> c = new HashSet<>();', 'classify(c);'], {z: 20}), q(410, 25, 210, 93, box(410, 25, 210, 93, 'classify(Collection)', 'good', {z: 21})), q(410, 132, 210, 93, box(410, 132, 210, 93, 'chosen when compiling', 'info', {z: 21}))],
  },
  'min-varargs': {
    hook: 'Make the first one required, then "and the rest".',
    draw: (p) => p.rows([['min(int... args)', 'min() compiles, fails later', 'warn'], ['min(int first, int... rest)', 'min() does not compile', 'good']], {lw: 340, z: 19}),
  },
  'empty-not-null': {
    hook: 'An empty plate is fine. No plate breaks things.',
    draw: (p) => p.rows([['return null', 'every caller must check', 'bad'], ['return List.of()', 'a loop just does nothing', 'good', 'b']], {z: 21}),
  },
  'optional-return': {
    hook: 'Optional: a gift box that may be empty. Only for giving back.',
    draw: (p) => p.rows([['a field', 'no', 'bad'], ['Optional<List<T>>', 'no: empty list', 'bad'], ['a return type', '"maybe no result"', 'good', 'b']], {m: 0, z: 21}),
  },
  'doc-contract': {
    hook: 'Say what you promise, not how you do it.',
    draw: (p) => p.rows([['how it works inside', 'can change tomorrow', 'bad'], ['what it does, @param,\n@return, @throws', 'the contract', 'good', 'b']], {m: 0, z: 20}),
  },
  'for-each-loop': {
    hook: 'No counter, no counter mistakes.',
    draw: (p) => p.rows([['for (Iterator i …) i.next()', 'i.next() called twice: bug', 'bad'], ['for (Suit s : suits)', 'nothing to get wrong', 'good']], {z: 19, lw: 320}),
  },
  'thread-local-random': {
    hook: 'The library already thought of the strange cases.',
    draw: (p) => p.rows([['Math.abs(nextInt()) % n', 'uneven, can be negative', 'bad'], ['nextInt(n)', 'fair, fast, tested', 'good', 'b']], {z: 20}),
  },
  'money-bigdecimal': {
    hook: 'Money is not a fraction of two. Count cents.',
    draw: (p) => p.rows([['1.03 − 0.42', '0.6100000000000001', 'bad'], ['new BigDecimal("1.03")', '0.61', 'good', 'b'], ['103 − 42 cents', '61 cents', 'good', 'b']], {z: 20}),
  },
  'integer-equality': {
    hook: '== on boxes compares the boxes.',
    draw: ({q}) => [t(320, 38, 'Integer a = 1000, b = 1000;', {m: 1, b: 1, z: 21}), box(60, 65, 220, 80, 'a: [1000]', 'info', {m: 1, z: 22}), box(360, 65, 220, 80, 'b: [1000]', 'info', {m: 1, z: 22}), q(20, 170, 290, 55, box(20, 170, 290, 55, 'a == b: usually false', 'bad', {z: 20})), q(330, 170, 290, 55, box(330, 170, 290, 55, 'a.equals(b): true', 'good', {z: 20}))],
  },
  'string-concat-cost': {
    hook: 'Copy the whole letter again for each new word.',
    draw: ({q}) => [...[1, 2, 3, 4].map((n) => t(60, 20 + n * 45, 'turn ' + n, {z: 18}) + q(110, n * 45 - 5, 280, 38, box(110, n * 45 - 5, n * 70, 38, 'copy', 'bad', {z: 16}))), q(420, 60, 200, 70, box(420, 60, 200, 70, 'O(n²)', 'bad', {z: 26})), q(420, 150, 200, 60, box(420, 150, 200, 60, 'StringBuilder', 'good', {m: 1, z: 19}))],
  },
  'interface-type': {
    hook: 'Say "a Set", not which one.',
    draw: (p) => p.rows([['Set<Son> sons =', 'type: the interface', 'info'], ['new LinkedHashSet<>()', 'can be swapped later', 'info'], ['the item', '64: use interfaces', 'good']], {z: 20}),
  },
  'optimize-later': {
    hook: 'First right, then measure, then fast.',
    draw: ({q, chain}) => [t(320, 40, 'make a program fast: in which order?', {b: 1, z: 20}), chain([['good program', 'good', 1, {z: 21}], ['profiler', 'info', 1, {z: 21}], ['only the\nhot spot', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'naming': {
    hook: 'Classes Stand Tall, methods bend, CONSTANTS SHOUT.',
    draw: (p) => p.rows([['HttpClient', 'class', 'info', 'l'], ['toList()', 'method', 'info', 'l'], ['MAX_SIZE', 'constant', 'good', 'l'], ['T, com.example', 'type parameter, package', 'info', 'l']], {z: 19}),
  },
};

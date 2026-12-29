import {t, box, line, arrow, curve, cross, tick, dot, person, disk, folder, lock, INK, GRAY, RED, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  'dict-key': {
    hook: 'A key must never change. Tuples of ints cannot.',
    draw: (p) => p.rows([['d[ [1, 2] ]', 'TypeError', 'bad'], ['d[ {1, 2} ]', 'TypeError', 'bad'], ['d[ {"a": 1} ]', 'TypeError', 'bad'], ['d[ (1, 2) ]', 'works', 'good']]),
  },
  'dict-order': {
    hook: 'First in, first shown.',
    draw: ({q}) => [t(150, 32, 'you add', {b: 1, z: 17}), t(490, 32, 'the loop gives', {b: 1, z: 17}), ...['"pear"', '"apple"', '"kiwi"'].map((s, i) => box(40, 48 + i * 62, 220, 50, s, 'info', {m: 1, z: 20})), arrow(275, 135, 363, 135), q(380, 48, 220, 174, ...['"pear"', '"apple"', '"kiwi"'].map((s, i) => box(380, 48 + i * 62, 220, 50, s, 'good', {m: 1, z: 20})))],
  },
  'dictcomp-enumerate': {
    hook: 'enumerate gives (number, letter). Here the letter goes first.',
    draw: (p) => [p.rows([["0, 'a'", "'a': 0", 'good'], ["1, 'b'", "'b': 1", 'good']], {rm: 1, z: 24, heads: ['i, c  from enumerate("ab")', '{c: i}']})],
  },
  'empty-braces': {
    hook: 'dict took the empty braces first. A set must say set().',
    draw: (p) => p.rows([['{}', 'empty dict', 'good'], ['set()', 'empty set', 'gray', 'l']], {z: 24}),
  },
  'dict-union': {
    hook: 'The last writer wins: the right side.',
    draw: ({q}) => [box(30, 30, 200, 70, "d1: {'a': 1}", 'info', {m: 1, z: 20}), t(255, 74, '|', {m: 1, b: 1, z: 30}), box(280, 30, 200, 70, "d2: {'a': 2}", 'info', {m: 1, z: 20}), arrow(255, 108, 255, 143), q(130, 150, 250, 75, box(130, 150, 250, 75, "{'a': 2}", 'good', {m: 1, z: 25}))],
  },
  'dict-union-inplace': {
    hook: 'With the equals sign, d1 itself changes.',
    draw: (p) => p.rows([['d1 | d2', 'a new dict,\nd1 stays the same', 'gray', ''], ['d1 |= d2', 'd1 is updated\nin place', 'good']]),
  },
  'mapping-pattern': {
    hook: 'A dict pattern is a wish list. Extras do not hurt.',
    draw: (p) => p.rows([['{"type": "book"}', 'matches', 'good'], ['{"type": "book",\n "year": 1999}', 'matches too', 'good'], ['{"year": 1999}', 'no: key missing', 'bad']], {heads: ['subject', 'case {"type": t}:']}),
  },
  'mapping-rest': {
    hook: '**rest sweeps up the leftover keys.',
    draw: ({q}) => [box(20, 25, 600, 65, "{'type': 'book', 'year': 1999, 'pages': 300}", 'info', {m: 1, z: 20}), t(320, 122, "case {'type': t, **rest}:", {m: 1, b: 1, z: 20}), box(20, 150, 190, 70, "t = 'book'", 'gray', {m: 1, z: 19}), q(230, 150, 390, 70, box(230, 150, 390, 70, "rest = {'year': 1999, 'pages': 300}", 'good', {m: 1, z: 17}))],
  },
  'defaultdict-in': {
    hook: 'Looking does not create. Only dd[k] does.',
    draw: (p) => p.rows([['k in dd', 'False', 'bad'], ['dd.get(k)', 'None', 'bad', 'b'], ['dd[k]', '[ ]  now created', 'good']], {rm: 1, heads: ['dd = defaultdict(list)', 'k was never set']}),
  },
  'setdefault-append': {
    hook: 'Get it or start it, then add. One trip.',
    draw: ({q}) => [t(160, 32, 'the long way', {b: 1, z: 17}), ...['get the list', 'append x', 'put it back'].map((s, i) => box(20, 48 + i * 62, 280, 50, s, 'gray', {z: 20})), t(480, 32, 'the short way', {b: 1, z: 17}), q(340, 48, 280, 174, box(340, 48, 280, 174, 'd.setdefault(k, [])\n  .append(x)\n\n1 lookup', 'good', {m: 1, z: 19}))],
  },
  'chainmap-first': {
    hook: 'It searches from left to right and stops at the first hit.',
    draw: ({q}) => [t(110, 45, 'ChainMap(a, b)["k"]', {m: 1, b: 1, z: 18, a: 'start'}), box(20, 95, 130, 80, 'look up k', 'info', {z: 20}), arrow(155, 135, 193, 135), q(200, 95, 180, 80, box(200, 95, 180, 80, 'a: k = 1\nfound, stop', 'good', {z: 20})), arrow(385, 135, 433, 135, GRAY, {d: 1}), q(440, 95, 180, 80, box(440, 95, 180, 80, 'b: k = 2\nnever reached', 'gray', {z: 20}))],
  },
  'keys-intersection': {
    hook: 'Key views behave like sets: & keeps what both have.',
    draw: ({q}) => [`<circle cx="240" cy="125" r="100" fill="#e7f0fd" stroke="${BLUE}" stroke-width="3" fill-opacity=".6"/><circle cx="390" cy="125" r="100" fill="#e7f0fd" stroke="${BLUE}" stroke-width="3" fill-opacity=".6"/>`, t(190, 132, "'x'", {m: 1, z: 22}), t(440, 132, "'z'", {m: 1, z: 22}), t(70, 60, 'd.keys()', {m: 1, b: 1, z: 18}), t(560, 60, 'e.keys()', {m: 1, b: 1, z: 18}), q(272, 95, 86, 60, box(272, 95, 86, 60, "{'y'}", 'good', {m: 1, z: 20}))],
  },
  'needles-haystack': {
    hook: '& = found in both. len counts them.',
    draw: ({q}) => [box(20, 30, 240, 80, "needles\n{'a', 'b', 'c'}", 'info', {m: 1, z: 19}), t(320, 82, '&', {m: 1, b: 1, z: 34}), box(380, 30, 240, 80, "haystack\n{'b', 'c', 'd'}", 'info', {m: 1, z: 19}), arrow(320, 115, 320, 148), q(150, 155, 340, 70, box(150, 155, 340, 70, "{'b', 'c'}   len = 2", 'good', {m: 1, z: 22}))],
  },
  'frozenset-inner': {
    hook: 'Freeze the inner set, then it can go in.',
    draw: (p) => p.rows([['{ {1, 2} }', 'TypeError:\nunhashable set', 'bad'], ['{ frozenset({1, 2}) }', 'works', 'good', 'b']]),
  },
};

import {t, box, line, arrow, curve, cross, tick, dot, person, disk, folder, lock, INK, GRAY, RED, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  'flat-sequence': {
    hook: 'Flat = the values live inside. Container = arrows to objects.',
    draw: ({q, cells}) => [t(20, 38, 'flat', {a: 'start', b: 1, z: 18, c: GREEN}), q(120, 15, 180, 40, t(210, 42, 'str', {m: 1, b: 1, z: 24, c: GREEN})), box(320, 12, 300, 44, 'a b c d e', 'good', {m: 1, z: 22}),
      t(20, 128, 'container', {a: 'start', b: 1, z: 18}), q(120, 100, 185, 44, t(212, 128, 'list, tuple, deque', {m: 1, b: 1, z: 15})), cells(['•', '•', '•'], {x: 320, y: 100, w: 306, h: 44, idx: false, style: 'gray'}), ...[368, 470, 572].flatMap((x, i) => [arrow(x, 147, x, 178), box(x - 42, 184, 84, 44, ['42', '"hi"', '[ ]'][i], 'plain', {m: 1, z: 18})])],
  },
  'immutable-tuple': {
    hook: 'A tuple is carved in stone. The others are clay.',
    draw: (p) => p.rows([['list', 'x[0] = 9   ok', 'gray'], ['bytearray', 'x[0] = 9   ok', 'gray'], ['deque', 'x[0] = 9   ok', 'gray'], ['tuple', 'TypeError', 'bad']], {rm: 1, lw: 230}),
  },
  'listcomp-double': {
    hook: 'Do it to each one, collect in a new list.',
    draw: ({cells, q}) => [cells(['1', '2', '3'], {x: 120, y: 40, w: 406, idx: false}), ...[184, 319, 454].map((x) => arrow(x, 109, x, 148)), t(232, 135, 'n * 2', {m: 1, b: 1, z: 17}), cells(['2', '4', '6'], {x: 120, y: 155, w: 406, idx: false, style: 'good', hide: [0, 1, 2]})],
  },
  'listcomp-wrong-tool': {
    hook: 'Throwing the list away? Then do not build one.',
    draw: (p) => p.rows([['[print(x) for x in xs]', '[None, None, None]\nbuilt for nothing', 'bad'], ['for x in xs: print(x)', 'just prints', 'good']]),
  },
  'genexp-tuple': {
    hook: 'Round brackets, no list: items come one by one.',
    draw: ({q}) => [t(320, 40, 'tuple( x for x in [1, 2] )', {m: 1, b: 1, z: 24}), q(190, 60, 260, 60, box(190, 60, 260, 60, 'generator expression', 'good', {z: 20})), arrow(320, 125, 320, 153), box(200, 160, 240, 60, '(1, 2)', 'info', {m: 1, z: 24})],
  },
  'prefer-genexp': {
    hook: 'One pass, huge data: a tap, not a bucket.',
    draw: (p) => p.rows([['[ … ]   list', 'all in memory,\nread many times', 'gray', ''], ['( … )   genexp', 'one item at a time,\none pass only', 'good']]),
  },
  'star-rest': {
    hook: 'The star takes what is left over, always as a list.',
    draw: ({cells, q}) => [cells(['10', '20', '30', '40'], {y: 40, idx: false}), arrow(92, 109, 92, 148), arrow(317, 109, 317, 148), arrow(542, 109, 542, 148), box(30, 155, 125, 65, 'a = 10', 'gray', {m: 1, z: 19}), q(190, 155, 255, 65, box(190, 155, 255, 65, 'rest = [20, 30]', 'good', {m: 1, z: 22})), box(480, 155, 125, 65, 'b = 40', 'gray', {m: 1, z: 19})],
  },
  'tuple-with-list': {
    hook: 'The shelf is fixed. The box on the shelf can still be filled.',
    draw: (p) => p.rows([['t = (1, [2, 3])', 'a tuple with a list', 'gray', ''], ['t[0] = 9', 'TypeError', 'bad'], ['t[1].append(4)', '(1, [2, 3, 4])', 'good']]),
  },
  'match-two': {
    hook: 'Two names in the pattern, two items in the list.',
    draw: (p) => p.rows([['["a"]', 'no: 1 item', 'gray'], ['["a", "b"]', 'x = "a",  y = "b"', 'good'], ['["a", "b", "c"]', 'no: 3 items', 'gray']], {heads: ['subject', 'case [x, y]:']}),
  },
  'match-wildcard': {
    hook: '_ is the net under the trapeze: it catches the rest.',
    draw: ({q}) => [...['case [x, y]:', 'case str():'].flatMap((s, i) => [box(20, 20 + i * 72, 280, 58, s, 'gray', {m: 1, z: 20}), arrow(305, 49 + i * 72, 353, 49 + i * 72), box(360, 20 + i * 72, 260, 58, 'no match, next', 'gray', {z: 18})]), box(20, 164, 280, 62, 'case _:', 'info', {m: 1, z: 22}), arrow(305, 195, 353, 195, GREEN), q(360, 164, 260, 62, box(360, 164, 260, 62, 'matches anything', 'good', {z: 20}))],
  },
  'slice-1-3': {
    hook: 'Start counts, stop does not. 3 - 1 = 2 items.',
    draw: ({cells, q}) => [cells(['"a"', '"b"', '"c"', '"d"'], {y: 45, hit: [1, 2]}), t(320, 145, 'letters[1:3]', {m: 1, b: 1, z: 22}), q(200, 165, 240, 62, box(200, 165, 240, 62, '["b", "c"]', 'good', {m: 1, z: 24}))],
  },
  'slice-delete': {
    hook: 'Replace the middle with nothing: only the ends stay.',
    draw: ({cells, q, back}) => [cells(['1', '2', '3', '4'], {y: 40}), back(...[170, 320].map((x, i) => box(x, 40, 144, 64, `${i + 2}  gone`, 'bad', {m: 1, z: 20}))), t(320, 143, 'xs[1:-1] = []', {m: 1, b: 1, z: 22}), q(220, 163, 200, 62, box(220, 163, 200, 62, '[1, 4]', 'good', {m: 1, z: 25}))],
  },
  'array-floats': {
    hook: 'One type, millions of them: pack them in an array.',
    draw: (p) => p.rows([['mixed: 3, "hi", {}', 'list', 'gray'], ['3.1  2.7  9.4  …\nmillions of floats', 'array.array', 'good']], {rm: 1, heads: ['your data', 'best container']}),
  },
  'deque-popleft': {
    hook: 'deque has a door at both ends.',
    draw: ({q}) => [t(110, 75, 'list.pop(0)', {m: 1, b: 1, z: 18}), t(110, 195, 'deque.popleft()', {m: 1, b: 1, z: 18}), q(220, 25, 400, 85, box(220, 25, 400, 85, 'O(n): everybody moves up', 'bad', {z: 21})), q(220, 145, 400, 85, box(220, 145, 400, 85, 'O(1): the first just leaves', 'good', {z: 21}))],
  },
};

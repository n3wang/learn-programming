import {t, box, line, arrow, curve, cross, tick, dot, person, disk, folder, lock, INK, GRAY, RED, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  'alias-append': {
    hook: 'Two labels on one box.',
    draw: ({q}) => [box(30, 35, 90, 65, 'a', 'info', {m: 1, z: 28}), box(30, 150, 90, 65, 'b', 'info', {m: 1, z: 28}), t(75, 130, 'b = a', {m: 1, z: 17}), q(130, 40, 490, 170, arrow(130, 68, 283, 110), arrow(130, 182, 283, 140), box(290, 85, 330, 80, '[1, 2, 3]   one list', 'good', {m: 1, z: 21}))],
  },
  'assign-after-error': {
    hook: 'Right side first. If it blows up, the name is never written.',
    draw: ({q}) => [box(20, 80, 170, 80, '1  Gizmo()\nis created', 'info', {z: 20}), arrow(195, 120, 228, 120), box(235, 80, 170, 80, '2  * 10\nTypeError', 'bad', {z: 20}), arrow(410, 120, 443, 120, GRAY, {d: 1}), q(450, 80, 170, 80, box(450, 80, 170, 80, '3  y = …\nnever happens', 'gray', {z: 20})), t(320, 45, 'y = Gizmo() * 10', {m: 1, b: 1, z: 22})],
  },
  'is-none': {
    hook: 'There is only one None, so ask with is.',
    draw: (p) => p.rows([['x == None', 'x can redefine ==', 'bad'], ['not x', 'also true for 0, "", []', 'bad'], ['x is None', 'the right check', 'good', 'b']]),
  },
  'equal-dicts': {
    hook: '== compares the content, is compares the object. Twins, not one person.',
    draw: ({q}) => [box(40, 25, 240, 70, "a = {'k': 1}", 'info', {m: 1, z: 22}), box(360, 25, 240, 70, "b = {'k': 1}", 'info', {m: 1, z: 22}), q(40, 135, 240, 80, box(40, 135, 240, 80, 'a == b\nTrue', 'good', {m: 1, z: 22})), q(360, 135, 240, 80, box(360, 135, 240, 80, 'a is b\nFalse', 'bad', {m: 1, z: 22}))],
  },
  'tuple-inner-list': {
    hook: 'The tuple keeps the same friends, but friends can change.',
    draw: ({q}) => [t(20, 90, 't =', {m: 1, b: 1, z: 24, a: 'start'}), box(80, 50, 120, 70, '1', 'gray', {m: 1, z: 24}), box(210, 50, 120, 70, '•', 'gray', {z: 26}), arrow(335, 85, 393, 85), q(400, 50, 220, 70, box(400, 50, 220, 70, '[2, 3, 4]  can grow', 'good', {z: 20})), q(80, 160, 250, 60, box(80, 160, 250, 60, 'slots are fixed', 'bad', {z: 20}))],
  },
  'tuple-unhashable': {
    hook: 'A hash is a promise never to change. A list cannot promise.',
    draw: (p) => p.rows([['hash( (1, 2) )', 'ok', 'gray', ''], ['hash( (1, [2]) )', 'TypeError: the list\ncould change', 'bad']]),
  },
  'shallow-copy': {
    hook: 'New bag, same things inside.',
    draw: ({q}) => [box(20, 40, 190, 65, 'l1 = [ • , • ]', 'info', {m: 1, z: 20}), q(20, 145, 190, 65, box(20, 145, 190, 65, 'copy = [ • , • ]', 'good', {m: 1, z: 18})), q(215, 40, 405, 170, arrow(215, 72, 373, 110), arrow(215, 178, 373, 140), box(380, 85, 240, 80, 'shared inner\nobjects', 'warn', {z: 22}))],
  },
  'deepcopy-cycle': {
    hook: 'deepcopy keeps a list of where it has been.',
    draw: ({q}) => [box(30, 85, 90, 80, 'a', 'info', {m: 1, z: 26}), box(210, 85, 90, 80, 'b', 'info', {m: 1, z: 26}), arrow(125, 105, 203, 105), arrow(203, 145, 125, 145, RED), t(165, 200, 'a cycle', {b: 1, z: 18}), arrow(312, 125, 363, 125), q(370, 60, 250, 130, box(370, 60, 250, 130, 'memo: a copied,\nb copied\n→ it stops', 'good', {z: 21}))],
  },
  'param-append': {
    hook: 'The function gets your list, not a photocopy.',
    draw: ({q}) => [box(20, 30, 180, 65, 'caller: cart', 'info', {m: 1, z: 19}), box(20, 155, 180, 65, 'f: items', 'info', {m: 1, z: 19}), q(205, 40, 415, 170, arrow(205, 62, 353, 110), arrow(205, 188, 353, 140), box(360, 85, 260, 80, "same list\n['a', 'b', x]", 'good', {m: 1, z: 20}))],
  },
  'param-rebind': {
    hook: 'items = [] moves the label. The old box stays full.',
    draw: ({q}) => [box(20, 30, 180, 65, 'caller: cart', 'info', {m: 1, z: 19}), arrow(205, 62, 353, 62), q(360, 30, 260, 65, box(360, 30, 260, 65, "['a', 'b']  untouched", 'good', {m: 1, z: 18})), box(20, 155, 180, 65, 'f: items = []', 'warn', {m: 1, z: 19}), q(205, 155, 415, 65, arrow(205, 187, 353, 187), box(360, 155, 260, 65, '[ ]  new, local', 'gray', {m: 1, z: 20}))],
  },
  'default-once': {
    hook: 'The default is baked once, with the def.',
    draw: ({q}) => [box(20, 25, 220, 75, 'def f(items=[])', 'dark', {m: 1, z: 19}), arrow(245, 62, 353, 62), q(360, 25, 260, 75, box(360, 25, 260, 75, 'list built here, once', 'good', {z: 21})), box(20, 150, 100, 65, 'f()', 'gray', {m: 1, z: 21}), box(130, 150, 100, 65, 'f()', 'gray', {m: 1, z: 21}), q(245, 110, 375, 105, arrow(245, 182, 420, 112), t(500, 180, 'the same list again', {b: 1, z: 18, c: RED}))],
  },
  'default-none': {
    hook: 'Say None, then make a fresh one inside.',
    draw: ({q, term}) => [t(320, 32, 'def f(items=[])  is a trap', {m: 1, c: RED, b: 1, z: 19}), q(60, 55, 520, 165, term(60, 55, 520, 165, ['def f({y|items=None}):', '    if items is None:', '        {g|items = []}'], {z: 23}))],
  },
  'init-alias': {
    hook: 'No copy = you share the guest list with a stranger.',
    draw: ({q}) => [box(20, 30, 200, 65, "caller's team", 'info', {z: 20}), box(20, 155, 200, 65, 'self.passengers', 'info', {m: 1, z: 19}), q(225, 40, 395, 170, arrow(225, 62, 373, 110), arrow(225, 188, 373, 140), box(380, 85, 240, 80, 'one shared list', 'bad', {z: 22}))],
  },
  'init-copy': {
    hook: 'list(x): takes anything, keeps its own copy.',
    draw: ({q}) => [box(20, 40, 200, 65, "caller's team", 'info', {z: 20}), arrow(225, 72, 373, 72), box(380, 40, 240, 65, "['Ann', 'Bob']", 'gray', {m: 1, z: 20}), box(20, 145, 200, 65, 'self.passengers', 'info', {m: 1, z: 19}), q(225, 145, 395, 65, arrow(225, 177, 373, 177), box(380, 145, 240, 65, 'its own new list', 'good', {z: 21}))],
  },
  'del-name': {
    hook: 'del peels off the label. It does not smash the box.',
    draw: ({q}) => [box(30, 35, 90, 65, 'x', 'info', {m: 1, z: 28}), box(30, 150, 90, 65, 'y', 'info', {m: 1, z: 28}), box(400, 85, 200, 80, '[1, 2]', 'gray', {m: 1, z: 24}), arrow(126, 182, 393, 140), q(130, 30, 250, 80, line(126, 68, 393, 110, GRAY, {d: 1}), cross(255, 88, 24), t(340, 58, 'name gone', {c: RED, b: 1, z: 18})), q(420, 172, 160, 40, t(500, 200, 'still alive', {b: 1, z: 20, c: GREEN}))],
  },
  'refcount-zero': {
    hook: 'Nobody points at it any more? Gone at once.',
    draw: ({q}) => [...[['refs: 2', 'info'], ['refs: 1', 'info'], ['refs: 0', 'warn']].flatMap(([s, c], i) => [box(20 + i * 150, 85, 120, 80, s, c, {z: 21}), arrow(145 + i * 150, 125, 163 + i * 150, 125)]), q(470, 85, 150, 80, box(470, 85, 150, 80, 'freed\nright away', 'good', {z: 21})), q(20, 188, 600, 42, box(20, 188, 600, 42, 'cycles: a separate collector finds them', 'gray', {z: 18}))],
  },
  'tuple-copy-same': {
    hook: 'Why copy a stone? You get the same one back.',
    draw: (p) => p.rows([['list(l) is l', 'False: a new list', 'gray', ''], ['tuple(t) is t', 'True: the same object', 'good'], ['t[:] is t', 'True: the same object', 'good']]),
  },
  'interning': {
    hook: 'is on values is a coin toss. Use ==.',
    draw: (p) => p.rows([['a == b', 'always right', 'good', 'b'], ['a is b', 'sometimes True,\nsometimes False', 'bad']], {heads: ['two equal literals', 'result']}),
  },
};

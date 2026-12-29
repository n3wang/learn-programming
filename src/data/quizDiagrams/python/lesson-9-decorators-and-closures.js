import {t, box, line, arrow, curve, cross, tick, dot, person, disk, folder, lock, INK, GRAY, RED, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  'decorator-sugar': {
    hook: '@deco: put f in, keep what comes out.',
    draw: ({q}) => [box(30, 70, 200, 110, '@deco\ndef f(): …', 'dark', {m: 1, z: 22}), t(275, 135, '=', {b: 1, z: 40}), q(320, 70, 290, 110, box(320, 70, 290, 110, 'f = deco(f)', 'good', {m: 1, z: 27}))],
  },
  'registration-decorator': {
    hook: 'Sign the guest book, walk on unchanged.',
    draw: ({q}) => [box(20, 85, 140, 80, 'f', 'info', {m: 1, z: 26}), arrow(165, 125, 213, 125), box(220, 85, 170, 80, '@register', 'warn', {m: 1, z: 21}), q(400, 25, 220, 80, box(430, 25, 190, 80, 'registry: [f]', 'good', {m: 1, z: 19}), arrow(393, 105, 426, 75)), q(400, 145, 220, 80, box(430, 145, 190, 80, 'f, unchanged', 'gray', {z: 20}), arrow(393, 145, 426, 175))],
  },
  'local-assignment': {
    hook: 'One assignment makes it local everywhere in the function.',
    draw: ({q, term}) => [term(20, 30, 300, 190, ['b = 6', 'def f():', '    {r|print(b)}', '    {y|b = 9}'], {z: 22}), arrow(328, 125, 363, 125), q(370, 45, 250, 160, box(370, 45, 250, 160, 'b is local in\nthe whole function:\nUnboundLocalError', 'bad', {z: 21}))],
  },
  'global-statement': {
    hook: 'global: write on the board outside, not on your own paper.',
    draw: (p) => p.rows([['b = 9', 'makes a local b', 'gray', ''], ['global b\nb = 9', 'changes the b\nof the module', 'good']], {heads: ['inside the function', 'effect']}),
  },
  'free-variable': {
    hook: 'Used here, born one floor up: free variable.',
    draw: ({q}) => [box(40, 20, 560, 210, '', 'info'), t(60, 55, 'def make():   series = []', {m: 1, b: 1, z: 20, a: 'start'}), box(90, 80, 470, 130, '', 'plain'), t(110, 115, 'def averager(v):', {m: 1, b: 1, z: 20, a: 'start'}), t(150, 160, 'series', {m: 1, b: 1, z: 22, a: 'start', c: BLUE}), t(235, 160, '.append(v)', {m: 1, z: 22, a: 'start'}), q(385, 125, 165, 70, box(385, 125, 165, 70, 'free: bound in\nthe outer one', 'good', {z: 18}))],
  },
  'nonlocal-needed': {
    hook: '+= is an assignment, so count becomes local and empty.',
    draw: (p) => p.rows([['count += 1', 'UnboundLocalError', 'bad'], ['nonlocal count\ncount += 1', 'updates the outer one', 'good', 'b']], {heads: ['in the nested function', 'result']}),
  },
  'stacked-decorators': {
    hook: 'The one closest to the def goes first.',
    draw: ({q}) => [box(20, 55, 180, 130, '@alpha\n@beta\ndef f(): …', 'dark', {m: 1, z: 22}), arrow(205, 120, 243, 120), q(250, 40, 370, 70, box(250, 40, 160, 70, '1  beta(f)', 'info', {m: 1, z: 19}), arrow(414, 75, 428, 75), box(435, 40, 185, 70, '2  alpha( … )', 'info', {m: 1, z: 19})), q(250, 135, 370, 75, box(250, 135, 370, 75, 'f = alpha(beta(f))', 'good', {m: 1, z: 24}))],
  },
  'singledispatch': {
    hook: 'It looks at the first argument and picks a counter.',
    draw: ({q}) => [box(20, 85, 170, 80, 'htmlize(x)', 'info', {m: 1, z: 21}), q(200, 85, 170, 80, box(210, 85, 150, 80, 'type of x?', 'good', {z: 21})), ...[['int', 'htmlize_int'], ['str', 'htmlize_str'], ['list', 'htmlize_list']].flatMap(([a, b], i) => [arrow(368, 125, 428, 53 + i * 72), box(435, 25 + i * 72, 185, 56, b, 'gray', {m: 1, z: 18})])],
  },
  'decorator-factory': {
    hook: 'repeat(3) runs first and hands you the real decorator.',
    draw: ({q}) => [box(20, 85, 150, 80, 'repeat(3)', 'info', {m: 1, z: 21}), arrow(175, 125, 213, 125), q(220, 85, 180, 80, box(220, 85, 180, 80, 'a decorator', 'good', {z: 22})), arrow(405, 125, 453, 125), t(428, 112, '(f)', {m: 1, b: 1, z: 18}), box(460, 85, 160, 80, 'wrapper', 'gray', {m: 1, z: 21})],
  },
  'functools-wraps': {
    hook: 'wraps gives the wrapper the name tag of f.',
    draw: (p) => p.rows([['without wraps', "f.__name__ is\n'wrapper'", 'bad'], ['@functools.wraps(func)', "f.__name__ is 'f',\ndocs kept too", 'good']]),
  },
};

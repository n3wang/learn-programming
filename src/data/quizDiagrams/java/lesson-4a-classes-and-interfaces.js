import {t, box, arrow} from '../kit.js';

export default {
  'package-private': {
    hook: 'Start with the door closed. You can always open it later.',
    draw: (p) => p.rows([['public', 'a promise forever', 'warn'], ['package-private', 'change it any time', 'good', 'b']], {z: 22, m: 0}),
  },
  'narrow-override': {
    hook: 'A child may open the door wider, never close it.',
    draw: (p) => p.rows([['protected → public', 'allowed', 'info', ''], ['protected → private', 'compile error', 'bad']], {z: 22}),
  },
  'public-array': {
    hook: 'final locks the drawer, not the socks inside.',
    draw: (p) => p.rows([['VALUES = other', 'blocked', 'gray'], ['VALUES[0] = x', 'works: data changed', 'bad'], ['List.of(…)', 'nothing can change', 'good', 'b']], {z: 20}),
  },
  'public-fields': {
    hook: 'No door, no guard.',
    draw: (p) => p.rows([['p.x = −5;', 'nobody checks it', 'bad'], ['p.setX(−5)', 'can refuse it', 'good', 'b']], {z: 23}),
  },
  'double-count': {
    hook: 'The parent calls add behind your back.',
    draw: ({q, chain}) => [chain([['addAll(3)', 'info', 0, {m: 1, z: 21}], ['+ 3', 'gray', 0, {z: 21}], ['super.addAll\ncalls add', 'warn', 1, {z: 21}], ['+ 3 again', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'stack-extends-vector': {
    hook: 'A stack is not a shelf where you can grab the middle.',
    draw: ({q}) => [q(200, 20, 240, 60, box(200, 20, 240, 60, 'Vector', 'bad', {m: 1, z: 24})), arrow(320, 145, 320, 87), box(200, 150, 240, 60, 'Stack', 'info', {m: 1, z: 24}), t(180, 120, 'extends', {m: 1, z: 19, a: 'end'}), q(450, 60, 175, 120, box(450, 60, 175, 120, 'so you can\ninsert in\nthe middle', 'bad', {z: 20}))],
  },
  'double-count-size': {
    hook: 'Counted once by you, once by the parent.',
    draw: ({q, chain}) => [chain([['3 elements', 'info', 0, {z: 21}], ['your\naddAll: 3', 'gray', 0, {z: 21}], ['HashSet\ncalls add', 'gray', 0, {z: 21}], ['total 6', 'bad', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'wrap a Set, do not extend it', 'good', {z: 21}))],
  },
  'constructor-override': {
    hook: 'The child answers before it is born.',
    draw: ({q, term}) => [term(20, 31, 600, 122, ['Super() { overrideMe(); }', 'Sub() { instant = Instant.now(); }', 'void overrideMe() { print(instant); }'], {z: 20}), q(20, 172, 600, 60, box(20, 172, 600, 60, 'prints null: Sub() has not run yet', 'bad', {z: 21}))],
  },
};

import {t, box, line, arrow, curve, cross, tick, dot, person, disk, folder, lock, INK, GRAY, RED, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  'dict-update-42': {
    hook: 'dict is C code and skips your method. UserDict asks it.',
    draw: (p) => p.rows([['d.update(\n  my dict subclass )', 'the real value:\n__getitem__ skipped', 'bad'], ['d.update(\n  my UserDict )', '42:\n__getitem__ used', 'good']], {heads: ['__getitem__ always returns 42', 'd stores']}),
  },
  'one-concrete-base': {
    hook: 'One parent to be. Mixins to borrow from.',
    draw: ({q}) => [q(20, 25, 220, 75, box(20, 25, 220, 75, 'at most 1\nconcrete class', 'good', {z: 20})), q(350, 25, 270, 75, box(350, 25, 270, 75, 'ABCs and mixins\nas many as useful', 'info', {z: 20})), arrow(150, 105, 260, 153), arrow(470, 105, 380, 153), box(200, 160, 240, 65, 'your class', 'gray', {z: 22})],
  },
  'aggregate-class': {
    hook: 'An empty body, a full basket: the bases do the work.',
    draw: ({q}) => [
      ...['mixin: template', 'mixin: list', 'base view'].map((s, i) => box(20, 25 + i * 70, 200, 56, s, 'info', {z: 18})), ...[53, 123, 193].map((y) => arrow(225, y, 293, 123 + (y - 123) / 4)),
      box(300, 75, 320, 100, 'class ListView(…):\n    pass', 'dark', {m: 1, z: 20}), q(300, 188, 320, 45, box(300, 188, 320, 45, 'aggregate: right order, ready to use', 'good', {z: 17})),
    ],
  },
};

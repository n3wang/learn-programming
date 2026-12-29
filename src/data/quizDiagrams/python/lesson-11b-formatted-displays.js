import {t, box, line, arrow, curve, cross, tick, dot, person, disk, folder, lock, INK, GRAY, RED, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  'format-spec': {
    hook: 'Before the colon: what. After the colon: how it looks.',
    draw: ({q}) => [
      box(60, 25, 520, 80, '{ 1 / brl  :  0.2f }', 'dark', {m: 1, z: 32}), arrow(225, 145, 225, 112, BLUE), arrow(440, 145, 440, 112, GREEN),
      q(100, 150, 240, 70, box(100, 150, 240, 70, 'the expression', 'info', {z: 21})), q(360, 150, 220, 70, box(360, 150, 220, 70, 'the format spec', 'good', {z: 21})),
    ],
  },
  'mangled-key': {
    hook: '_ClassName goes in front of the double underscore.',
    draw: ({q, term}) => [term(20, 30, 600, 70, ['class Vector2d:   self.{y|__x} = float(x)'], {z: 22}), arrow(320, 105, 320, 138), t(60, 187, 'v.__dict__', {m: 1, b: 1, z: 18, a: 'start'}), q(200, 145, 380, 75, box(200, 145, 380, 75, "'_Vector2d__x': 3.0", 'good', {m: 1, z: 23}))],
  },
  'mangling-safety': {
    hook: 'A safety cover on a switch, not a lock.',
    draw: (p) => p.rows([['subclass sets\nself.__x', 'no clash:\n_Sub__x is another name', 'good'], ['v._Vector2d__x', 'still readable:\nnot security', 'warn']], {lw: 250}),
  },
};

import {t, box, arrow, disk, GRAY, RED, GREEN} from '../kit.js';

export default {
  'block-order': {
    hook: 'Fail, rescue, always, carry on.',
    draw: (p) => p.steps(['A fails\nB is never reached', 'rescue\nR runs', 'always\nZ runs', 'The host goes on\nafter the block']),
  },
  'when-braces': {
    hook: 'when already thinks in variables. No braces.',
    draw: ({q, term, back}) => [
      term(20, 20, 600, 70, ["when: {?|env == 'prod'}"], {z: 28}),
      box(20, 115, 290, 60, 'msg: "Env is {{ env }}"', 'gray', {m: 1, z: 18}), t(165, 205, 'text: braces say "look this up"', {c: GRAY, z: 16}),
      q(330, 115, 290, 60, box(330, 115, 290, 60, 'when: is an expression', 'good', {z: 18})), back(t(475, 205, 'it looks names up by itself', {c: GREEN, b: 1, z: 16})),
    ],
  },
  'loop-when': {
    hook: 'The loop asks when again for every item.',
    draw: ({q}) => [
      t(320, 28, 'loop: 5 items    when: item.active', {m: 1, b: 1, z: 17}),
      ...[0, 1, 0, 1, 0].flatMap((v, i) => {
        const x = 20 + i * 122;
        return [box(x, 48, 112, 66, `item ${i + 1}\n${v ? 'true' : 'false'}`, 'info', {z: 17}), arrow(x + 56, 117, x + 56, 146), q(x, 152, 112, 66, box(x, 152, 112, 66, v ? 'runs' : 'skipped', v ? 'good' : 'gray', {z: 18}))];
      }),
    ],
  },
  'failed-when': {
    hook: 'Name the one error you accept. Every other error must still fail.',
    draw: ({q}) => [
      ...['created\nexit 0', 'already exists\nexit 1', 'disk full\nexit 1'].map((s, i) => box(215 + i * 137, 15, 128, 58, s, 'plain', {z: 16})),
      box(20, 90, 180, 60, 'ignore_errors', 'gray', {m: 1, z: 18}), q(20, 170, 180, 60, box(20, 170, 180, 60, 'failed_when', 'good', {m: 1, z: 18})),
      ...['goes on', 'goes on', 'hidden!'].map((s, i) => q(215 + i * 137, 90, 128, 60, box(215 + i * 137, 90, 128, 60, s, i === 2 ? 'bad' : 'gray', {z: 18}))),
      ...['goes on', 'goes on', 'fails'].map((s, i) => q(215 + i * 137, 170, 128, 60, box(215 + i * 137, 170, 128, 60, s, 'good', {z: 18}))),
    ],
  },
  'block-second-fails': {
    hook: 'rescue catches the fall. always sweeps the floor.',
    draw: ({q}) => [
      t(95, 30, 'block', {m: 1, b: 1, z: 18}), t(330, 30, 'rescue', {m: 1, b: 1, z: 18}), t(540, 30, 'always', {m: 1, b: 1, z: 18}),
      box(20, 45, 150, 52, 'task 1  ok', 'good', {z: 17}), box(20, 107, 150, 52, 'task 2  fails', 'bad', {z: 17}), q(20, 169, 150, 52, box(20, 169, 150, 52, 'task 3  skipped', 'gray', {z: 17})),
      arrow(175, 133, 243, 133, RED), q(250, 93, 160, 80, box(250, 93, 160, 80, 'runs', 'good', {z: 22})), arrow(415, 133, 453, 133), q(460, 93, 160, 80, box(460, 93, 160, 80, 'runs', 'good', {z: 22})),
    ],
  },
  'selectattr-map': {
    hook: 'selectattr keeps rows. map picks one column.',
    draw: ({q}) => [
      ...[['ana   active', 'good'], ['ben   inactive', 'gray'], ['cem   active', 'good']].map(([s, c], i) => box(20, 40 + i * 62, 150, 50, s, 'info', {z: 16})),
      t(216, 105, 'selectattr', {m: 1, b: 1, z: 13}), arrow(176, 127, 253, 127), q(260, 40, 150, 174, box(260, 40, 150, 50, 'ana   active', 'good', {z: 16}), box(260, 164, 150, 50, 'cem   active', 'good', {z: 16}), t(335, 132, 'ben is out', {c: GRAY, z: 16})),
      t(450, 105, 'map', {m: 1, b: 1, z: 13}), arrow(416, 127, 483, 127), q(490, 40, 130, 174, box(490, 40, 130, 50, 'ana', 'good', {z: 18}), box(490, 164, 130, 50, 'cem', 'good', {z: 18}), t(555, 132, 'names only', {c: GRAY, z: 16})),
    ],
  },
};

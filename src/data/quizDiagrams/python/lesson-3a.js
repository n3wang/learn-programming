import {t, box, line, arrow, curve, cross, tick, dot, person, disk, folder, lock, INK, GRAY, RED, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  'int-input-plus': {
    hook: 'int() first, then + really adds.',
    draw: ({q}) => [box(20, 85, 130, 80, '"3"\ntyped', 'info', {m: 1, z: 22}), arrow(155, 125, 213, 125), t(184, 112, 'int', {m: 1, b: 1, z: 17}), box(220, 85, 110, 80, '3', 'gray', {m: 1, z: 28}), arrow(335, 125, 413, 125), t(373, 112, '+ 1', {m: 1, b: 1, z: 18}), q(420, 85, 180, 80, box(420, 85, 180, 80, '4', 'good', {m: 1, z: 34}))],
  },
  'str-plus-int': {
    hook: 'Text and number do not mix. Python stops.',
    draw: ({q}) => [box(30, 85, 140, 80, '"3"\ntext', 'info', {m: 1, z: 23}), t(200, 137, '+', {b: 1, z: 36}), box(230, 85, 140, 80, '1\nnumber', 'warn', {m: 1, z: 23}), arrow(376, 125, 423, 125), q(430, 85, 190, 80, box(430, 85, 190, 80, 'TypeError', 'bad', {m: 1, z: 25}))],
  },
  'input-type': {
    hook: 'The keyboard only sends text.',
    draw: (p) => p.rows([['you type  Ada', '"Ada"   str', 'good'], ['you type  42', '"42"   still str', 'good']], {z: 23}),
  },
  'read-int': {
    hook: 'Inside out: first read, then convert.',
    draw: ({q}) => [q(60, 25, 520, 80, box(60, 25, 520, 80, 'int( input() )', 'good', {m: 1, z: 34})), box(60, 150, 160, 70, 'keyboard', 'gray', {z: 21}), arrow(226, 185, 268, 185), box(275, 150, 130, 70, '"42"', 'info', {m: 1, z: 23}), arrow(411, 185, 453, 185), box(460, 150, 120, 70, '42', 'info', {m: 1, z: 25})],
  },
};

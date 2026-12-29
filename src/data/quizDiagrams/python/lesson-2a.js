import {t, box, line, arrow, curve, cross, tick, dot, person, disk, folder, lock, INK, GRAY, RED, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  'reassign': {
    hook: 'The last value wins.',
    draw: ({q}) => [box(30, 85, 110, 80, 'x', 'info', {m: 1, z: 30}), box(330, 25, 120, 70, '4', 'gray', {m: 1, z: 26}), box(330, 155, 120, 70, '5', 'gray', {m: 1, z: 26}), q(150, 30, 170, 190, line(146, 115, 322, 62, GRAY, {d: 1}), cross(235, 88, 20), arrow(146, 135, 323, 188, GREEN)), q(470, 155, 150, 70, t(545, 200, 'prints 5', {b: 1, z: 24, c: GREEN}))],
  },
  'add-numbers': {
    hook: 'Numbers add. Only texts stick together.',
    draw: ({q}) => [box(30, 80, 130, 90, 'a\n4', 'info', {m: 1, z: 26}), t(190, 138, '+', {b: 1, z: 38}), box(220, 80, 130, 90, 'b\n10', 'info', {m: 1, z: 26}), t(385, 138, '=', {b: 1, z: 38}), q(420, 80, 190, 90, box(420, 80, 190, 90, '14', 'good', {m: 1, z: 36}))],
  },
  'modulo': {
    hook: '% = what is left over.',
    draw: ({q}) => [...[0, 1, 2].flatMap((g) => [box(20 + g * 160, 70, 146, 80, '', 'info'), ...[0, 1, 2].map((i) => dot(48 + g * 160 + i * 45, 110, BLUE, 15))]), t(250, 190, '10 dots in groups of 3', {z: 20}), q(510, 70, 110, 80, dot(565, 110, GREEN, 17)), q(500, 165, 130, 45, t(565, 198, '1 left', {b: 1, z: 24, c: GREEN}))],
  },
  'floor-division': {
    hook: '// divides and rounds down.',
    draw: (p) => p.rows([['7 / 2', '3.5', 'gray', ''], ['7 // 2', '3', 'good']], {rm: 1, z: 30}),
  },
};

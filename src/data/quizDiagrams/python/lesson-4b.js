import {t, box, line, arrow, curve, cross, tick, dot, person, disk, folder, lock, INK, GRAY, RED, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  'if-true-branch': {
    hook: 'Test is true: go into the if.',
    draw: ({q}) => [box(20, 85, 180, 80, 'n = 1\nn == 1 ?', 'info', {m: 1, z: 22}), arrow(206, 105, 313, 65), arrow(206, 145, 313, 185), t(255, 70, 'True', {b: 1, z: 18}), t(255, 190, 'False', {b: 1, z: 18}), q(320, 25, 300, 80, box(320, 25, 300, 80, 'Outside is hot', 'good', {z: 23})), q(320, 145, 300, 80, box(320, 145, 300, 80, 'skipped', 'gray', {z: 22}))],
  },
  'if-false-branch': {
    hook: 'Test is false: else takes over.',
    draw: ({q}) => [box(20, 85, 180, 80, 'n = 0\nn == 1 ?', 'info', {m: 1, z: 22}), arrow(206, 105, 313, 65), arrow(206, 145, 313, 185), t(255, 70, 'True', {b: 1, z: 18}), t(255, 190, 'False', {b: 1, z: 18}), q(320, 25, 300, 80, box(320, 25, 300, 80, 'skipped', 'gray', {z: 22})), q(320, 145, 300, 80, box(320, 145, 300, 80, 'not hot', 'good', {z: 23}))],
  },
  'else-meaning': {
    hook: 'else = otherwise.',
    draw: ({q}) => [box(30, 85, 170, 80, 'if test', 'info', {z: 23}), arrow(206, 105, 373, 65), arrow(206, 145, 373, 185), q(225, 30, 100, 50, t(275, 65, 'true', {b: 1, z: 20})), q(225, 172, 100, 50, t(275, 205, 'false', {b: 1, z: 20, c: GREEN})), box(380, 25, 230, 80, 'if body', 'gray', {z: 22}), box(380, 145, 230, 80, 'else body', 'gray', {z: 22})],
  },
  'even-test': {
    hook: 'Even = pairs with nobody left over.',
    draw: ({q}) => [t(20, 75, '6', {b: 1, z: 28, a: 'start'}), ...[0, 1, 2].flatMap((g) => [dot(90 + g * 90, 66, BLUE, 14), dot(124 + g * 90, 66, BLUE, 14)]), q(400, 35, 220, 62, box(400, 35, 220, 62, '6 % 2 == 0', 'good', {m: 1, z: 22})), t(20, 190, '7', {b: 1, z: 28, a: 'start'}), ...[0, 1, 2].flatMap((g) => [dot(90 + g * 90, 181, BLUE, 14), dot(124 + g * 90, 181, BLUE, 14)]), dot(360, 181, RED, 14), q(400, 150, 220, 62, box(400, 150, 220, 62, '7 % 2 == 1', 'gray', {m: 1, z: 22}))],
  },
};

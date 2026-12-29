import {t, box, line, arrow, curve, cross, tick, dot, person, disk, folder, lock, INK, GRAY, RED, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  'range-first': {
    hook: 'Python counts from 0.',
    draw: ({cells}) => [t(320, 45, 'range(5)', {m: 1, b: 1, z: 26}), cells(['0', '1', '2', '3', '4'], {y: 90, h: 85, idx: false, hit: [0], hide: [0]}), t(74, 212, 'first', {b: 1, z: 19})],
  },
  'range-step': {
    hook: 'Jump by 3 and stop before the wall.',
    draw: ({q, cells}) => [t(320, 42, 'range(2, 12, 3)', {m: 1, b: 1, z: 24}), cells(['2', '5', '8', '11'], {y: 95, w: 480, h: 75, idx: false, hit: [3], hide: [2, 3]}), box(510, 95, 105, 75, '12', 'gray', {m: 1, z: 24}), t(562, 202, 'the wall', {z: 18, c: GRAY}), ...[138, 258, 378].map((x) => t(x, 82, '+3', {b: 1, z: 18}))],
  },
  'range-count': {
    hook: 'range(5) = five rounds, 0 to 4.',
    draw: ({q}) => [t(320, 45, 'for i in range(5):', {m: 1, b: 1, z: 24}), q(20, 80, 600, 80, ...[0, 1, 2, 3, 4].map((i) => box(20 + i * 121, 80, 112, 80, `i = ${i}`, 'info', {m: 1, z: 21}))), q(220, 178, 200, 48, t(320, 212, '5 rounds', {b: 1, z: 26, c: GREEN}))],
  },
  'range-one-to-five': {
    hook: 'To include 5, stop at 6.',
    draw: (p) => p.rows([['range(5)', '0 1 2 3 4', 'gray'], ['range(1, 5)', '1 2 3 4', 'gray'], ['range(1, 6)', '1 2 3 4 5', 'good']], {rm: 1, z: 23}),
  },
};

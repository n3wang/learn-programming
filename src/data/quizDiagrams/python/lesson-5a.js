import {t, box, line, arrow, curve, cross, tick, dot, person, disk, folder, lock, INK, GRAY, RED, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  'randrange-stop': {
    hook: 'The stop number is a wall: you never land on it.',
    draw: ({q, cells}) => [t(320, 42, 'random.randrange(10, 20)', {m: 1, b: 1, z: 22}), cells(['10', '11', '…', '18', '19'], {y: 85, w: 460, h: 75, idx: false}), q(510, 85, 105, 75, box(510, 85, 105, 75, '20', 'bad', {m: 1, z: 24})), q(480, 172, 150, 45, t(562, 200, 'never', {b: 1, z: 22, c: RED}))],
  },
  'randrange-30-39': {
    hook: 'Want 39? Stop at 40.',
    draw: (p) => p.rows([['randrange(30, 39)', '30 … 38', 'gray'], ['randrange(30, 40)', '30 … 39', 'good'], ['randrange(29, 39)', '29 … 38', 'gray']], {rm: 1, z: 22}),
  },
  'randrange-die': {
    hook: 'randrange(1, 7) is a normal die: 1 to 6.',
    draw: ({q, cells}) => [t(320, 45, 'random.randrange(1, 7)', {m: 1, b: 1, z: 22}), q(60, 85, 440, 80, cells(['1', '2', '3', '4', '5', '6'], {x: 60, y: 85, w: 446, h: 80, idx: false, style: 'good'})), box(520, 85, 80, 80, '7', 'gray', {m: 1, z: 24}), q(500, 175, 120, 45, t(560, 205, 'not included', {b: 1, z: 18, c: RED}))],
  },
  'randrange-coin': {
    hook: 'Two faces: 0 and 1, so stop at 2.',
    draw: (p) => p.rows([['randrange(0, 1)', 'only 0', 'gray'], ['randrange(0, 2)', '0 or 1', 'good'], ['randrange(1, 1)', 'error: empty', 'bad']], {z: 22}),
  },
};

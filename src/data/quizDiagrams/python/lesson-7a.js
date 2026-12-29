import {t, box, line, arrow, curve, cross, tick, dot, person, disk, folder, lock, INK, GRAY, RED, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  'while-count': {
    hook: '3, 2, 1, done. At 0 the test fails.',
    draw: ({q}) => [t(320, 42, 'while n > 0:', {m: 1, b: 1, z: 24}), q(20, 75, 440, 90, ...['3', '2', '1'].map((s, i) => box(20 + i * 150, 75, 134, 90, s, 'good', {m: 1, z: 32}))), q(480, 75, 140, 90, box(480, 75, 140, 90, 'n = 0\nstop', 'gray', {z: 22})), q(130, 180, 220, 48, t(240, 213, '3 numbers', {b: 1, z: 25, c: GREEN}))],
  },
  'while-must-change': {
    hook: 'If the test never changes, the loop never ends.',
    draw: ({q, term}) => [term(20, 35, 270, 180, ['while n > 0:', '    print(n)', '    ...'], {z: 22}), q(310, 35, 310, 80, box(310, 35, 310, 80, 'n = n - 1:  it ends', 'good', {z: 23})), q(310, 135, 310, 80, box(310, 135, 310, 80, 'n stays 3:  forever', 'bad', {z: 23}))],
  },
  'while-stops': {
    hook: 'while = as long as. Not true any more? Stop.',
    draw: ({q}) => [box(200, 25, 240, 70, 'test', 'info', {z: 24}), arrow(195, 60, 95, 133), arrow(445, 60, 535, 133), q(60, 55, 80, 45, t(100, 88, 'True', {b: 1, z: 20})), q(505, 55, 90, 45, t(550, 88, 'False', {b: 1, z: 20, c: GREEN})), box(20, 140, 230, 75, 'run the body, test again', 'gray', {z: 18}), box(420, 140, 200, 75, 'loop is over', 'gray', {z: 21})],
  },
};

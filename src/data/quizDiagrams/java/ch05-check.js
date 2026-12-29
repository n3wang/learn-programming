import {t, box, line, arrow, curve, cross, tick, dot, person, disk, folder, lock, INK, GRAY, RED, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  'set-bit': {
    hook: 'OR with a 1 switches that light on.',
    draw: ({q}) => [t(150, 60, 'num', {m: 1, z: 22, a: 'end'}), t(200, 60, '1 0 1 1 0 0 1 1', {m: 1, b: 1, z: 30, a: 'start'}), t(150, 115, '1 << 2', {m: 1, z: 22, a: 'end'}), t(200, 115, '0 0 0 0 0 1 0 0', {m: 1, b: 1, z: 30, a: 'start', c: BLUE}), line(60, 135, 560, 135, INK, {w: 3}), t(150, 190, 'num | mask', {m: 1, z: 20, a: 'end'}), q(185, 150, 370, 62, t(200, 192, '1 0 1 1 0 1 1 1', {m: 1, b: 1, z: 30, a: 'start', c: GREEN}))],
  },
  'clear-bit': {
    hook: '& ~mask: a stencil with one hole that turns off one light.',
    draw: (p) => p.rows([['n | (1 << i)', 'sets the bit', 'gray', 'r'], ['n ^ (1 << i)', 'flips the bit', 'gray', 'r'], ['n & ~(1 << i)', 'clears the bit', 'good', 'r']], {z: 23}),
  },
  'twos-complement': {
    hook: 'The first bit weighs minus 8.',
    draw: ({q}) => [...[['1', '−8'], ['0', '4'], ['1', '2'], ['1', '1']].flatMap(([b, w], i) => [box(60 + i * 90, 70, 80, 75, b, i ? 'info' : 'warn', {m: 1, z: 32}), q(60 + i * 90, 25, 80, 38, t(100 + i * 90, 54, w, {b: 1, z: 22, c: i ? INK : RED}))]), q(60, 165, 520, 60, box(60, 165, 520, 60, '−8 + 2 + 1 = −5', 'good', {z: 26}))],
  },
  'shift-right': {
    hook: '>> keeps the sign. >>> pushes in a zero.',
    draw: (p) => p.rows([['-8 >> 1', '1111…100  =  −4', 'good'], ['-8 >>> 1', '0111…100  =  huge,\npositive', 'warn']], {z: 21, heads: ['-8 is 1111…1000', 'result']}),
  },
  'clear-lowest-bit': {
    hook: 'n & (n − 1) knocks off the last 1.',
    draw: ({q}) => [t(190, 60, 'n', {m: 1, z: 22, a: 'end'}), t(240, 60, '1 0 1 0 0 0', {m: 1, b: 1, z: 30, a: 'start'}), t(190, 115, 'n − 1', {m: 1, z: 22, a: 'end'}), t(240, 115, '1 0 0 1 1 1', {m: 1, b: 1, z: 30, a: 'start', c: BLUE}), line(100, 135, 520, 135, INK, {w: 3}), t(190, 190, 'n & (n−1)', {m: 1, z: 20, a: 'end'}), q(225, 150, 290, 62, t(240, 192, '1 0 0 0 0 0', {m: 1, b: 1, z: 30, a: 'start', c: GREEN}))],
  },
};

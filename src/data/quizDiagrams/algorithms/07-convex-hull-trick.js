import {t, box, line, dot, INK, GRAY, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  'lines-min': {
    hook: 'Many lines, and you walk on the lowest.',
    draw: ({q}) => [line(60, 210, 600, 60, BLUE), line(60, 70, 600, 190, AMBER), line(60, 130, 600, 130, GRAY), line(450, 35, 450, 235, INK, {d: 1}), t(465, 235, 'x', {b: 1, z: 20, a: 'start'}), t(60, 40, 'one line per j', {b: 1, z: 18, a: 'start'}), q(210, 192, 225, 45, t(322, 222, 'take the lowest at x', {b: 1, z: 20, c: GREEN})), q(425, 85, 50, 95, dot(450, 157, GREEN, 11))],
  },
  'lower-hull': {
    hook: 'Lowest value: look at the lower edge.',
    draw: (p) => p.rows([['lower hull', 'minimum of kx + b', 'good'], ['upper hull', 'maximum of kx + b', 'gray']], {m: 0, z: 22}),
  },
  'deque-monotone': {
    hook: 'The deque wants slopes in order.',
    draw: (p) => p.rows([['slopes come sorted', 'deque works', 'good'], ['slopes in any order', 'Li Chao, or sort first', 'bad']], {m: 0, z: 21}),
  },
  'moving-pointer': {
    hook: 'x only goes right, so the finger too.',
    draw: ({q, cells}) => [cells(['line 1', 'line 2', 'line 3', 'line 4'], {y: 55, h: 64, idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'the pointer never goes back: O(1) on average', 'good', {z: 21}))],
  },
  'li-chao-once': {
    hook: 'Two lines cross only once.',
    draw: ({q}) => [line(80, 200, 560, 60, BLUE), line(80, 70, 560, 190, AMBER), q(230, 85, 180, 95, dot(320, 135, GREEN, 11), t(320, 172, 'once at most', {b: 1, z: 21, c: GREEN}))],
  },
  'li-chao-midpoint': {
    hook: 'Better in the middle stays. The other goes down.',
    draw: ({q}) => [line(80, 190, 560, 80, BLUE), line(80, 90, 560, 160, AMBER), line(320, 30, 320, 225, INK, {d: 1}), t(320, 24, 'middle m', {b: 1, z: 18}), q(330, 165, 290, 60, box(330, 165, 290, 60, 'lower at m: stays here', 'good', {z: 21}))],
  },
  'li-chao-query': {
    hook: 'Ask everyone on the way down.',
    draw: ({q}) => [line(320, 45, 200, 115), line(320, 45, 440, 115, GRAY), line(200, 115, 270, 190), dot(320, 45, BLUE, 17), dot(200, 115, BLUE, 17), dot(440, 115, GRAY, 17), dot(270, 190, BLUE, 17), t(320, 220 + 8, 'x', {b: 1, z: 20}), q(345, 150, 275, 75, box(345, 150, 275, 75, 'min of all on the path', 'good', {z: 21}))],
  },
  'li-chao-when': {
    hook: 'Lines in any order, right now: Li Chao.',
    draw: (p) => p.rows([['slopes and x sorted', 'deque', 'gray'], ['any slope, online', 'Li Chao tree', 'good', 'b']], {m: 0, z: 22}),
  },
};

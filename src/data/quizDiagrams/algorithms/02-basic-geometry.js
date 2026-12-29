import {t, box, line, arrow, dot, INK, GRAY, RED, GREEN, BLUE} from '../kit.js';

export default {
  'dot-zero': {
    hook: 'Dot = 0: a perfect corner.',
    draw: ({q}) => [t(320, 40, 'a · b = 0', {m: 1, b: 1, z: 24}), q(170, 55, 300, 180, arrow(250, 215, 250, 75, BLUE), arrow(250, 215, 420, 215, GREEN), line(250, 190, 275, 190, INK), line(275, 190, 275, 215, INK), t(225, 100, 'a', {b: 1, z: 24}), t(425, 200, 'b', {b: 1, z: 24}), t(330, 175, '90°', {b: 1, z: 24}))],
  },
  'squared-length': {
    hook: 'A vector dotted with itself: length squared.',
    draw: ({q, chain}) => [t(320, 38, 'a = (3, 4)', {b: 1, z: 21, w: 600, m: 1}), chain([['a · a', 'good', 1, {m: 1, z: 21}], ['3·3 + 4·4', 'info', 0, {m: 1, z: 21}], ['25 = 5²', 'info', 0, {m: 1, z: 21}]], {y: 105, h: 80})],
  },
  'dot-negative': {
    hook: 'Minus: they look away from each other.',
    draw: ({q}) => [...[['a · b > 0', 'acute', 70], ['a · b = 0', '90°', 90], ['a · b < 0', 'obtuse', 130]].map(([s, a, g], i) => {const x = 110 + i * 200; const r = (g * Math.PI) / 180; return t(x, 40, s, {m: 1, b: 1, z: 20}) + (i < 2 ? '' : '') + [arrow(x, 160, x + 75, 160, i < 2 ? GRAY : RED), arrow(x, 160, +(x + 75 * Math.cos(r)).toFixed(1), +(160 - 75 * Math.sin(r)).toFixed(1), i < 2 ? GRAY : RED), t(x, 205, a, {b: 1, z: 21, c: i < 2 ? GRAY : RED})].map((e) => e).join('')}).map((e, i) => i < 2 ? e : t(510, 40, 'a · b < 0', {m: 1, b: 1, z: 20}) + q(420, 60, 200, 165, e))],
  },
  'dot-coordinates': {
    hook: 'Dot: same with same. x with x, y with y.',
    draw: (p) => p.rows([['a · b', 'a.x·b.x + a.y·b.y', 'good'], ['a × b', 'a.x·b.y − a.y·b.x', 'gray']], {z: 21, rm: 1, lw: 180}),
  },
  'cross-area': {
    hook: 'Cross = the area between them, with a plus or a minus.',
    draw: ({q}) => [arrow(90, 200, 290, 200, BLUE), arrow(90, 200, 170, 80, GREEN), t(300, 225, 'a', {b: 1, z: 22}), t(150, 75, 'b', {b: 1, z: 22}), q(185, 60, 435, 130, line(170, 80, 370, 80, GRAY), line(290, 200, 370, 80, GRAY), t(250, 145, 'area', {b: 1, z: 22, c: GREEN}), box(400, 70, 215, 100, '+ left turn\n− right turn', 'good', {z: 22}))],
  },
  'cross-zero': {
    hook: 'Cross = 0: no area, they lie on one line.',
    draw: ({q}) => [t(320, 40, 'cross(a, b) = 0', {m: 1, b: 1, z: 24}), q(60, 70, 520, 140, arrow(320, 110, 440, 80, BLUE), arrow(320, 110, 560, 50 + 0, GREEN), arrow(320, 110, 140, 155, RED), t(320, 205, 'same line: area 0', {b: 1, z: 23}))],
  },
  'left-of-line': {
    hook: 'Left turn: plus.',
    draw: ({q}) => [dot(170, 210, INK), dot(330, 70, INK), arrow(170, 210, 325, 75), t(145, 220, 'A', {b: 1, z: 22}), t(355, 70, 'B', {b: 1, z: 22}), dot(150, 90, BLUE), t(125, 88, 'C', {b: 1, z: 22, c: BLUE}), q(390, 90, 230, 100, box(390, 90, 230, 100, 'cross(B−A, C−A)\n> 0', 'good', {m: 1, z: 20}))],
  },
  'three-planes': {
    hook: 'Three walls that lean differently meet in one corner.',
    draw: (p) => p.rows([['triple(n1, n2, n3) = 0', 'no single point', 'bad', ''], ['triple(n1, n2, n3) ≠ 0', 'exactly one point', 'good', 'b']], {z: 19, lw: 330}),
  },
  'cross-3d': {
    hook: 'a × b stands up straight on the table of a and b.',
    draw: ({q}) => [arrow(300, 180, 480, 205, BLUE), arrow(300, 180, 170, 220, GREEN), t(500, 205, 'a', {b: 1, z: 22}), t(145, 222, 'b', {b: 1, z: 22}), q(200, 20, 420, 130, arrow(300, 180, 300, 50, RED), t(270, 60, 'a × b', {b: 1, z: 22, c: RED, a: 'end'}), box(350, 40, 260, 80, '90° to both', 'good', {z: 23}))],
  },
};

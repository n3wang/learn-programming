import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, axes, box, circle, dot, ground, label, line, path, plot} from './common.js';

const loop = (pts) => pts.map((p, i) => line(...p, ...pts[(i + 1) % pts.length], BLUE, {w: 7})).join('') + pts.map((p) => circle(...p, 9, '#fff', INK, 4)).join('');

export default {
  fivebar: {
    hook: 'F = 3(n−1) − 2j = 2.',
    draw: ({back}) => [
      ground(180, 460, 200),
      loop([[230, 190], [180, 100], [320, 40], [460, 100], [410, 190]]),
      back(label(90, 70, 'F = 2', GREEN, 30), label(555, 70, 'two inputs', GREEN, 20)),
    ],
  },
  noclose: {
    hook: 'The two circles miss: no assembly.',
    draw: ({back}) => [
      circle(200, 120, 70, 'none', BLUE, 3),
      circle(440, 120, 90, 'none', AMBER, 3),
      dot(200, 120, BLUE, 8),
      dot(440, 120, AMBER, 8),
      label(90, 40, 'coupler', BLUE, 18),
      label(575, 40, 'crank', AMBER, 18),
      back(arrow(272, 120, 348, 120, RED, {w: 3}), arrow(348, 120, 272, 120, RED, {w: 3}), label(310, 90, 'gap', RED, 22)),
    ],
  },
  circle: {
    hook: 'x, y, u, v, R: five unknowns, five positions.',
    draw: ({back}) => [
      circle(320, 130, 90, 'none', GRAY, 2),
      dot(320, 130, INK, 9),
      label(320, 155, 'fixed pivot G', GRAY, 16),
      [[320, 40], [398, 85], [398, 175]].map(([x, y]) => dot(x, y, BLUE, 8)).join(''),
      back([[242, 85], [242, 175]].map(([x, y]) => dot(x, y, GREEN, 8)).join(''), label(110, 130, '5 positions', GREEN, 24)),
    ],
  },
  dwell: {
    hook: 'Flat means resting: a dwell.',
    draw: ({back}) => [
      axes(70, 40, 500, 160, 'cam angle', 'y'),
      path('M70 200 C150 200 170 70 240 70 L360 70 C430 70 450 200 520 200 L570 200', 'none', BLUE, 4),
      line(240, 70, 360, 70, AMBER, {w: 9}),
      back(label(300, 46, 'dwell', GREEN, 24)),
    ],
  },
  roller: {
    hook: 'The roller centre traces the pitch curve.',
    draw: ({back}) => [
      path('M180 210 C220 120 420 120 460 210', 'none', INK, 5),
      circle(320, 108, 34, '#fff', BLUE, 4),
      box(312, 20, 16, 56, '', 'gray'),
      line(320, 76, 320, 106, GRAY, {w: 6}),
      label(520, 190, 'cam profile', GRAY, 16),
      back(path('M150 190 C210 75 430 75 490 190', 'none', RED, 3), dot(320, 108, RED, 9), label(470, 90, 'pitch curve', RED, 20)),
    ],
  },
};

import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, box, circle, dot, label, line, path} from './common.js';

const rect = (x, y, w, h, fill, stroke = 'none') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}" stroke-width="3"/>`;
const wave = (shift, c, w = 4) => path(
  Array.from({length: 61}, (_, k) => `${k ? 'L' : 'M'}${50 + k * 6} ${110 - 55 * Math.sin((k * 6 * Math.PI) / 180 + shift)}`).join(' '),
  'none', c, w,
);
const star = (cx, cy) => [
  arrow(cx, cy, cx + 80, cy, BLUE, {w: 6}),
  arrow(cx, cy, cx - 40, cy + 69, AMBER, {w: 6}),
  arrow(cx, cy, cx - 40, cy - 69, GREEN, {w: 6}),
];
const answer = (y, text, size = 36) => [rect(420, y - 34, 220, 68, '#ffffff'), label(530, y, text, GREEN, size)];

export default {
  constant: {
    hook: 'The ripples cancel.',
    draw: ({back}) => [
      wave(0, BLUE, 3), wave(2.094, AMBER, 3), wave(4.189, GREEN, 3),
      label(530, 100, 'total = ?', AMBER, 36),
      back(line(50, 25, 410, 25, RED, {w: 6}), answer(100, 'constant')),
    ],
  },
  angle: {
    hook: 'A third of a turn.',
    draw: ({back}) => [
      ...star(220, 105),
      label(530, 100, 'angle = ?', AMBER, 36),
      back(answer(100, '120°', 44)),
    ],
  },
  neutral: {
    hook: 'Three equal arrows close up.',
    draw: ({back}) => [
      ...star(220, 105),
      label(530, 100, 'sum = ?', AMBER, 36),
      back(answer(100, 'zero', 44)),
    ],
  },
  line: {
    hook: 'Root three.',
    draw: ({back}) => [
      line(150, 110, 330, 110, INK, {w: 4}),
      dot(150, 110, INK, 10), dot(330, 110, INK, 10),
      label(240, 60, 'phase 127 V', INK, 30),
      label(240, 165, 'line = ?', AMBER, 34),
      back(rect(150, 138, 180, 56, '#ffffff'), label(240, 165, '220 V', GREEN, 36)),
    ],
  },
  delta: {
    hook: 'A difference of two currents.',
    draw: ({back}) => [
      line(130, 170, 340, 170, INK, {w: 5}),
      line(130, 170, 235, 30, INK, {w: 5}),
      line(340, 170, 235, 30, INK, {w: 5}),
      label(530, 70, 'line I =', AMBER, 34),
      label(530, 125, '? × phase I', AMBER, 30),
      back(rect(400, 30, 240, 130, '#ffffff'), label(530, 100, '√3 ×', GREEN, 46)),
    ],
  },
  sequence: {
    hook: 'a, b, c in turn.',
    draw: ({back}) => [
      wave(0, BLUE), wave(-2.094, AMBER),
      label(440, 40, 'a', BLUE, 34),
      label(440, 90, 'b', AMBER, 34),
      label(550, 130, 'b ?', AMBER, 36),
      back(answer(130, 'lags 120°', 32)),
    ],
  },
  impedance: {
    hook: 'Same road, more resistance.',
    draw: ({back}) => [
      line(60, 100, 120, 100, INK, {w: 4}),
      box(120, 70, 110, 60, 'Zl', 'gray'),
      line(230, 100, 280, 100, INK, {w: 4}),
      box(280, 70, 110, 60, 'Z', 'gray'),
      line(390, 100, 420, 100, INK, {w: 4}),
      label(530, 100, 'total = ?', AMBER, 34),
      back(answer(100, 'Zl + Z', 36)),
    ],
  },
};

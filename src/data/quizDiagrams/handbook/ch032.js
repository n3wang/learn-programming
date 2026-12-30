import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, axes, box, circle, dot, ground, label, line, path, plot} from './common.js';

const wallBricks = () => [0, 1, 2, 3].map((row) => Array.from({length: 4}, (_, i) => box(150 + i * 86 + (row % 2 ? 43 : 0), 40 + row * 40, 82, 36, '', 'gray')).join('')).join('');

export default {
  mortar: {
    hook: 'MaSoNwOrk: M is strongest.',
    draw: ({back}) => [
      ['O', 'N', 'S', 'M'].map((s, i) => box(80 + i * 130, 80, 90, 80, s, 'gray', {z: 34})).join(''),
      back(box(470, 80, 90, 80, 'M', 'good', {z: 34}), arrow(90, 200, 560, 200, GREEN, {w: 5}), label(320, 224, 'stronger', GREEN, 22)),
    ],
  },
  joints: {
    hook: 'A crack runs straight along a joint.',
    draw: ({back}) => [
      wallBricks(),
      label(320, 222, 'bed joints are horizontal', GRAY, 20),
      back(line(150, 118, 536, 118, RED, {w: 7}), arrow(110, 118, 110, 45, BLUE, {w: 4}), arrow(110, 118, 110, 195, BLUE, {w: 4})),
    ],
  },
  cracked: {
    hook: 'Cracked: the bar does the pulling.',
    draw: ({back}) => [
      box(220, 30, 120, 180, '', 'gray'),
      line(200, 90, 420, 90, GRAY, {w: 3, dash: 1}),
      circle(280, 182, 14, INK, INK, 2),
      back([120, 140, 160, 182, 200].map((y) => line(220, y, 260, y - 6, RED, {w: 2})).join(''), arrow(296, 182, 420, 182, RED, {w: 6}), label(500, 182, 'steel only', RED, 24)),
    ],
  },
  modular: {
    hook: 'n times the steel area, as masonry.',
    draw: ({back}) => [
      circle(150, 120, 18, INK, INK, 2),
      label(150, 160, 'As', INK, 22),
      arrow(230, 120, 330, 120, INK, {w: 4}),
      back(box(370, 100, 220, 40, '', 'info'), label(480, 170, 'n·As', GREEN, 30)),
    ],
  },
  slender: {
    hook: 'Taller walls buckle sooner.',
    draw: ({back}) => [
      ground(100, 540, 215),
      box(170, 115, 30, 100, '', 'gray'),
      box(420, 15, 30, 200, '', 'gray'),
      label(185, 96, 'h', INK, 22),
      label(478, 110, '2h', INK, 22),
      back(path('M435 20 Q490 115 435 210', 'none', RED, 3), label(540, 60, 'less load', RED, 22)),
    ],
  },
};

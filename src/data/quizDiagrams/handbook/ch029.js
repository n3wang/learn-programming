import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, axes, box, circle, dot, ground, label, line, path, plot} from './common.js';

export default {
  factors: {
    hook: '1.2 D + 1.6 L',
    draw: ({back}) => [
      box(90, 150, 130, 50, 'D = 30', 'gray', {z: 22}),
      box(90, 40, 130, 100, 'L = 90', 'info', {z: 22}),
      label(300, 120, '→', INK, 40),
      back(box(380, 70, 220, 100, 'Pu = 180', 'bad', {z: 30})),
    ],
  },
  shearlag: {
    hook: 'The loose leg lags behind.',
    draw: ({back}) => [
      box(50, 70, 150, 120, '', 'gray'),
      box(130, 130, 420, 34, '', 'info'),
      box(130, 84, 420, 30, '', 'info'),
      label(410, 62, 'free leg', INK, 18),
      label(120, 214, 'gusset', GRAY, 18),
      arrow(550, 147, 620, 147, RED, {w: 5}),
      back([145, 175, 205].map((x) => path(`M${x} 140 Q${x + 80} 100 ${x + 170} 99`, 'none', AMBER, 3)).join(''), label(420, 210, 'shear lag', RED, 26)),
    ],
  },
  ltb: {
    hook: 'Brace the compression side.',
    draw: ({back}) => [
      label(150, 30, 'end view', GRAY, 18),
      [line(110, 60, 190, 60, GRAY, {w: 7}), line(150, 60, 150, 180, GRAY, {w: 7}), line(110, 180, 190, 180, GRAY, {w: 7})].join(''),
      arrow(230, 120, 330, 120, INK, {w: 4}),
      path('M390 72 L468 52 M429 62 Q450 130 440 180 M400 180 L480 180', 'none', AMBER, 7),
      back(box(500, 36, 120, 44, 'brace', 'good', {z: 22}), arrow(500, 58, 478, 56, GREEN, {w: 5})),
    ],
  },
  throat: {
    hook: 'Throat = 0.707 w',
    draw: ({back}) => [
      path('M220 40 L220 190 L370 190 Z', '#e5e7eb', INK, 4),
      label(196, 115, 'w', INK, 24),
      label(295, 214, 'w', INK, 24),
      back(line(220, 190, 295, 115, RED, {w: 5}), label(440, 100, '0.707 w', RED, 30)),
    ],
  },
  slip: {
    hook: 'Clamp hard so plates cannot slide.',
    draw: ({back}) => [
      box(90, 100, 300, 30, '', 'gray'),
      box(250, 132, 300, 30, '', 'gray'),
      box(305, 74, 40, 24, '', 'info'),
      box(305, 164, 40, 24, '', 'info'),
      arrow(90, 115, 40, 115, BLUE, {w: 5}),
      arrow(550, 147, 600, 147, BLUE, {w: 5}),
      back(arrow(325, 24, 325, 70, RED, {w: 6}), arrow(325, 236, 325, 192, RED, {w: 6}), label(470, 60, 'clamp', RED, 28)),
    ],
  },
};

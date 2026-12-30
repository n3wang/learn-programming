import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, axes, box, circle, dot, ground, label, line, path, plot} from './common.js';

export default {
  biot: {
    hook: 'Even all the way through.',
    draw: ({back}) => [
      circle(320, 120, 60, '#fdba74', INK, 4),
      ...[[210, 120, 150, 120], [430, 120, 490, 120]].map(([a, b, c, d]) => arrow(a, b, c, d, RED, {w: 4})),
      label(520, 45, 'Bi = 0.01', INK, 28),
      back(label(320, 215, 'one temperature', GREEN, 28)),
    ],
  },
  prandtl: {
    hook: 'Heat races ahead.',
    draw: ({back}) => [
      line(60, 195, 560, 195, INK, {w: 8}),
      label(320, 225, 'hot plate, liquid metal', INK, 22),
      back(
        path('M60 195 Q 250 150, 540 140', 'none', BLUE, 5),
        label(590, 140, 'velocity', BLUE, 20),
        path('M60 195 Q 220 60, 540 35', 'none', RED, 5),
        label(590, 35, 'thermal', RED, 20),
      ),
    ],
  },
  fourth: {
    hook: 'Two, four times over.',
    draw: ({back}) => [
      circle(180, 115, 34, '#fca5a5', RED, 4),
      circle(460, 115, 34, '#fde68a', AMBER, 4),
      label(180, 185, 'T', INK, 30),
      label(460, 185, '2T', INK, 30),
      back(label(180, 40, 'E', INK, 30), label(460, 40, '16 E', GREEN, 34)),
    ],
  },
  view: {
    hook: 'Areas weigh the factors.',
    draw: ({back}) => [
      circle(320, 118, 100, 'none', INK, 6),
      circle(320, 118, 25, '#fdba74', INK, 4),
      label(470, 60, '2: area 4A', INK, 24, 'start'),
      label(150, 118, '1: area A', INK, 24, 'end'),
      back(label(500, 180, 'F₂₁ = 0.25', GREEN, 28, 'start')),
    ],
  },
  drop: {
    hook: 'Bare metal between the drops.',
    draw: ({back}) => [
      line(160, 20, 160, 215, INK, {w: 8}),
      path('M164 20 Q 190 120, 205 215 L164 215 Z', '#bfdbfe', BLUE, 3),
      line(440, 20, 440, 215, INK, {w: 8}),
      ...[[452, 45, 9], [455, 90, 13], [458, 140, 15], [453, 185, 9]].map(([x, y, s]) => circle(x, y, s, '#bfdbfe', BLUE, 3)),
      label(110, 120, 'film', INK, 24),
      label(520, 120, 'drops', INK, 24),
      back(label(540, 40, 'higher h', GREEN, 24)),
    ],
  },
  burnout: {
    hook: 'Over the top, then far away.',
    draw: ({back}) => [
      axes(80, 25, 470, 170, 'ΔT', 'q'),
      path('M80 190 C 150 180, 190 60, 260 60 S 320 150, 380 150 C 430 150, 470 90, 530 40', 'none', INK, 4),
      dot(260, 60, RED, 10),
      back(line(262, 60, 510, 60, GREEN, {w: 4, dash: true}), arrow(470, 60, 512, 60, GREEN, {w: 4}), label(390, 35, 'jump', GREEN, 26)),
    ],
  },
  vent: {
    hook: 'Something is in the way.',
    draw: ({back}) => [
      line(520, 30, 520, 210, BLUE, {w: 10}),
      label(570, 120, 'cold', BLUE, 24),
      arrow(100, 120, 300, 120, GRAY, {w: 6}),
      label(190, 90, 'vapour', INK, 24),
      back(...[[470, 50], [495, 80], [460, 100], [490, 125], [465, 150], [498, 170], [470, 195]].map(([x, y]) => dot(x, y, AMBER, 10)), label(390, 35, 'trapped air', AMBER, 24)),
    ],
  },
};

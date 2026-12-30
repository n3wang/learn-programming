import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, axes, box, circle, dot, ground, label, line, path, plot} from './common.js';

export default {
  grow: {
    hook: 'The wall keeps slowing more fluid.',
    draw: ({back}) => [
      line(80, 180, 580, 180, INK, {w: 8}),
      [60, 100, 140].map((y) => arrow(20, y, 74, y, BLUE, {w: 4})).join(''),
      label(330, 40, 'layer thickness?', INK, 24),
      back(path('M80 180 Q200 130 560 100', 'none', RED, 5), label(520, 140, 'thicker', RED, 24)),
    ],
  },
  hydraulic: {
    hook: 'Area over wetted perimeter.',
    draw: ({back}) => [
      circle(200, 120, 85, '#dbeafe', INK, 6),
      line(115, 120, 285, 120, GRAY, {w: 2, dash: 1}),
      label(200, 100, 'D', INK, 28),
      label(440, 90, 'R = A / WP', INK, 28),
      back(label(440, 150, '= D/4', GREEN, 36)),
    ],
  },
  rough: {
    hook: 'The curves go flat.',
    draw: ({back}) => [
      axes(100, 30, 440, 160, 'Re', 'f'),
      plot(110, 40, 400, 150, (u) => 0.45 + 0.45 * Math.exp(-5 * u), BLUE, 4),
      plot(110, 40, 400, 150, (u) => 0.25 + 0.6 * Math.exp(-4 * u), BLUE, 4),
      back(label(440, 75, 'ε/D larger', RED, 22), label(440, 180, 'ε/D smaller', GREEN, 22)),
    ],
  },
  lift: {
    hook: 'Height and friction both.',
    draw: ({back}) => [
      box(60, 140, 110, 60, '', 'info'),
      box(450, 30, 110, 60, '', 'info'),
      line(170, 180, 450, 70, INK, {w: 8}),
      circle(230, 156, 20, AMBER, INK, 3),
      label(120, 100, '15 m up', INK, 22),
      label(390, 160, 'friction 17 m', INK, 22),
      back(label(250, 45, 'H = 32 m', GREEN, 34)),
    ],
  },
  transition: {
    hook: 'Between 2000 and 4000 it can go either way.',
    draw: ({back}) => [
      line(40, 120, 600, 120, GRAY, {w: 4}),
      [['2000', 220], ['4000', 420]].map(([s, x]) => [line(x, 105, x, 135, INK, {w: 5}), label(x, 160, s, INK, 22)]),
      dot(320, 120, RED, 14),
      label(320, 60, 'Re = 3000', RED, 26),
      back(label(120, 90, 'laminar', BLUE, 22), label(520, 90, 'turbulent', RED, 22), label(320, 200, 'transition', GREEN, 28)),
    ],
  },
};

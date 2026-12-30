import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, axes, box, circle, dot, ground, label, line, path, plot} from './common.js';

const split = () => [
  circle(150, 120, 38, '#fde68a', AMBER, 4),
  arrow(195, 100, 280, 65, AMBER, {w: 5}),
  arrow(195, 140, 280, 175, AMBER, {w: 5}),
  circle(310, 55, 22, '#fde68a', AMBER, 3),
  circle(310, 185, 22, '#fde68a', AMBER, 3),
  dot(50, 120, BLUE, 8),
  arrow(62, 120, 105, 120, BLUE, {w: 3}),
];

export default {
  delayed: {
    hook: 'Latecomers give you time.',
    draw: ({back}) => [
      ...split(),
      dot(250, 120, BLUE, 8),
      label(255, 110, 'at once', BLUE, 20),
      back(arrow(335, 185, 500, 185, GREEN, {w: 3}), dot(515, 185, GREEN, 9), label(440, 165, 'seconds later', GREEN, 24)),
    ],
  },
  moderate: {
    hook: 'Bump into something light.',
    draw: ({back}) => [
      ...[230, 310, 390].map((x, i) => circle(x, 80 + (i % 2) * 80, 20, '#dbeafe', BLUE, 3)),
      dot(90, 120, RED, 9),
      label(90, 100, 'fast', RED, 24),
      path('M100 120 L215 90 L300 145 L378 92 L470 130', 'none', INK, 3),
      back(dot(485, 133, GREEN, 9), label(510, 110, 'slow', GREEN, 26)),
    ],
  },
  leak: {
    hook: 'Small things lose more.',
    draw: ({back}) => [
      circle(180, 120, 85, '#fde68a', AMBER, 4),
      circle(450, 120, 35, '#fde68a', AMBER, 4),
      arrow(180, 120, 230, 90, INK, {w: 3}),
      arrow(450, 120, 540, 75, INK, {w: 3}),
      back(label(450, 195, 'leaks out', RED, 26), label(180, 225, 'stays in', GREEN, 24)),
    ],
  },
  candu: {
    hook: 'Heavy water wastes nothing.',
    draw: ({back}) => [
      box(120, 70, 140, 110, '0.7 % U-235', 'gray'),
      label(410, 115, 'in which', INK, 24),
      label(410, 150, 'moderator?', AMBER, 26),
      back(`<rect x="300" y="85" width="230" height="80" fill="#fff"/>`, label(415, 135, 'D₂O', GREEN, 40)),
    ],
  },
  loops: {
    hook: 'Two loops, clean turbine.',
    draw: ({back}) => [
      box(60, 70, 100, 110, 'core', 'warn'),
      box(280, 70, 90, 110, '?', 'gray'),
      box(490, 90, 110, 70, 'turbine', 'info'),
      line(165, 90, 275, 90, RED, {w: 5}),
      line(165, 160, 275, 160, RED, {w: 5}),
      line(375, 100, 485, 100, BLUE, {w: 5}),
      line(375, 150, 485, 150, BLUE, {w: 5}),
      back(box(280, 70, 90, 110, 'steam gen', 'good'), label(325, 215, 'PWR', GREEN, 28)),
    ],
  },
  decay: {
    hook: 'Off is not cold.',
    draw: ({back}) => [
      axes(100, 30, 440, 160, 'time after shutdown', 'power'),
      line(100, 45, 200, 45, BLUE, {w: 6}),
      line(200, 45, 200, 165, BLUE, {w: 6}),
      label(200, 28, 'off', RED, 22),
      back(path('M200 165 C 260 180 340 185 520 187', 'none', AMBER, 6), label(360, 110, 'a few percent, then slowly less', GREEN, 24)),
    ],
  },
  dose: {
    hook: 'One for the public, fifty for the job.',
    draw: ({back}) => [
      label(180, 80, 'public', INK, 28),
      label(460, 80, 'worker', INK, 28),
      circle(180, 130, 24, '#dbeafe', BLUE, 3),
      circle(460, 130, 24, '#fee2e2', RED, 3),
      back(label(180, 200, '1 mSv', GREEN, 30), label(460, 200, '50 mSv', GREEN, 30)),
    ],
  },
};

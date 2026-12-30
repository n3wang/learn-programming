import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, axes, box, circle, dot, label, line, path} from './common.js';

const coils = (x, y, n = 4) => path(`M${x} ${y}` + ' q 10 -28 20 0'.repeat(n), 'none', INK, 5);

export default {
  series: {
    hook: 'Same current twice: torque squared.',
    draw: ({back}) => [
      axes(160, 25, 320, 170, 'torque', 'speed'),
      path('M165 70 L470 95', 'none', BLUE, 5),
      path('M190 35 Q 220 150 470 175', 'none', RED, 5),
      label(545, 95, 'A', BLUE, 28),
      label(545, 180, 'B', RED, 28),
      back(label(410, 128, 'B = series', GREEN, 30)),
    ],
  },
  sync: {
    hook: '120 f over poles.',
    draw: ({back}) => [
      circle(230, 120, 80, '#f3f4f6', INK, 5),
      ...[0, 1, 2, 3].map((i) => dot(230 + 58 * Math.cos((i * Math.PI) / 2), 120 + 58 * Math.sin((i * Math.PI) / 2), i % 2 ? RED : BLUE, 16)),
      label(450, 100, '60 Hz, 4 poles', INK, 28),
      back(label(450, 160, '1800 rpm', GREEN, 36)),
    ],
  },
  negslip: {
    hook: 'Overrun the field to generate.',
    draw: ({back}) => [
      label(150, 75, 'field', BLUE, 28),
      arrow(220, 70, 420, 70, BLUE, {w: 10}),
      label(150, 165, 'rotor', AMBER, 28),
      label(520, 165, '?', INK, 40),
      back(arrow(220, 160, 480, 160, AMBER, {w: 10}), label(320, 220, 'rotor ahead: generating', GREEN, 28)),
    ],
  },
  rotorR: {
    hook: 'More rotor R, peak slides left.',
    draw: ({back}) => [
      axes(160, 25, 320, 170, 'speed', 'torque'),
      path('M165 160 Q 330 140 390 55 Q 430 30 470 195', 'none', BLUE, 5),
      back(path('M165 90 Q 220 40 270 55 Q 400 100 470 195', 'none', RED, 5), arrow(380, 45, 285, 45, GREEN, {w: 5}), label(565, 100, 'more R', RED, 24)),
    ],
  },
  delta: {
    hook: 'Sine peaks at ninety.',
    draw: ({back}) => [
      axes(120, 25, 400, 165, 'δ', 'P'),
      path('M120 190 Q 320 -90 520 190', 'none', BLUE, 5),
      label(120, 225, '0°', INK, 22),
      label(520, 225, '180°', INK, 22),
      back(line(320, 50, 320, 190, GREEN, {w: 4, dash: true}), label(320, 225, '90°', GREEN, 28)),
    ],
  },
  over: {
    hook: 'Over-excited motor acts like a capacitor.',
    draw: ({back}) => [
      box(60, 80, 160, 80, 'grid', 'gray'),
      box(420, 80, 160, 80, 'motor', 'info'),
      arrow(220, 100, 418, 100, BLUE, {w: 8}),
      label(320, 70, 'real power', BLUE, 24),
      label(320, 190, 'reactive ?', INK, 26),
      back(arrow(418, 145, 222, 145, GREEN, {w: 8}), label(320, 225, 'vars flow back to grid', GREEN, 26)),
    ],
  },
  srm: {
    hook: 'Just toothed iron.',
    draw: ({back}) => [
      circle(320, 120, 100, '#e5e7eb', INK, 5),
      circle(320, 120, 68, '#fff', INK, 3),
      `<g transform="rotate(30 320 120)"><rect x="256" y="102" width="128" height="36" fill="#9ca3af" stroke="${INK}" stroke-width="3"/><rect x="302" y="56" width="36" height="128" fill="#9ca3af" stroke="${INK}" stroke-width="3"/></g>`,
      back(label(530, 100, 'no coils', GREEN, 30), label(530, 145, 'no magnets', GREEN, 30)),
    ],
  },
  hall: {
    hook: 'Three sensors, six steps.',
    draw: ({back}) => [
      circle(240, 120, 70, '#fde68a', INK, 5),
      label(240, 130, 'rotor', INK, 26),
      label(470, 125, 'position?', INK, 30),
      back(...[-90, 30, 150].map((a) => dot(240 + 95 * Math.cos((a * Math.PI) / 180), 120 + 95 * Math.sin((a * Math.PI) / 180), GREEN, 15)), label(470, 185, '3 Hall', GREEN, 30)),
    ],
  },
  angle45: {
    hook: 'Sine of twice the angle.',
    draw: ({back}) => [
      arrow(200, 190, 440, 190, INK, {w: 4}),
      arrow(200, 190, 200, 20, INK, {w: 4}),
      label(465, 195, 'd', INK, 28),
      label(175, 35, 'q', INK, 28),
      label(520, 80, 'ε = ?', AMBER, 34),
      back(arrow(200, 190, 340, 50, GREEN, {w: 8}), label(300, 165, '45°', GREEN, 30)),
    ],
  },
  shade: {
    hook: 'Flux drifts to the shade.',
    draw: ({back}) => [
      `<rect x="180" y="50" width="280" height="70" fill="#d1d5db" stroke="${INK}" stroke-width="4"/>`,
      `<rect x="370" y="45" width="30" height="80" fill="${AMBER}"/>`,
      label(260, 95, 'unshaded', INK, 24),
      label(500, 95, 'ring', AMBER, 26),
      circle(320, 180, 40, '#fff', INK, 5),
      back(arrow(230, 150, 420, 150, GREEN, {w: 9}), label(500, 190, 'this way', GREEN, 28)),
    ],
  },
};

import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, axes, box, circle, dot, label, line, path} from './common.js';

export default {
  algorithm: {
    hook: 'Balance, rate, stoichiometry, combine.',
    draw: ({back}) => [
      box(20, 85, 140, 70, 'balance', 'info'),
      box(180, 85, 140, 70, '?', 'warn'),
      box(340, 85, 140, 70, '…', 'plain'),
      box(500, 85, 130, 70, '…', 'plain'),
      arrow(162, 120, 178, 120, INK, {w: 4}),
      arrow(322, 120, 338, 120, INK, {w: 4}),
      arrow(482, 120, 498, 120, INK, {w: 4}),
      back(box(180, 85, 140, 70, 'rate law', 'good'), box(340, 85, 140, 70, 'stoich', 'good'), box(500, 85, 130, 70, 'combine', 'good')),
    ],
  },
  sizing: {
    hook: 'Tube beats tank.',
    draw: ({back}) => [
      `<rect x="80" y="60" width="150" height="120" rx="14" fill="#fde68a" stroke="${INK}" stroke-width="4"/>`,
      label(155, 215, 'tank', INK, 28),
      line(155, 40, 155, 135, INK, {w: 5}),
      line(130, 135, 180, 135, INK, {w: 8}),
      `<rect x="330" y="95" width="240" height="50" fill="#93c5fd" stroke="${INK}" stroke-width="4"/>`,
      label(450, 215, 'tube', INK, 28),
      back(label(450, 70, 'smaller', GREEN, 34)),
    ],
  },
  order: {
    hook: 'One over C climbs: second.',
    draw: ({back}) => [
      axes(160, 25, 320, 170, 't', '1/C_A'),
      path('M170 160 L460 50', 'none', BLUE, 5),
      label(550, 100, 'order?', AMBER, 30),
      back(label(550, 150, '2', GREEN, 40)),
    ],
  },
  epsilon: {
    hook: 'Fewer moles, less flow.',
    draw: ({back}) => [
      ...[150, 190, 230].map((x, i) => circle(x, 100, 18, i < 2 ? '#93c5fd' : '#fca5a5', INK, 3)),
      arrow(280, 100, 380, 100, INK, {w: 6}),
      circle(440, 100, 26, '#86efac', INK, 4),
      label(320, 190, 'gas flow rate?', INK, 30),
      back(label(320, 45, '3 mol → 1 mol: shrinks', GREEN, 28)),
    ],
  },
  drop: {
    hook: 'Lost pressure costs catalyst.',
    draw: ({back}) => [
      axes(160, 25, 320, 170, 'catalyst', 'conversion'),
      path('M165 190 Q 240 70 470 50', 'none', GRAY, 5),
      label(550, 55, 'ideal', GRAY, 26),
      back(path('M165 190 Q 260 110 470 105', 'none', RED, 5), label(550, 110, 'real', RED, 28)),
    ],
  },
  semibatch: {
    hook: 'Drip the trouble-maker.',
    draw: ({back}) => [
      `<rect x="220" y="90" width="200" height="120" rx="16" fill="#dbeafe" stroke="${INK}" stroke-width="4"/>`,
      label(320, 165, 'A', INK, 40),
      label(500, 50, 'how to add B?', AMBER, 26),
      back(...[40, 62, 84].map((y) => dot(320, y, RED, 7)), label(190, 50, 'B slowly', GREEN, 30)),
    ],
  },
  steady: {
    hook: 'Line through an S.',
    draw: ({back}) => [
      axes(120, 25, 400, 170, 'T', 'X'),
      path('M120 190 C 320 190 260 40 520 35', 'none', BLUE, 5),
      line(150, 195, 470, 25, RED, {w: 4}),
      back(dot(160, 190, GREEN, 9), dot(316, 107, GREEN, 9), dot(432, 45, GREEN, 9), label(565, 110, '3', GREEN, 40)),
    ],
  },
};

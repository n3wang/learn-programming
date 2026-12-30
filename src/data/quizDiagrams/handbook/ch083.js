import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, axes, box, circle, dot, label, line, path} from './common.js';

const rect = (x, y, w, h, fill, stroke = 'none') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}" stroke-width="3"/>`;
const car = (x, y, c = BLUE) => [rect(x, y, 36, 18, c), circle(x + 8, y + 19, 5, INK, INK, 1), circle(x + 28, y + 19, 5, INK, INK, 1)].join('');

export default {
  work: {
    hook: 'Same road, new skin.',
    draw: ({back}) => [
      rect(100, 130, 440, 40, '#a8a29e'),
      rect(100, 105, 260, 25, '#1f2937'),
      arrow(470, 60, 390, 115, AMBER, {w: 6}),
      label(500, 45, 'new layer', AMBER, 28),
      back(label(320, 215, 'resurfacing', GREEN, 34)),
    ],
  },
  class: {
    hook: 'Move far or stop often.',
    draw: ({back}) => [
      rect(40, 60, 560, 30, '#374151'),
      rect(40, 160, 560, 18, '#9ca3af'),
      ...[90, 170, 250, 330, 410, 490].map((x) => rect(x, 182, 36, 30, '#fcd34d', INK)),
      label(320, 40, 'which road is for moving through?', INK, 26),
      back(label(320, 125, 'the arterial', GREEN, 34)),
    ],
  },
  los: {
    hook: 'A is empty, F is jammed.',
    draw: ({back}) => [
      rect(30, 50, 580, 55, '#e5e7eb'),
      car(80, 68),
      car(420, 68),
      rect(30, 140, 580, 55, '#e5e7eb'),
      ...Array.from({length: 13}, (_, i) => car(40 + i * 43, 158, RED)),
      label(320, 35, 'which is F?', INK, 26),
      back(label(320, 130, 'A above, F below', GREEN, 28)),
    ],
  },
  flow: {
    hook: 'Crowding times speed.',
    draw: ({back}) => [
      box(40, 80, 180, 80, '24 per mile', 'info'),
      label(265, 135, '×', INK, 44),
      box(310, 80, 180, 80, '68.5 mph', 'info'),
      label(550, 135, '= ?', AMBER, 40),
      back(label(320, 205, '1644 per hour', GREEN, 34)),
    ],
  },
  signal: {
    hook: 'Waiting time is the grade.',
    draw: ({back}) => [
      rect(470, 40, 60, 150, '#111827'),
      circle(500, 70, 18, RED, INK, 2),
      circle(500, 115, 18, '#4b5563', INK, 2),
      circle(500, 160, 18, '#4b5563', INK, 2),
      car(360, 160),
      car(300, 160),
      car(240, 160),
      label(180, 70, 'graded by?', AMBER, 32),
      back(label(180, 120, 'seconds stopped', GREEN, 30)),
    ],
  },
  walk: {
    hook: 'Slow walkers need longer.',
    draw: ({back}) => [
      rect(230, 30, 180, 190, '#d1d5db'),
      ...[50, 90, 130, 170].map((y) => rect(245, y, 150, 18, '#ffffff')),
      circle(280, 110, 14, AMBER, INK, 3),
      arrow(300, 110, 385, 110, AMBER, {w: 6}),
      label(520, 110, 'sets what?', INK, 30),
      back(label(105, 110, 'signal timing', GREEN, 30)),
    ],
  },
  context: {
    hook: 'Fit the road to the place.',
    draw: ({back}) => [
      path('M40 190 C 160 120 240 200 340 140 C 430 90 520 150 600 110', 'none', GRAY, 22),
      ...[[140, 90], [180, 110], [460, 190], [500, 200]].map(([a, b]) => circle(a, b, 22, '#86efac', GREEN, 3)),
      rect(300, 60, 50, 45, '#fcd34d', INK),
      back(label(320, 40, 'context sensitive design', GREEN, 30)),
    ],
  },
};

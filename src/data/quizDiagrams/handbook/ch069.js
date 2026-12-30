import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, axes, box, circle, dot, ground, label, line, path, plot} from './common.js';

const comp = (x) => path(`M${x} 70 L${x + 110} 95 V145 L${x} 170 Z`, '#dbeafe', BLUE, 4);
const turb = (x) => path(`M${x} 95 L${x + 110} 70 V170 L${x} 145 Z`, '#fee2e2', RED, 4);

export default {
  core: {
    hook: 'Squeeze, burn, spin.',
    draw: ({back}) => [
      comp(120),
      box(265, 45, 110, 50, '?', 'warn'),
      turb(410),
      line(230, 120, 410, 120, INK, {w: 10}),
      back(box(265, 45, 110, 50, 'combustor', 'warn'), label(320, 205, 'gas generator', GREEN, 28)),
    ],
  },
  ratio: {
    hook: 'Squeeze harder.',
    draw: ({back}) => [
      axes(130, 25, 380, 170, 'pressure ratio', 'ideal efficiency'),
      back(path('M140 190 C 170 90 260 60 500 45', 'none', BLUE, 6), label(340, 120, 'r only', GREEN, 30)),
    ],
  },
  regen: {
    hook: 'Recycle the exhaust heat.',
    draw: ({back}) => [
      box(250, 90, 140, 70, 'exchanger', 'gray'),
      arrow(100, 110, 246, 110, BLUE, {w: 6}),
      arrow(394, 110, 540, 110, BLUE, {w: 6}),
      arrow(540, 145, 394, 145, RED, {w: 6}),
      arrow(246, 145, 100, 145, RED, {w: 6}),
      label(150, 90, 'compressed air', BLUE, 22),
      label(500, 185, 'exhaust', RED, 22),
      back(label(320, 50, 'preheat: less fuel', GREEN, 28)),
    ],
  },
  after: {
    hook: 'Light it again.',
    draw: ({back}) => [
      turb(130),
      path('M240 70 H440 L520 100 V140 L440 170 H240 Z', '#f3f4f6', INK, 4),
      path('M300 120 q40 -40 90 0 q-20 -8 -30 8 q-20 -14 -60 -8', '#f97316', RED, 2),
      arrow(525, 120, 600, 120, RED, {w: 10}),
      back(label(340, 45, 'second burn after the turbine', GREEN, 26)),
    ],
  },
  stack: {
    hook: 'Sum minus product.',
    draw: ({back}) => [
      circle(230, 70, 40, '#fee2e2', RED, 4),
      circle(230, 170, 40, '#dbeafe', BLUE, 4),
      label(230, 78, '40 %', INK, 24),
      label(230, 178, '30 %', INK, 24),
      arrow(230, 112, 230, 127, AMBER, {w: 6}),
      back(label(450, 125, '40 + 30 − 12', GREEN, 30)),
    ],
  },
  stall: {
    hook: 'The flow lets go.',
    draw: ({back}) => [
      path('M180 160 Q 280 60 450 90 Q 320 95 180 160 Z', '#e5e7eb', INK, 4),
      path('M80 150 Q 250 50 330 55', 'none', BLUE, 4),
      back(path('M330 55 q50 -20 45 15 q-5 25 -30 5 M370 40 q60 -5 45 30', 'none', RED, 4), label(510, 60, 'separation', RED, 26)),
    ],
  },
  start: {
    hook: 'Quick off the mark.',
    draw: ({back}) => [
      circle(200, 120, 70, '#fff', INK, 5),
      line(200, 120, 200, 70, INK, {w: 5}),
      line(200, 120, 240, 120, RED, {w: 5}),
      label(440, 100, 'steam plant: hours', INK, 26),
      label(440, 150, 'gas turbine: ?', AMBER, 26),
      back(`<rect x="340" y="125" width="220" height="36" fill="#fff"/>`, label(440, 150, 'gas turbine: minutes', GREEN, 26)),
    ],
  },
};

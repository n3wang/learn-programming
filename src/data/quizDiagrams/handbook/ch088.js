import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, box, circle, dot, label, line, path} from './common.js';

const rect = (x, y, w, h, fill, stroke = 'none') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}" stroke-width="3"/>`;

export default {
  indicator: {
    hook: 'A canary, not the culprit.',
    draw: ({back}) => [
      box(60, 70, 200, 80, 'coliforms found', 'warn'),
      arrow(270, 110, 370, 110, GRAY, {w: 5}),
      box(380, 70, 200, 80, '?', 'gray'),
      back(box(380, 70, 200, 80, 'pathogens may be', 'bad')),
    ],
  },
  mixing: {
    hook: 'Neutralize in a flash.',
    draw: ({back}) => [
      circle(180, 110, 70, '#dbeafe', INK),
      path('M140 110 q 40 -40 80 0 q -40 40 -80 0', 'none', BLUE, 5),
      label(450, 90, 'mixing time', INK, 28),
      label(450, 140, '?', AMBER, 40),
      back(rect(380, 108, 140, 62, '#ffffff'), label(450, 140, '< 1 s', GREEN, 38)),
    ],
  },
  overflow: {
    hook: 'Flow over plan area.',
    draw: ({back}) => [
      path('M100 90 L440 90 L520 50 L180 50 Z', '#bfdbfe', INK, 4),
      label(310, 70, '300 m²', INK, 24),
      rect(100, 90, 340, 80, '#dbeafe', INK),
      arrow(20, 130, 95, 130, BLUE, {w: 7}),
      label(270, 130, '600 m³/h', INK, 28),
      label(550, 130, '?', AMBER, 40),
      back(rect(515, 90, 70, 75, '#ffffff'), label(540, 130, '2 m/h', GREEN, 30)),
    ],
  },
  transport: {
    hook: 'The awkward middle size.',
    draw: ({back}) => [
      line(60, 185, 580, 185, INK, {w: 3}),
      path('M80 50 C200 80 260 175 320 175 C380 175 440 80 560 50', 'none', BLUE, 5),
      label(120, 30, 'diffusion', GRAY, 24),
      label(520, 30, 'settling', GRAY, 24),
      label(320, 210, 'size at minimum: ?', AMBER, 26),
      back(dot(320, 175, RED, 12), label(320, 135, '1 µm', GREEN, 34)),
    ],
  },
  hocl: {
    hook: 'The neutral one bites.',
    draw: ({back}) => [
      box(70, 70, 180, 80, 'neutral acid', 'gray'),
      label(320, 110, '⇌', INK, 44),
      box(390, 70, 180, 80, 'ion form', 'gray'),
      label(320, 190, 'which kills best?', AMBER, 28),
      back(box(70, 70, 180, 80, 'HOCl', 'good')),
    ],
  },
  dbp: {
    hook: 'Chlorine meets leaf tea.',
    draw: ({back}) => [
      box(40, 80, 160, 70, 'chlorine', 'info'),
      label(225, 115, '+', INK, 40),
      box(250, 80, 160, 70, '?', 'warn'),
      arrow(420, 115, 470, 115, GRAY, {w: 5}),
      box(480, 80, 130, 70, 'THMs', 'bad'),
      back(box(250, 80, 160, 70, 'organic matter', 'good')),
    ],
  },
  direct: {
    hook: 'Straight to the filter.',
    draw: ({back}) => [
      box(20, 80, 110, 70, 'mix', 'info'),
      box(150, 80, 130, 70, 'flocculate', 'info'),
      box(300, 80, 130, 70, '?', 'warn'),
      box(450, 80, 110, 70, 'filter', 'info'),
      back(box(300, 80, 130, 70, 'settle', 'gray'), path('M280 80 Q 365 20 450 80', 'none', GREEN, 6), label(365, 30, 'skipped', GREEN, 28)),
    ],
  },
};

import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, axes, box, circle, label, line, path} from './common.js';

const rect = (x, y, w, h, fill, stroke = 'none') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}" stroke-width="3"/>`;
const car = (x, y, fill) => [rect(x, y, 90, 34, fill, INK), circle(x + 20, y + 38, 9, INK), circle(x + 70, y + 38, 9, INK)];

export default {
  cruise: {
    hook: 'Which one touches the pedals?',
    draw: ({back}) => [
      ...car(80, 110, '#93c5fd'),
      ...car(440, 110, '#cbd5e1'),
      path('M190 100 q 30 27 0 55 M220 90 q 40 37 0 75', 'none', AMBER, 5),
      line(60, 160, 580, 160, GRAY, {w: 4}),
      label(320, 60, 'keeps its own gap', INK, 28),
      back(label(125, 85, 'AVCS', GREEN, 34)),
    ],
  },
  barrier: {
    hook: 'Who, not what.',
    draw: ({back}) => [
      box(40, 40, 170, 60, 'county', 'info'),
      box(235, 40, 170, 60, 'city', 'info'),
      box(430, 40, 170, 60, 'state', 'info'),
      line(125, 100, 300, 170, GRAY, {w: 4, d: 1}),
      line(515, 100, 340, 170, GRAY, {w: 4, d: 1}),
      label(320, 185, '?', AMBER, 44),
      back(label(320, 130, 'institutions', RED, 30)),
    ],
  },
  share: {
    hook: 'More than half.',
    draw: ({back}) => [
      rect(70, 90, 500, 60, '#e5e7eb', INK),
      label(320, 55, 'all congestion delay', INK, 28),
      label(320, 185, 'due to incidents: ?', AMBER, 30),
      back(rect(70, 90, 300, 60, '#fca5a5', INK), label(220, 122, '60 %', INK, 34)),
    ],
  },
  area: {
    hook: 'Between the two curves.',
    draw: ({back}) => [
      ...axes(90, 35, 460, 160, 'time', 'count'),
      line(90, 195, 520, 40, BLUE, {w: 5}),
      path('M90 195 L270 172 L520 40', 'none', RED, 5),
      label(250, 80, 'in', BLUE, 28),
      label(420, 130, 'out', RED, 28),
      back(path('M90 195 L270 172 L520 40 Z', '#fde68a', 'none', 0), label(280, 145, 'delay', INK, 28)),
    ],
  },
  threshold: {
    hook: 'Fix one error, push the other.',
    draw: ({back}) => [
      box(60, 55, 240, 80, 'false alarms', 'bad'),
      box(340, 55, 240, 80, 'detections', 'good'),
      label(180, 180, '?', AMBER, 40),
      label(460, 180, '?', AMBER, 40),
      back(rect(80, 142, 200, 66, '#ffffff'), rect(360, 142, 200, 66, '#ffffff'), label(180, 180, '≤ α', RED, 34), label(460, 180, 'maximum', GREEN, 34)),
    ],
  },
  lower: {
    hook: 'A wider net.',
    draw: ({back}) => [
      line(60, 185, 580, 185, GRAY, {w: 3}),
      path('M60 185 C150 185 160 60 230 60 C300 60 310 185 400 185', 'none', BLUE, 5),
      path('M230 185 C320 185 330 60 400 60 C470 60 480 185 570 185', 'none', AMBER, 5),
      line(360, 40, 360, 195, INK, {w: 5}),
      arrow(350, 40, 270, 40, INK, {w: 5}),
      label(440, 30, 'threshold', INK, 24),
      back(label(130, 40, 'both rise', RED, 30)),
    ],
  },
  phone: {
    hook: 'Quick, but check it.',
    draw: ({back}) => [
      rect(90, 40, 100, 165, '#cbd5e1', INK),
      rect(102, 58, 76, 115, '#ffffff', INK),
      label(350, 80, '"crash at exit 12!"', INK, 28),
      label(350, 140, 'really?', AMBER, 34),
      back(label(350, 195, 'often wrong: verify', RED, 28)),
    ],
  },
};

import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, axes, box, circle, dot, ground, label, line, path, plot} from './common.js';

const rotor = (x, y) => `${line(x, y, x, 210, GRAY, {w: 6})}${line(x, y, x, y - 60, INK, {w: 7})}${line(x, y, x - 52, y + 30, INK, {w: 7})}${line(x, y, x + 52, y + 30, INK, {w: 7})}${circle(x, y, 9, '#fff', INK, 4)}`;

export default {
  cube: {
    hook: 'Speed counts three times.',
    draw: ({back}) => [
      arrow(80, 80, 170, 80, BLUE, {w: 6}),
      label(125, 60, 'V', BLUE, 26),
      arrow(80, 170, 260, 170, BLUE, {w: 6}),
      label(170, 150, '2V', BLUE, 26),
      label(430, 88, 'P', INK, 30),
      back(label(430, 182, '8 P', GREEN, 40)),
    ],
  },
  betz: {
    hook: 'You cannot stop the wind.',
    draw: ({back}) => [
      path('M100 80 C 260 80 380 55 540 55 M100 170 C 260 170 380 195 540 195', 'none', BLUE, 4),
      line(320, 45, 320, 205, INK, {w: 9}),
      arrow(120, 125, 200, 125, BLUE, {w: 6}),
      label(150, 108, 'V', BLUE, 26),
      back(label(385, 132, '⅔V', GREEN, 30), label(495, 132, '⅓V', GREEN, 30), label(230, 40, '16/27', GREEN, 30)),
    ],
  },
  drag: {
    hook: 'Running with the wind.',
    draw: ({back}) => [
      arrow(80, 120, 230, 120, BLUE, {w: 7}),
      label(150, 100, 'wind V', BLUE, 24),
      path('M300 70 C 360 80 360 160 300 170', 'none', INK, 8),
      arrow(350, 120, 440, 120, AMBER, {w: 6}),
      label(400, 100, 'cup u', AMBER, 24),
      back(label(350, 215, 'u < V, or no push', GREEN, 28)),
    ],
  },
  poles: {
    hook: '120 f over p.',
    draw: ({back}) => [
      circle(220, 120, 75, '#f3f4f6', INK, 5),
      ...[0, 1, 2, 3, 4, 5].map((i) => dot(220 + 55 * Math.cos((i * Math.PI) / 3), 120 + 55 * Math.sin((i * Math.PI) / 3), i % 2 ? RED : BLUE, 12)),
      label(440, 95, '60 Hz', INK, 30),
      back(label(440, 160, '1200 rpm', GREEN, 34)),
    ],
  },
  dfig: {
    hook: 'Only the rotor goes the long way.',
    draw: ({back}) => [
      circle(180, 120, 55, '#e5e7eb', INK, 5),
      circle(180, 120, 22, '#fff', INK, 4),
      box(470, 90, 90, 60, 'grid', 'info'),
      line(225, 85, 470, 100, BLUE, {w: 5}),
      label(330, 65, 'stator', BLUE, 24),
      line(195, 135, 290, 180, AMBER, {w: 5}),
      box(290, 160, 110, 45, '?', 'warn'),
      line(400, 182, 500, 150, AMBER, {w: 5}),
      back(box(290, 160, 110, 45, 'converter', 'good'), label(200, 215, 'rotor', GREEN, 26)),
    ],
  },
  stall: {
    hook: 'Too steep to fly.',
    draw: ({back}) => [
      path('M220 150 Q 300 90 450 130 Q 320 125 220 150 Z', '#e5e7eb', INK, 4),
      arrow(70, 200, 200, 158, BLUE, {w: 6}),
      label(100, 170, 'gust', BLUE, 24),
      back(path('M330 85 q30 -30 45 0 q5 25 -25 18 M390 80 q40 -15 40 20', 'none', RED, 4), label(500, 75, 'stall', RED, 30)),
    ],
  },
  rayleigh: {
    hook: 'One number, the whole spread.',
    draw: ({back}) => [
      axes(100, 30, 440, 160, 'wind speed', 'how often'),
      line(240, 188, 240, 200, INK, {w: 4}),
      label(240, 222, 'average', AMBER, 22),
      back(path('M100 189 C 150 60 200 55 240 85 C 300 130 350 180 530 187', 'none', BLUE, 6), label(410, 100, 'shape is fixed', GREEN, 26)),
    ],
  },
};

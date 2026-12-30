import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, axes, box, circle, dot, label, line, path} from './common.js';

const rect = (x, y, w, h, fill, stroke = 'none') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}" stroke-width="3"/>`;

export default {
  components: {
    hook: 'Links, terminals, vehicles, control.',
    draw: ({back}) => [
      box(30, 85, 130, 70, 'links', 'info'),
      box(180, 85, 130, 70, 'terminals', 'info'),
      box(330, 85, 130, 70, 'vehicles', 'info'),
      box(480, 85, 130, 70, '?', 'warn'),
      back(box(480, 85, 130, 70, 'control', 'good')),
    ],
  },
  load: {
    hook: 'How full, not how often.',
    draw: ({back}) => [
      rect(160, 70, 300, 100, '#ffffff', INK),
      rect(160, 70, 195, 100, '#93c5fd', INK),
      circle(200, 188, 18, INK),
      circle(420, 188, 18, INK),
      label(540, 125, '65 %', AMBER, 34),
      label(310, 45, 'of what?', INK, 28),
      back(label(100, 125, 'payload', GREEN, 30)),
    ],
  },
  range: {
    hook: 'Swap cargo for fuel.',
    draw: ({back}) => [
      path('M80 110 L250 100 L300 50 L330 50 L310 100 L420 105 L440 80 L460 80 L450 125 L80 130 Z', '#cbd5e1', INK, 4),
      box(150, 150, 140, 55, 'less cargo', 'warn'),
      label(530, 60, 'range?', AMBER, 34),
      back(arrow(470, 120, 610, 120, GREEN, {w: 8}), label(540, 170, 'longer', GREEN, 30)),
    ],
  },
  grade: {
    hook: 'Little grip, little climb.',
    draw: ({back}) => [
      line(60, 200, 580, 90, INK, {w: 6}),
      circle(260, 135, 24, '#9ca3af', INK, 4),
      circle(330, 120, 24, '#9ca3af', INK, 4),
      rect(230, 55, 130, 40, '#93c5fd', INK),
      label(510, 40, 'weakness?', AMBER, 30),
      back(label(125, 40, 'braking, climbing', RED, 26)),
    ],
  },
  ship: {
    hook: 'Fifth power of speed.',
    draw: ({back}) => [
      path('M80 130 L330 130 L300 180 L110 180 Z', '#9ca3af', INK, 4),
      path('M40 180 q 40 -20 80 0 t 80 0 t 80 0 t 80 0', 'none', BLUE, 5),
      label(480, 100, 'speed × 2', INK, 32),
      label(480, 150, 'power × ?', AMBER, 32),
      back(label(200, 70, '2⁵ = 32', GREEN, 40)),
    ],
  },
  capacity: {
    hook: 'Trains × cars × spaces.',
    draw: ({back}) => [
      box(30, 80, 150, 80, '20 trains/h', 'info'),
      label(205, 135, '×', INK, 36),
      box(230, 80, 150, 80, '8 cars', 'info'),
      label(405, 135, '×', INK, 36),
      box(430, 80, 170, 80, '200 spaces', 'info'),
      back(label(320, 205, '32,000 per hour', GREEN, 34)),
    ],
  },
  headway: {
    hook: 'Long gaps catch more people.',
    draw: ({back}) => [
      line(40, 130, 600, 130, GRAY, {w: 4}),
      ...[60, 140, 420, 500].map((x) => rect(x - 20, 100, 40, 28, BLUE)),
      label(320, 55, 'bunched buses: wait?', INK, 28),
      back(...[190, 225, 260, 295, 330, 365].map((x) => dot(x, 160, RED, 8)), label(320, 205, 'longer', RED, 32)),
    ],
  },
};

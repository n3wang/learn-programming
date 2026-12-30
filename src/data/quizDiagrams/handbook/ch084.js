import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, axes, box, circle, dot, label, line, path} from './common.js';

const rect = (x, y, w, h, fill) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"/>`;

export default {
  qku: {
    hook: 'Flow = crowding × speed.',
    draw: ({back}) => [
      box(40, 80, 180, 80, '30 veh/mi', 'info'),
      label(265, 135, '×', INK, 44),
      box(310, 80, 180, 80, '50 mi/h', 'info'),
      label(550, 135, '= ?', AMBER, 40),
      back(label(320, 205, '1500 veh/h', GREEN, 34)),
    ],
  },
  peak: {
    hook: 'Half full flows most.',
    draw: ({back}) => [
      axes(150, 25, 340, 170, 'density', 'flow'),
      path('M150 195 Q 310 -110 470 195', 'none', BLUE, 5),
      label(550, 60, 'peak at?', AMBER, 28),
      back(line(310, 42, 310, 195, GREEN, {w: 3, d: 1}), label(310, 220, 'half of jam', GREEN, 24)),
    ],
  },
  means: {
    hook: 'The slow one lingers.',
    draw: ({back}) => [
      rect(60, 90, 520, 70, '#d1d5db'),
      rect(150, 105, 60, 30, BLUE),
      arrow(215, 120, 330, 120, BLUE, {w: 5}),
      rect(400, 105, 60, 30, AMBER),
      arrow(465, 120, 495, 120, AMBER, {w: 5}),
      label(320, 50, '60 and 40 mi/h: average?', INK, 28),
      back(label(320, 215, 'spot 50, over distance 48', GREEN, 28)),
    ],
  },
  capacity: {
    hook: 'E is the edge.',
    draw: ({back}) => [
      ...'ABCDEF'.split('').map((g, i) => box(40 + i * 95, 90, 80, 70, g, 'plain')),
      label(320, 50, 'which grade is capacity?', INK, 28),
      back(box(420, 90, 80, 70, 'E', 'warn')),
    ],
  },
  green: {
    hook: 'You only get the green share.',
    draw: ({back}) => [
      rect(80, 90, 160, 60, '#16a34a'),
      rect(240, 90, 320, 60, '#dc2626'),
      label(160, 130, '30 s', '#ffffff', 28),
      label(400, 130, '60 s', '#ffffff', 28),
      label(320, 55, 'S = 1800, capacity?', INK, 28),
      back(label(320, 205, '1800 × 1/3 = 600', GREEN, 34)),
    ],
  },
  warrant: {
    hook: 'No warrant, no signal.',
    draw: ({back}) => [
      rect(280, 30, 60, 150, '#111827'),
      circle(310, 60, 18, RED, INK, 2),
      circle(310, 105, 18, '#eab308', INK, 2),
      circle(310, 150, 18, '#16a34a', INK, 2),
      label(500, 110, 'install when?', AMBER, 30),
      back(label(140, 90, 'warrant', GREEN, 32), label(140, 130, '+ study', GREEN, 32)),
    ],
  },
  emissions: {
    hook: 'No sweet spot for all.',
    draw: ({back}) => [
      axes(150, 25, 340, 170, 'speed', 'emission'),
      path('M160 40 Q 320 240 470 90', 'none', BLUE, 5),
      path('M160 170 C 260 165 360 130 470 40', 'none', AMBER, 5),
      label(550, 90, 'CO, HC', BLUE, 24),
      label(550, 45, 'NOx', AMBER, 24),
      back(label(320, 60, 'minima differ', RED, 28)),
    ],
  },
};

import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, axes, box, circle, dot, ground, label, line, path, plot} from './common.js';

export default {
  clearwater: {
    hook: 'Nothing comes in to refill the hole.',
    draw: ({back}) => [
      arrow(60, 70, 180, 70, BLUE, {w: 5}),
      label(120, 46, 'V < Vc', BLUE, 22),
      path('M40 150 H260 Q340 215 420 150 H600', 'none', AMBER, 6),
      back(label(130, 190, 'no grains arriving', GRAY, 20), arrow(350, 150, 440, 108, RED, {w: 4}), label(480, 90, 'only out', RED, 22)),
    ],
  },
  angle: {
    hook: 'Skew turns length into width.',
    draw: ({back}) => [
      [60, 120, 180].map((y) => arrow(40, y, 150, y, BLUE, {w: 4})).join(''),
      path('M230 62 L450 188 L434 214 L214 88 Z', '#e5e7eb', INK, 4),
      back(line(500, 62, 500, 214, RED, {w: 6}), label(566, 138, 'wide', RED, 26)),
    ],
  },
  aggrade: {
    hook: 'Do not count on deposits.',
    draw: ({back}) => [
      line(80, 170, 560, 170, AMBER, {w: 6}),
      line(80, 110, 560, 110, GRAY, {w: 3, dash: 1}),
      box(290, 30, 60, 140, '', 'gray'),
      label(120, 90, '+1 m', INK, 24),
      back(line(90, 76, 150, 104, RED, {w: 6}), line(90, 104, 150, 76, RED, {w: 6}), label(470, 206, 'design to present bed', GREEN, 22)),
    ],
  },
  nose: {
    hook: 'A pointed nose parts the flow.',
    draw: ({back}) => [
      box(60, 90, 160, 60, 'square', 'gray', {z: 20}),
      path('M270 90 H390 A30 30 0 0 1 390 150 H270 A30 30 0 0 1 270 90 Z', '#e5e7eb', INK, 3),
      label(330, 120, 'round', INK, 20),
      path('M460 120 L500 90 H580 L620 120 L580 150 H500 Z', '#e5e7eb', INK, 3),
      label(540, 120, 'sharp', INK, 20),
      back(label(140, 190, '1.1', INK, 24), label(330, 190, '1.0', INK, 24), label(540, 190, '0.9', GREEN, 30)),
    ],
  },
  sum: {
    hook: 'Stack the three.',
    draw: ({back}) => [
      box(60, 80, 140, 80, 'long term', 'gray', {z: 20}),
      box(250, 80, 140, 80, 'general', 'gray', {z: 20}),
      box(440, 80, 140, 80, 'local', 'gray', {z: 20}),
      back(label(225, 120, '+', GREEN, 44), label(415, 120, '+', GREEN, 44)),
    ],
  },
};

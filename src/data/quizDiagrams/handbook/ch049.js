import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, axes, box, circle, dot, ground, label, line, path, plot} from './common.js';

export default {
  line: {
    hook: 'Downhill in 1/T.',
    draw: ({back}) => [
      axes(100, 30, 440, 160, '1/T', 'ln P'),
      back(line(140, 45, 500, 175, BLUE, {w: 6}), label(380, 80, 'slope −Δh/R', GREEN, 26)),
    ],
  },
  triple: {
    hook: 'Nothing left to choose.',
    draw: ({back}) => [
      axes(100, 30, 440, 160, 'T', 'P'),
      path('M140 180 Q 230 170, 280 130 L 300 40 M280 130 Q 380 110, 500 50', 'none', INK, 4),
      dot(280, 130, RED, 11),
      back(label(420, 160, 'F = 0', GREEN, 30)),
    ],
  },
  azeotrope: {
    hook: 'What boils off is what stays.',
    draw: ({back}) => [
      box(180, 130, 280, 80, 'liquid  x', 'info'),
      box(180, 20, 280, 70, 'vapour  y', 'plain'),
      arrow(320, 128, 320, 94, GRAY, {w: 6}),
      back(label(540, 110, 'y = x', GREEN, 32)),
    ],
  },
  iterate: {
    hook: 'Guess, total, correct.',
    draw: ({back}) => [
      box(60, 90, 150, 60, 'guess P', 'plain'),
      box(250, 90, 150, 60, 'compute y', 'plain'),
      box(440, 90, 150, 60, 'check', 'warn'),
      arrow(212, 120, 246, 120, GRAY, {w: 4}),
      arrow(402, 120, 436, 120, GRAY, {w: 4}),
      path('M515 152 V200 H135 V156', 'none', GRAY, 3),
      back(label(515, 60, 'Σy = 1', GREEN, 30)),
    ],
  },
  eutectic: {
    hook: 'The bottom of the V.',
    draw: ({back}) => [
      axes(100, 30, 440, 160, 'composition', 'T'),
      path('M100 50 Q 240 80, 320 160 Q 400 100, 520 70', 'none', BLUE, 5),
      line(100, 160, 520, 160, INK, {w: 3}),
      back(dot(320, 160, RED, 12), label(320, 215, 'eutectic', GREEN, 26)),
    ],
  },
};

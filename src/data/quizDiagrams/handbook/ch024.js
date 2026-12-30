import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, box, circle, dot, label, line, path} from './common.js';

const groove = () => path('M150 60 L490 60 L490 110 L150 110 Z M150 112 L270 112 L270 180 L370 180 L370 112 L490 112 L490 200 L150 200 Z', '#e5e7eb', GRAY, 3);

export default {
  oring: {
    hook: 'Pressure drives the rubber into the corner.',
    draw: ({back}) => [
      groove(),
      circle(312, 146, 33, '#111827', INK, 2),
      arrow(170, 126, 250, 126, BLUE, {w: 5}),
      label(200, 148, 'P', BLUE, 24),
      back(arrow(330, 146, 368, 120, RED, {w: 5}), label(560, 120, 'seals', GREEN, 24)),
    ],
  },
  packing: {
    hook: 'A slight drip is the lubricant.',
    draw: ({back}) => [
      line(80, 130, 560, 130, GRAY, {w: 26}),
      box(220, 70, 40, 46, '', 'warn'),
      box(264, 70, 40, 46, '', 'warn'),
      box(308, 70, 40, 46, '', 'warn'),
      box(352, 66, 60, 50, 'gland', 'info', {z: 16}),
      path('M430 150 q10 18 0 26 q-10 -8 0 -26', '#3b82f6', BLUE, 2),
      back(label(520, 190, 'keep it', GREEN, 24)),
    ],
  },
  bellows: {
    hook: 'It flexes instead of sliding.',
    draw: ({back}) => [
      line(100, 80, 100, 180, INK, {w: 8}),
      path('M100 90 L160 110 L200 80 L240 110 L280 80 L320 110 L360 80 L400 110 L440 90', 'none', BLUE, 5),
      path('M100 170 L160 150 L200 180 L240 150 L280 180 L320 150 L360 180 L400 150 L440 170', 'none', BLUE, 5),
      line(440, 90, 440, 170, INK, {w: 8}),
      arrow(470, 130, 550, 130, GRAY, {w: 4}),
      back(label(270, 135, 'no rubbing', GREEN, 24)),
    ],
  },
  balance: {
    hook: 'B < 1: balanced.',
    draw: ({back}) => [
      box(180, 60, 280, 50, 'loading area', 'info', {z: 19}),
      box(140, 130, 360, 50, 'face area', 'gray', {z: 19}),
      label(560, 85, 'area 75', INK, 18),
      label(560, 155, 'area 100', INK, 18),
      back(label(80, 120, 'B = 0.75', GREEN, 22)),
    ],
  },
  eccentric: {
    hook: 'Flow goes with gap cubed.',
    draw: ({back}) => [
      circle(200, 120, 80, '#fff', INK, 5),
      circle(200, 120, 64, '#e5e7eb', GRAY, 3),
      circle(440, 120, 80, '#fff', INK, 5),
      circle(454, 120, 64, '#e5e7eb', GRAY, 3),
      label(200, 224, 'centred', GRAY, 17),
      label(440, 224, 'eccentric', GRAY, 17),
      back(arrow(330, 60, 368, 110, RED, {w: 4}), label(320, 40, 'more leak', RED, 22)),
    ],
  },
};

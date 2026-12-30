import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, axes, box, circle, dot, ground, label, line, path, plot} from './common.js';

const pipe = () => [path('M80 70 H560 V170 H80 Z', '#f3f4f6', INK, 5)];

export default {
  return: {
    hook: 'Soaked up, not pumped.',
    draw: ({back}) => [
      ...pipe(),
      arrow(130, 215, 130, 176, RED, {w: 8}),
      arrow(510, 66, 510, 25, BLUE, {w: 8}),
      arrow(160, 120, 480, 120, RED, {w: 7}),
      label(320, 95, 'vapour', INK, 24),
      back(arrow(480, 155, 160, 155, BLUE, {w: 6}), label(320, 205, 'wick', GREEN, 28)),
    ],
  },
  sonic: {
    hook: 'Choked, then clears.',
    draw: ({back}) => [
      axes(100, 30, 440, 160, 'temperature', 'max heat'),
      path('M130 185 C 180 120, 230 70, 330 45', 'none', AMBER, 5),
      path('M250 60 C 330 45, 430 80, 520 180', 'none', BLUE, 5),
      back(label(170, 60, 'sonic', GREEN, 28), circle(190, 112, 16, 'none', GREEN, 4)),
    ],
  },
  tilt: {
    hook: 'Let the liquid fall home.',
    draw: ({back}) => [
      line(320, 35, 320, 200, GRAY, {w: 40}),
      arrow(470, 60, 470, 180, INK, {w: 4}),
      label(500, 120, 'g', INK, 28),
      back(line(320, 135, 320, 200, RED, {w: 40}), line(320, 35, 320, 100, BLUE, {w: 40}), label(160, 185, 'hot below', RED, 24), label(160, 55, 'cold above', BLUE, 24)),
    ],
  },
  gas: {
    hook: 'Swept to the far end.',
    draw: ({back}) => [
      ...pipe(),
      arrow(130, 215, 130, 176, RED, {w: 8}),
      arrow(150, 120, 400, 120, RED, {w: 7}),
      label(110, 45, 'hot', RED, 24),
      label(530, 45, 'cold', BLUE, 24),
      back(path('M450 74 H556 V166 H450 Z', '#e9d5ff', GRAY, 3), label(503, 120, 'gas', INK, 26)),
    ],
  },
  pores: {
    hook: 'Strong pull, narrow road.',
    draw: ({back}) => [
      path('M150 40 V200 M230 40 V200', 'none', INK, 6),
      path('M430 40 V200 M455 40 V200', 'none', INK, 6),
      path('M153 130 Q190 160 227 130 V198 H153 Z', '#dbeafe', BLUE, 3),
      path('M433 70 Q442 85 452 70 V198 H433 Z', '#dbeafe', BLUE, 3),
      back(label(320, 80, 'rises higher', GREEN, 24), label(320, 150, 'flows harder', RED, 24)),
    ],
  },
};

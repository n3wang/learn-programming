import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, axes, box, circle, dot, ground, label, line, path, plot} from './common.js';

const pump = (x, y) => [circle(x, y, 30, '#dbeafe', INK, 4), line(x, y - 30, x + 42, y - 30, INK, {w: 4})];

export default {
  series: {
    hook: 'One after the other adds head.',
    draw: ({back}) => [
      label(320, 34, 'twice the head?', INK, 26),
      back(line(60, 130, 580, 130, BLUE, {w: 6}), pump(220, 130), pump(420, 130), label(320, 200, 'series: heads add', GREEN, 26)),
    ],
  },
  blocked: {
    hook: 'It will not take no for an answer.',
    draw: ({back}) => [
      circle(170, 120, 34, '#e5e7eb', INK, 4),
      circle(222, 120, 34, '#e5e7eb', INK, 4),
      line(256, 120, 500, 120, INK, {w: 8}),
      line(500, 80, 500, 160, RED, {w: 10}),
      back(label(370, 70, 'p rising', RED, 28), label(320, 205, 'fit a relief bypass', GREEN, 24)),
    ],
  },
  npsh: {
    hook: 'Feed the inlet from above.',
    draw: ({back}) => [
      path('M60 60 V130 H220 V60', '#dbeafe', INK, 4),
      pump(420, 80),
      path('M220 120 H300 V80 H390', 'none', BLUE, 6),
      label(420, 130, 'cavitating', RED, 22),
      back(arrow(520, 80, 520, 180, GREEN, {w: 7}), label(440, 205, 'lower the pump', GREEN, 24)),
    ],
  },
  meter: {
    hook: 'A fixed bite every turn.',
    draw: ({back}) => [
      axes(100, 30, 440, 160, 'speed', 'flow'),
      back(line(100, 190, 520, 50, BLUE, {w: 6}), label(280, 80, 'positive displacement', GREEN, 24)),
    ],
  },
  damper: {
    hook: 'Braking with the engine flat out.',
    draw: ({back}) => [
      line(60, 70, 580, 70, INK, {w: 5}),
      line(60, 170, 580, 170, INK, {w: 5}),
      line(350, 90, 420, 150, INK, {w: 8}),
      circle(160, 120, 40, '#dbeafe', INK, 4),
      arrow(210, 120, 320, 120, BLUE, {w: 5}),
      back(label(500, 40, 'damper: waste', RED, 24)),
    ],
  },
};

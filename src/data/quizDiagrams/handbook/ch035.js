import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, axes, box, circle, dot, ground, label, line, path, plot} from './common.js';

const pipe = 'M40 60 H240 C290 60 300 95 340 95 H400 C440 95 450 60 500 60 H600 V180 H500 C450 180 440 145 400 145 H340 C300 145 290 180 240 180 H40 Z';

export default {
  viscosity: {
    hook: 'Warm honey runs; warm air drags.',
    draw: ({back}) => [
      axes(100, 30, 440, 160, 'temperature', 'viscosity'),
      back(
        plot(110, 40, 400, 140, (u) => 0.1 + 0.85 * Math.exp(-3 * u), RED, 5),
        label(230, 80, 'liquid', RED, 22),
        plot(110, 40, 400, 140, (u) => 0.25 + 0.3 * u, BLUE, 5),
        label(450, 85, 'gas', BLUE, 22),
      ),
    ],
  },
  venturi: {
    hook: 'Fast means low.',
    draw: ({back}) => [
      path(pipe, '#dbeafe', INK, 3),
      arrow(70, 120, 180, 120, BLUE, {w: 5}),
      label(370, 40, 'p = ?', INK, 24),
      back(arrow(330, 120, 440, 120, RED, {w: 6}), label(370, 196, 'faster: p lower', RED, 24)),
    ],
  },
  nozzle: {
    hook: 'Steady is not the same as unaccelerated.',
    draw: ({back}) => [
      path('M60 50 L520 95 V145 L60 190 Z', '#dbeafe', INK, 3),
      dot(150, 120, INK, 10),
      dot(420, 120, INK, 10),
      back(arrow(165, 120, 215, 120, BLUE, {w: 5}), arrow(435, 120, 580, 120, RED, {w: 5}), label(300, 214, '∂V/∂t = 0, yet DV/Dt > 0', GREEN, 22)),
    ],
  },
  roughness: {
    hook: 'Slow layers slide over the bumps.',
    draw: ({back}) => [
      line(60, 50, 580, 50, INK, {w: 5}),
      path('M60 180' + Array.from({length: 26}, (_, i) => `L${70 + i * 20} ${i % 2 ? 180 : 168}`).join('') + 'L580 180', 'none', INK, 4),
      [75, 100, 125, 150].map((y, i) => arrow(150, y, 150 + [90, 170, 170, 90][i], y, BLUE, {w: 3})).join(''),
      back(label(470, 110, 'f = 64/Re', GREEN, 30), label(320, 214, 'no roughness term', GRAY, 20)),
    ],
  },
  separation: {
    hook: 'Uphill in pressure.',
    draw: ({back}) => [
      path('M80 170 C180 60 300 60 420 120 L560 175 Z', '#e5e7eb', INK, 3),
      arrow(40, 60, 140, 60, BLUE, {w: 4}),
      arrow(40, 110, 100, 110, BLUE, {w: 4}),
      label(320, 200, 'body', GRAY, 18),
      back(path('M330 76 C420 60 500 70 590 80', 'none', RED, 4), path('M430 116 a22 20 0 1 0 26 22', 'none', RED, 4), label(500, 40, 'p rising → separates', RED, 22)),
    ],
  },
};

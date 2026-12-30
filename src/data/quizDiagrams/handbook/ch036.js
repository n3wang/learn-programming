import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, axes, box, circle, dot, ground, label, line, path, plot} from './common.js';

const cd = 'M60 50 C200 50 230 95 300 95 C390 95 470 40 580 30 V210 C470 200 390 145 300 145 C230 145 200 190 60 190 Z';

export default {
  diverge: {
    hook: 'Above Mach 1 the rule flips.',
    draw: ({back}) => [
      path('M80 95 L560 40 V200 L80 145 Z', '#dbeafe', INK, 3),
      arrow(100, 120, 200, 120, RED, {w: 5}),
      label(170, 40, 'M > 1', RED, 24),
      back(arrow(330, 120, 530, 120, RED, {w: 8}), label(430, 216, 'faster', GREEN, 24)),
    ],
  },
  shock: {
    hook: 'Adiabatic, but not reversible.',
    draw: ({back}) => [
      line(60, 60, 580, 60, INK, {w: 4}),
      line(60, 170, 580, 170, INK, {w: 4}),
      line(320, 60, 320, 170, RED, {w: 8}),
      arrow(90, 115, 260, 115, BLUE, {w: 6}),
      arrow(360, 115, 430, 115, RED, {w: 6}),
      back(label(180, 34, 'T0', GREEN, 28), label(460, 34, 'T0 same', GREEN, 28), label(460, 204, 'p0 lower', GRAY, 22)),
    ],
  },
  throat: {
    hook: 'Narrowest point.',
    draw: ({back}) => [
      path(cd, '#dbeafe', INK, 3),
      arrow(80, 120, 170, 120, BLUE, {w: 5}),
      back(line(300, 95, 300, 145, GREEN, {w: 8}), label(300, 70, 'M = 1', GREEN, 24)),
    ],
  },
  choked: {
    hook: 'News cannot travel upstream past sound.',
    draw: ({back}) => [
      axes(110, 30, 440, 160, 'pressure drop', 'mass flow'),
      plot(110, 40, 220, 150, (u) => 0.85 * Math.sin((u * Math.PI) / 2), BLUE, 5),
      label(490, 104, '?', INK, 34),
      back(line(330, 62, 540, 62, RED, {w: 5}), label(440, 150, 'flat: choked', RED, 24)),
    ],
  },
  fanno: {
    hook: 'Friction pushes toward sonic.',
    draw: ({back}) => [
      line(60, 60, 580, 60, INK, {w: 5}),
      line(60, 170, 580, 170, INK, {w: 5}),
      arrow(90, 115, 160, 115, BLUE, {w: 5}),
      label(130, 34, 'M = 0.4', BLUE, 22),
      back(arrow(380, 115, 550, 115, RED, {w: 6}), label(470, 34, 'M → 1', RED, 22)),
    ],
  },
};

import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, axes, box, circle, dot, ground, label, line, path, plot} from './common.js';

const pipe = [line(40, 80, 600, 80, INK, {w: 5}), line(40, 170, 600, 170, INK, {w: 5})];

export default {
  gate: {
    hook: 'A plate: open or shut.',
    draw: ({back}) => [
      pipe,
      box(295, 30, 50, 100, '', 'gray'),
      arrow(80, 125, 200, 125, BLUE, {w: 5}),
      label(320, 205, 'which valve?', INK, 22),
      back(label(480, 40, 'gate: isolation', GREEN, 24)),
    ],
  },
  cv: {
    hook: 'One psi, so many gallons.',
    draw: ({back}) => [
      pipe,
      path('M290 80 L350 170 M350 80 L290 170', 'none', INK, 6),
      label(320, 40, 'Cv = 100', INK, 30),
      back(label(140, 125, 'Δp = 1 psi', GREEN, 24), label(500, 125, '100 gpm', GREEN, 28)),
    ],
  },
  onset: {
    hook: 'Noise, then pits, then choking.',
    draw: ({back}) => [
      arrow(40, 120, 600, 120, GRAY, {w: 4}),
      [140, 320, 500].map((x) => dot(x, 120, INK, 12)),
      label(320, 200, 'increasing pressure drop', GRAY, 20),
      back(label(140, 80, 'noise', BLUE, 24), label(320, 80, 'damage', RED, 26), label(500, 80, 'choking', INK, 24)),
    ],
  },
  crest: {
    hook: 'Bubbles rise.',
    draw: ({back}) => [
      path('M40 180 L200 70 L380 180 L520 120 L600 150', 'none', INK, 10),
      back(circle(200, 45, 18, AMBER, INK, 4), circle(520, 95, 18, AMBER, INK, 4), label(330, 40, 'vent the crests', GREEN, 26)),
    ],
  },
  fast: {
    hook: 'Short stroke, quick shut.',
    draw: ({back}) => [
      pipe,
      arrow(430, 125, 300, 125, RED, {w: 7}),
      label(430, 40, 'flow reverses fast', RED, 22),
      back(path('M180 125 L230 95 V155 Z', AMBER, INK, 3), line(230, 85, 230, 165, INK, {w: 5}), label(190, 205, 'nozzle check', GREEN, 26)),
    ],
  },
};

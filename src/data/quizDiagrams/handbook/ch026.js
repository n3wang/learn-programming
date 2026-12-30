import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, axes, box, circle, dot, ground, label, line, path, plot} from './common.js';

export default {
  roof: {
    hook: 'Suction: the roof is pulled up.',
    draw: ({back}) => [
      ground(120, 520, 200),
      path('M220 200 V110 L320 70 L420 110 V200', '#e5e7eb', INK, 4),
      arrow(70, 120, 180, 120, BLUE, {w: 5}),
      label(120, 96, 'wind', BLUE, 19),
      back([[270, 88], [320, 70], [370, 88]].map(([x, y]) => arrow(x, y - 4, x, y - 56, RED, {w: 4})).join(''), label(500, 60, 'uplift', RED, 24)),
    ],
  },
  terrain: {
    hook: 'Rough ground slows the wind higher up.',
    draw: ({back}) => [
      ground(60, 580, 205),
      [['coast', 110], ['open', 240], ['suburbs', 380], ['city', 520]].map(([s, x]) => label(x, 224, s, GRAY, 16)).join(''),
      line(60, 90, 580, 90, GRAY, {w: 2, dash: 1}),
      label(40, 74, '30 m', INK, 16),
      back([[110, 130], [240, 105], [380, 72], [520, 44]].map(([x, l]) => arrow(x - l / 2, 90, x + l / 2, 90, BLUE, {w: 6})).join(''), label(110, 130, 'fastest', GREEN, 20)),
    ],
  },
  gust: {
    hook: 'The shorter the average, the higher the peak.',
    draw: ({back}) => [
      axes(70, 30, 500, 180, 'time', 'U'),
      path('M70 140 L100 110 L125 160 L150 70 L170 150 L210 120 L240 180 L270 100 L300 130 L330 55 L350 160 L390 115 L420 150 L460 90 L490 165 L560 125', 'none', BLUE, 3),
      line(70, 130, 560, 130, INK, {w: 3, dash: 1}),
      label(610, 130, 'mean', INK, 16),
      back(line(315, 55, 345, 55, RED, {w: 6}), label(420, 50, '3 s gust', RED, 22)),
    ],
  },
  slender: {
    hook: 'Slender and flexible: check resonance.',
    draw: ({back}) => [
      ground(60, 580, 205),
      box(110, 150, 180, 55, 'warehouse', 'gray', {z: 18}),
      box(440, 30, 28, 175, '', 'gray'),
      arrow(340, 90, 415, 90, BLUE, {w: 5}),
      back(path('M454 30 q40 30 0 60', 'none', RED, 3), label(540, 70, 'sways', RED, 24)),
    ],
  },
};

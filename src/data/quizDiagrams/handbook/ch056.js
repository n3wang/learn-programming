import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, axes, box, circle, dot, ground, label, line, path, plot} from './common.js';

export default {
  rod: {
    hook: 'It goes up, not out.',
    draw: ({back}) => [
      path('M180 90 V200 H460 V90', 'none', INK, 5),
      path('M183 140 C 260 140, 295 130, 308 60 L 332 60 C 345 130, 380 140, 457 140 V197 H183 Z', '#dbeafe', BLUE, 4),
      line(320, 20, 320, 180, INK, {w: 10}),
      back(label(520, 60, 'elastic', GREEN, 28)),
    ],
  },
  recover: {
    hook: 'Broken, then back.',
    draw: ({back}) => [
      box(60, 90, 140, 60, 'structure', 'good'),
      box(250, 90, 140, 60, 'pump', 'warn'),
      box(440, 90, 140, 60, '?', 'plain'),
      arrow(204, 120, 244, 120, GRAY, {w: 5}),
      arrow(394, 120, 434, 120, GRAY, {w: 5}),
      back(label(510, 60, 'reforms', GREEN, 28), label(320, 200, 'surfactant', GREEN, 28)),
    ],
  },
  more: {
    hook: 'Heat suffers more.',
    draw: ({back}) => [
      label(140, 80, 'drag', INK, 26),
      label(140, 160, 'heat', INK, 26),
      box(200, 60, 270, 40, '90 %', 'info'),
      back(box(200, 140, 300, 40, '95 %', 'bad')),
    ],
  },
  limit: {
    hook: 'The curve flattens out.',
    draw: ({back}) => [
      axes(100, 30, 440, 160, 'concentration', 'reduction'),
      path('M100 190 C 170 70, 250 62, 320 60', 'none', BLUE, 6),
      back(line(320, 60, 520, 60, BLUE, {w: 6}), label(420, 110, 'asymptote', GREEN, 28)),
    ],
  },
  meter: {
    hook: 'Count the cupfuls.',
    draw: ({back}) => [
      line(60, 80, 220, 80, INK, {w: 5}),
      line(60, 160, 220, 160, INK, {w: 5}),
      line(420, 80, 580, 80, INK, {w: 5}),
      line(420, 160, 580, 160, INK, {w: 5}),
      circle(320, 120, 100, '#f3f4f6', INK, 5),
      circle(280, 120, 38, '#dbeafe', BLUE, 4),
      circle(360, 120, 38, '#dbeafe', BLUE, 4),
      back(label(540, 40, 'fixed volumes', GREEN, 24)),
    ],
  },
};

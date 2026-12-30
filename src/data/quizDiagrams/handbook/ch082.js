import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, axes, box, circle, dot, label, line, path} from './common.js';

export default {
  four: {
    hook: 'How many, where, how, which way.',
    draw: ({back}) => [
      ...[20, 178, 336, 494].map((x) => box(x, 85, 125, 70, '?', 'plain')),
      ...[147, 305, 463].map((x) => arrow(x, 120, x + 29, 120, INK, {w: 4})),
      back(box(20, 85, 125, 70, 'generate', 'info'), box(178, 85, 125, 70, 'distribute', 'info'), box(336, 85, 125, 70, 'mode', 'info'), box(494, 85, 125, 70, 'assign', 'info')),
    ],
  },
  derived: {
    hook: 'Nobody drives for the sake of it.',
    draw: ({back}) => [
      box(60, 90, 140, 80, 'home', 'plain'),
      box(440, 90, 140, 80, 'work', 'good'),
      arrow(205, 130, 435, 130, INK, {w: 6}),
      label(320, 100, 'why travel?', AMBER, 30),
      back(label(320, 205, 'for what is at the other end', GREEN, 28)),
    ],
  },
  gravity: {
    hook: 'Same pie, bigger slice.',
    draw: ({back}) => [
      circle(150, 120, 34, '#dbeafe', INK, 4),
      label(150, 127, 'i', INK, 30),
      circle(450, 55, 36, '#fde68a', INK, 4),
      circle(450, 185, 26, '#e5e7eb', INK, 4),
      arrow(188, 108, 408, 62, AMBER, {w: 8}),
      arrow(188, 134, 418, 180, GRAY, {w: 5}),
      label(570, 62, 'A × 2', AMBER, 28),
      back(label(300, 225, 'shares move, total fixed', GREEN, 28)),
    ],
  },
  logit: {
    hook: 'Equal utility, coin toss.',
    draw: ({back}) => [
      box(80, 70, 190, 90, 'car\nU = −2', 'info'),
      box(370, 70, 190, 90, 'bus\nU = −2', 'info'),
      label(320, 200, 'shares?', AMBER, 30),
      back(label(175, 45, '50 %', GREEN, 34), label(465, 45, '50 %', GREEN, 34)),
    ],
  },
  link: {
    hook: 'Flat, then the wall.',
    draw: ({back}) => [
      axes(150, 20, 340, 175, 'volume', 'time'),
      line(470, 25, 470, 195, RED, {w: 3, d: 1}),
      label(560, 45, 'capacity', RED, 24),
      label(310, 80, 'shape?', AMBER, 30),
      back(path('M155 170 C 340 170 420 150 462 30', 'none', BLUE, 5)),
    ],
  },
  demand: {
    hook: 'Price moves people in time.',
    draw: ({back}) => [
      axes(120, 20, 360, 175, 'time of day', 'trips'),
      path('M125 185 C 220 180 240 20 300 40 C 360 60 370 180 470 185', 'none', BLUE, 5),
      label(550, 60, 'add a toll', AMBER, 28),
      back(path('M125 180 C 220 160 240 85 300 95 C 360 100 390 165 470 175', 'none', GREEN, 5), label(550, 110, 'peak spreads', GREEN, 24)),
    ],
  },
  program: {
    hook: 'The TIP pays the bills.',
    draw: ({back}) => [
      box(40, 70, 170, 90, 'long range\nplan', 'plain'),
      box(420, 70, 190, 90, '?', 'warn'),
      arrow(215, 115, 415, 115, INK, {w: 6}),
      label(315, 90, '3 to 5 years', INK, 22),
      back(box(420, 70, 190, 90, 'improvement\nprogram', 'good')),
    ],
  },
};

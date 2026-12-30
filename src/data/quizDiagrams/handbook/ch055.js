import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, axes, box, circle, dot, ground, label, line, path, plot} from './common.js';

export default {
  plusone: {
    hook: 'The work turns into heat as well.',
    draw: ({back}) => [
      box(250, 90, 140, 70, 'pump', 'plain'),
      arrow(320, 225, 320, 166, BLUE, {w: 8}),
      label(390, 200, 'Q_L', BLUE, 26),
      arrow(100, 125, 244, 125, AMBER, {w: 4}),
      label(150, 100, 'W', AMBER, 26),
      arrow(320, 84, 320, 20, RED, {w: 12}),
      back(label(440, 45, 'Q_L + W', GREEN, 30)),
    ],
  },
  wheel: {
    hook: 'Dried out, ready again.',
    draw: ({back}) => [
      circle(320, 120, 90, '#fef3c7', INK, 5),
      line(230, 120, 410, 120, INK, {w: 4}),
      arrow(100, 80, 540, 80, BLUE, {w: 6}),
      label(90, 45, 'moist air', BLUE, 22),
      label(560, 45, 'dry', BLUE, 22),
      back(arrow(540, 165, 100, 165, RED, {w: 6}), label(530, 200, 'hot air', RED, 24)),
    ],
  },
  pulse: {
    hook: 'A piston made of gas.',
    draw: ({back}) => [
      box(120, 40, 80, 170, 'reg', 'gray'),
      path('M400 40 H470 V210 H400 Z', '#dbeafe', INK, 5),
      path('M200 205 H400', 'none', INK, 5),
      arrow(40, 70, 116, 70, AMBER, {w: 6}),
      back(arrow(435, 190, 435, 80, BLUE, {w: 8}), arrow(435, 80, 435, 190, BLUE, {w: 8}), label(540, 125, 'gas only', GREEN, 26)),
    ],
  },
  lambda: {
    hook: 'Named for the shape of the curve.',
    draw: ({back}) => [
      axes(100, 30, 440, 160, 'T', 'heat capacity'),
      path('M120 180 C 220 170, 280 150, 300 40 C 320 150, 420 165, 520 160', 'none', BLUE, 5),
      back(dot(300, 40, RED, 10), label(390, 60, '2.17 K', GREEN, 30)),
    ],
  },
  milli: {
    hook: 'Two liquids, one boundary.',
    draw: ({back}) => [
      path('M220 40 V190 Q320 230 420 190 V40', '#dbeafe', INK, 5),
      label(320, 30, '0.01 K', INK, 26),
      back(path('M222 120 H418 V44 H222 Z', '#fed7aa', AMBER, 3), label(320, 85, '³He rich', INK, 24), label(320, 165, '⁴He rich', INK, 24)),
    ],
  },
};

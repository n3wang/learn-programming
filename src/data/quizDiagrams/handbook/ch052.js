import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, axes, box, circle, dot, ground, label, line, path, plot} from './common.js';

export default {
  counter: {
    hook: 'Meet the hottest last.',
    draw: ({back}) => [
      box(150, 70, 340, 45, 'hot', 'bad'),
      box(150, 125, 340, 45, 'cold', 'info'),
      arrow(70, 92, 140, 92, RED, {w: 6}),
      label(320, 30, '?', INK, 34),
      back(arrow(580, 148, 500, 148, BLUE, {w: 6}), label(320, 205, 'opposite directions', GREEN, 28)),
    ],
  },
  baffle: {
    hook: 'They hold as well as steer.',
    draw: ({back}) => [
      line(80, 50, 560, 50, INK, {w: 5}),
      line(80, 190, 560, 190, INK, {w: 5}),
      ...[90, 120, 150].map((y) => line(80, y, 560, y, GRAY, {w: 6})),
      line(210, 52, 210, 165, AMBER, {w: 8}),
      line(340, 188, 340, 75, AMBER, {w: 8}),
      line(470, 52, 470, 165, AMBER, {w: 8}),
      back(label(320, 25, 'support the tubes', GREEN, 26)),
    ],
  },
  fins: {
    hook: 'Help the weak side.',
    draw: ({back}) => [
      box(120, 95, 400, 50, 'water in tube', 'info'),
      label(320, 40, 'air', GRAY, 28),
      back(...[150, 190, 230, 270, 310, 350, 390, 430, 470].map((x) => line(x, 62, x, 92, AMBER, {w: 6})), ...[150, 190, 230, 270, 310, 350, 390, 430, 470].map((x) => line(x, 148, x, 178, AMBER, {w: 6})), label(320, 210, 'fins on the air side', GREEN, 26)),
    ],
  },
  fouling: {
    hook: 'Something has grown on the wall.',
    draw: ({back}) => [
      line(100, 60, 540, 60, INK, {w: 8}),
      line(100, 180, 540, 180, INK, {w: 8}),
      arrow(120, 120, 500, 120, BLUE, {w: 6}),
      ...[140, 200, 260, 330, 400, 480].map((x, i) => circle(x, i % 2 ? 70 : 171, 9, '#a8a29e', GRAY, 2)),
      back(label(320, 215, 'R_f up, U down', RED, 26)),
    ],
  },
  unknown: {
    hook: 'No outlets, no log mean.',
    draw: ({back}) => [
      box(220, 85, 200, 70, 'exchanger', 'plain'),
      label(120, 80, 'T in ✓', INK, 26),
      label(120, 165, 't in ✓', INK, 26),
      label(520, 80, 'T out ?', RED, 26),
      label(520, 165, 't out ?', RED, 26),
      back(label(320, 35, 'ε – NTU', GREEN, 32)),
    ],
  },
};

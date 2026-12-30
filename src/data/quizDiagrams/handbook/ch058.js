import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, axes, box, circle, dot, ground, label, line, path, plot} from './common.js';

export default {
  azeotrope: {
    hook: 'Vapour and liquid agree.',
    draw: ({back}) => [
      axes(200, 20, 220, 180, 'x', 'y'),
      line(200, 200, 420, 20, GRAY, {w: 2, dash: true}),
      path('M200 200 C 240 90, 290 80, 350 77 C 380 60, 400 45, 420 20', 'none', INK, 5),
      back(circle(353, 75, 14, 'none', RED, 5), label(490, 90, 'y = x', GREEN, 30)),
    ],
  },
  reflux: {
    hook: 'Trade steel for steam.',
    draw: ({back}) => [
      path('M280 30 H360 V200 H280 Z', '#f3f4f6', INK, 5),
      arrow(360, 45, 450, 45, BLUE, {w: 6}),
      arrow(450, 75, 364, 75, AMBER, {w: 10}),
      label(520, 75, 'more reflux', AMBER, 22),
      back(label(140, 80, 'fewer stages', GREEN, 24), label(140, 140, 'more heat', RED, 24)),
    ],
  },
  alpha: {
    hook: 'Nearly twins.',
    draw: ({back}) => [
      axes(200, 20, 220, 180, 'x', 'y'),
      line(200, 200, 420, 20, GRAY, {w: 2, dash: true}),
      path('M200 200 Q 298 100 420 20', 'none', INK, 5),
      back(label(520, 100, 'many steps', RED, 26)),
    ],
  },
  weep: {
    hook: 'Too gentle to hold it up.',
    draw: ({back}) => [
      path('M180 40 H460 V118 H180 Z', '#dbeafe', 'none', 0),
      path('M180 120 H230 M250 120 H310 M330 120 H390 M410 120 H460', 'none', INK, 8),
      arrow(320, 225, 320, 170, RED, {w: 3}),
      circle(240, 145, 8, '#93c5fd', BLUE, 3),
      circle(320, 140, 8, '#93c5fd', BLUE, 3),
      circle(400, 165, 8, '#93c5fd', BLUE, 3),
      back(label(550, 120, 'weeping', GREEN, 28)),
    ],
  },
  reboiler: {
    hook: 'Heat goes in at the bottom.',
    draw: ({back}) => [
      path('M290 40 H350 V180 H290 Z', '#f3f4f6', INK, 5),
      circle(230, 45, 22, '#fff', INK, 4),
      circle(230, 175, 22, '#fff', INK, 4),
      line(252, 45, 290, 45, INK, {w: 4}),
      line(252, 175, 290, 175, INK, {w: 4}),
      back(arrow(100, 175, 204, 175, RED, {w: 8}), label(110, 140, 'steam', RED, 26)),
    ],
  },
};

import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, axes, box, circle, dot, ground, label, line, path, plot} from './common.js';

export default {
  root: {
    hook: 'Four times the push, twice the speed.',
    draw: ({back}) => [
      axes(100, 30, 440, 160, 'Δp', 'speed'),
      path('M100 190 Q 180 90, 520 40', 'none', BLUE, 5),
      back(line(180, 122, 180, 190, GREEN, {w: 3}), line(420, 56, 420, 190, GREEN, {w: 3}), label(340, 150, 'Δp × 4 → V × 2', GREEN, 24)),
    ],
  },
  cta: {
    hook: 'Feedback keeps it hot.',
    draw: ({back}) => [
      line(260, 60, 260, 170, INK, {w: 6}),
      line(380, 60, 380, 170, INK, {w: 6}),
      line(260, 70, 380, 70, RED, {w: 4}),
      arrow(100, 100, 230, 100, BLUE, {w: 5}),
      label(320, 200, 'constant what?', INK, 24),
      back(label(320, 35, 'resistance, so temperature', GREEN, 24)),
    ],
  },
  fringe: {
    hook: 'Geometry is the calibration.',
    draw: ({back}) => [
      line(60, 40, 580, 200, GREEN, {w: 4}),
      line(60, 200, 580, 40, GREEN, {w: 4}),
      dot(250, 120, '#b45309', 10),
      back(label(320, 30, 'f = 2 sinθ · V / λ', GREEN, 26), ...[300, 320, 340].map((x) => line(x, 100, x, 140, GREEN, {w: 4}))),
    ],
  },
  loss: {
    hook: 'A sharp edge costs head.',
    draw: ({back}) => [
      axes(100, 30, 440, 160, 'along the pipe', 'p'),
      line(100, 60, 260, 60, BLUE, {w: 5}),
      line(260, 60, 300, 170, BLUE, {w: 5}),
      back(
        path('M300 170 C 360 130, 400 112, 520 110', 'none', RED, 5),
        path('M300 170 C 360 90, 400 70, 520 68', 'none', GREEN, 5),
        label(530, 140, 'orifice', RED, 22),
        label(530, 45, 'venturi', GREEN, 22),
      ),
    ],
  },
  elbow: {
    hook: 'The bend is already there.',
    draw: ({back}) => [
      path('M80 80 H380 Q 460 80, 460 160 V220', 'none', INK, 5),
      path('M80 150 H370 Q 390 150, 390 170 V220', 'none', INK, 5),
      arrow(110, 115, 260, 115, BLUE, {w: 6}),
      label(200, 35, 'nothing inside?', INK, 26),
      back(dot(440, 92, RED, 9), dot(378, 154, RED, 9), label(550, 110, 'elbow taps', GREEN, 24)),
    ],
  },
};

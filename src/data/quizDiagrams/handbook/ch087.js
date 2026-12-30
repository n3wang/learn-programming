import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, box, circle, label, line, path} from './common.js';

const rect = (x, y, w, h, fill, stroke = 'none') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}" stroke-width="3"/>`;

export default {
  period: {
    hook: 'Period squared.',
    draw: ({back}) => [
      path('M40 100 q 40 -45 80 0 t 80 0 t 80 0', 'none', BLUE, 5),
      label(160, 165, 'T', INK, 30),
      path('M340 100 q 70 -45 140 0 t 140 0', 'none', BLUE, 5),
      label(480, 165, '2T', INK, 30),
      label(480, 40, 'L = ?', AMBER, 30),
      back(rect(390, 10, 180, 64, '#ffffff'), label(480, 40, '4 L', GREEN, 34)),
    ],
  },
  grain: {
    hook: 'Big grains hold a slope.',
    draw: ({back}) => [
      line(40, 70, 600, 70, BLUE, {w: 3, d: 1}),
      path('M60 50 Q 200 150 580 180', 'none', GRAY, 4),
      label(520, 140, 'fine', GRAY, 24),
      label(320, 30, 'coarse sand: ?', AMBER, 28),
      back(path('M60 50 Q 120 190 330 205', 'none', INK, 6), label(470, 212, 'coarse: steeper', GREEN, 26)),
    ],
  },
  angle: {
    hook: 'Half way between head on and along.',
    draw: ({back}) => [
      rect(40, 170, 560, 30, '#fde68a'),
      line(130, 40, 260, 110, BLUE, {w: 5}),
      line(230, 40, 360, 110, BLUE, {w: 5}),
      line(330, 40, 460, 110, BLUE, {w: 5}),
      arrow(230, 110, 190, 165, BLUE, {w: 4}),
      label(530, 70, 'α = ?', AMBER, 34),
      back(arrow(180, 185, 440, 185, RED, {w: 8}), label(530, 120, '45°', GREEN, 34)),
    ],
  },
  armor: {
    hook: 'Cube of the wave.',
    draw: ({back}) => [
      rect(120, 130, 45, 45, '#9ca3af', INK),
      label(142, 200, 'H', INK, 28),
      label(440, 200, '2H', INK, 28),
      label(440, 125, '?', AMBER, 60),
      back(rect(390, 75, 100, 100, '#9ca3af', INK), label(560, 125, '8 W', GREEN, 34)),
    ],
  },
  groin: {
    hook: 'A fence across the drift.',
    draw: ({back}) => [
      rect(40, 30, 560, 90, '#fde68a'),
      rect(40, 120, 560, 85, '#bfdbfe'),
      rect(310, 90, 22, 100, '#4b5563'),
      arrow(70, 165, 240, 165, BLUE, {w: 6}),
      label(470, 165, 'name?', AMBER, 30),
      back(path('M180 120 Q 270 165 310 165 L310 120 Z', '#f59e0b', 'none', 0), label(180, 70, 'sand piles up', INK, 26), label(420, 70, 'groin', GREEN, 32)),
    ],
  },
  keel: {
    hook: 'Room to heave.',
    draw: ({back}) => [
      path('M180 60 L460 60 L430 150 L210 150 Z', '#9ca3af', INK, 4),
      line(40, 80, 600, 80, BLUE, {w: 3, d: 1}),
      line(40, 195, 600, 195, INK, {w: 5}),
      arrow(320, 152, 320, 193, AMBER, {w: 4}),
      label(400, 175, '?', AMBER, 34),
      back(label(525, 150, '20 % of draft', GREEN, 26)),
    ],
  },
  morison: {
    hook: 'Accelerating and flowing.',
    draw: ({back}) => [
      rect(295, 30, 50, 175, '#9ca3af', INK),
      path('M60 90 q 40 -25 80 0 t 80 0', 'none', BLUE, 5),
      arrow(100, 140, 270, 140, BLUE, {w: 7}),
      label(480, 90, '? + ?', AMBER, 36),
      back(rect(380, 60, 220, 90, '#ffffff'), label(490, 85, 'inertia', GREEN, 30), label(490, 130, '+ drag', GREEN, 30)),
    ],
  },
};

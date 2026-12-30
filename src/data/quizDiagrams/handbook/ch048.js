import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, axes, box, circle, dot, ground, label, line, path, plot} from './common.js';

export default {
  side: {
    hook: 'Squeezed from the skin.',
    draw: ({back}) => [
      circle(320, 120, 80, '#dbeafe', BLUE, 6),
      label(320, 120, 'drop', INK, 24),
      back(...[[320, 55, 320, 90], [320, 185, 320, 150], [255, 120, 285, 120], [385, 120, 355, 120]].map(([a, b, c, d]) => arrow(a, b, c, d, RED, {w: 4})), label(510, 120, 'higher inside', GREEN, 24)),
    ],
  },
  ripen: {
    hook: 'The big get bigger.',
    draw: ({back}) => [
      circle(180, 120, 26, '#dbeafe', BLUE, 5),
      circle(450, 120, 70, '#dbeafe', BLUE, 5),
      back(arrow(220, 110, 365, 110, GREEN, {w: 6}), label(290, 80, 'vapour', GREEN, 22), label(180, 180, 'shrinks', RED, 22)),
    ],
  },
  surfactant: {
    hook: 'They like the edge.',
    draw: ({back}) => [
      path('M80 80 H560 V210 H80 Z', '#dbeafe', INK, 4),
      back(...[110, 160, 210, 260, 310, 360, 410, 460, 510].map((x) => dot(x, 82, AMBER, 12)), label(320, 40, 'γ falls', GREEN, 28)),
    ],
  },
  angle: {
    hook: 'It beads up.',
    draw: ({back}) => [
      line(80, 190, 560, 190, INK, {w: 6}),
      path('M270 190 C 200 140, 230 50, 320 50 S 440 140, 370 190 Z', '#dbeafe', BLUE, 5),
      label(520, 80, 'θ = 120°', INK, 28),
      back(label(130, 90, 'non-wetting', RED, 26)),
    ],
  },
  freeze: {
    hook: 'Small pores stay wet longer.',
    draw: ({back}) => [
      ...[[140, 90], [240, 160], [340, 80], [440, 150], [520, 80]].map(([x, y]) => circle(x, y, 40, '#d1d5db', GRAY, 3)),
      label(320, 225, 'water between the grains', INK, 22),
      back(label(320, 30, 'freezes below 0 °C', GREEN, 26)),
    ],
  },
};

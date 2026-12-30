import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, axes, box, circle, dot, ground, label, line, path, plot} from './common.js';

const tank = () => path('M180 20 V215 H460 V20', '#dbeafe', INK, 5);
const stirrer = () => [line(320, 10, 320, 160, INK, {w: 6}), line(270, 160, 370, 160, INK, {w: 12})];

export default {
  shear: {
    hook: 'Flat blades hit hardest.',
    draw: ({back}) => [
      label(320, 30, 'same flow, same size', INK, 24),
      label(130, 130, 'fluidfoil', INK, 22),
      label(320, 130, 'pitched', INK, 22),
      label(510, 130, 'disc turbine', INK, 22),
      back(circle(510, 130, 80, 'none', RED, 5), label(510, 230, 'most shear', RED, 22)),
    ],
  },
  scales: {
    hook: 'Small things ride the small eddies.',
    draw: ({back}) => [
      circle(200, 120, 70, 'none', GRAY, 3),
      circle(420, 120, 8, '#b45309', INK, 2),
      label(420, 160, '20 µm', INK, 24),
      back(path('M392 100 q12 -20 24 0 t24 0', 'none', GREEN, 4), label(420, 60, 'fluctuations', GREEN, 24)),
    ],
  },
  zone: {
    hook: 'A small zone, a huge share.',
    draw: ({back}) => [
      tank(),
      stirrer(),
      back(box(255, 135, 130, 50, '', 'bad'), label(540, 160, '× 100', RED, 30)),
    ],
  },
  reynolds: {
    hook: 'Bigger means more turbulent.',
    draw: ({back}) => [
      box(110, 110, 80, 90, 'pilot', 'plain'),
      box(330, 40, 210, 160, 'plant', 'plain'),
      arrow(210, 150, 310, 150, GRAY, {w: 5}),
      back(label(435, 175, 'Re up: acts thinner', GREEN, 22)),
    ],
  },
  suspend: {
    hook: 'First get them off the floor.',
    draw: ({back}) => [
      tank(),
      stirrer(),
      ...[210, 240, 270, 300, 340, 370, 400, 430].map((x) => dot(x, 205, '#b45309', 8)),
      back(arrow(540, 200, 540, 90, GREEN, {w: 8}), label(540, 60, 'lift off', GREEN, 24)),
    ],
  },
};

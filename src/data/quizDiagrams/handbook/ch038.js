import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, axes, box, circle, dot, ground, label, line, path, plot} from './common.js';

const foil = 'M160 130 C172 92 290 96 460 135 C360 148 200 150 160 130 Z';

export default {
  stall: {
    hook: 'The flow lets go.',
    draw: ({back}) => [
      `<g transform="rotate(20 310 130)">${path(foil, '#e5e7eb', INK, 4)}</g>`,
      arrow(40, 110, 130, 110, BLUE, {w: 5}),
      back(path('M180 70 C290 20 400 40 560 50', 'none', RED, 4), circle(350, 100, 20, 'none', RED, 4), circle(420, 128, 15, 'none', RED, 4), label(520, 100, 'separated', RED, 24)),
    ],
  },
  camber: {
    hook: 'Curvature lifts even at zero incidence.',
    draw: ({back}) => [
      line(60, 130, 580, 130, GRAY, {w: 2, dash: 1}),
      path('M180 130 C260 40 400 70 460 130 C380 100 260 100 180 130 Z', '#e5e7eb', INK, 4),
      label(320, 185, 'α = 0: lift?', INK, 26),
      back(arrow(320, 74, 320, 16, GREEN, {w: 7}), label(470, 40, 'zero only if nose down', GREEN, 20)),
    ],
  },
  aspect: {
    hook: 'Long and slender.',
    draw: ({back}) => [
      box(60, 60, 160, 90, 'short', 'gray', {z: 22}),
      box(290, 85, 300, 48, 'long', 'info', {z: 22}),
      label(320, 30, 'same area', GRAY, 20),
      back(label(440, 185, 'less induced drag', GREEN, 26)),
    ],
  },
  friction: {
    hook: 'Attached flow rubs.',
    draw: ({back}) => [
      path(foil, '#e5e7eb', INK, 4),
      arrow(40, 110, 130, 110, BLUE, {w: 5}),
      path('M150 112 C220 66 360 90 540 140', 'none', BLUE, 3),
      back(arrow(250, 100, 300, 101, RED, {w: 4}), arrow(360, 110, 410, 120, RED, {w: 4}), arrow(270, 160, 320, 160, RED, {w: 4}), label(320, 196, 'shear along the surface', RED, 22)),
    ],
  },
  flaps: {
    hook: 'More lift, less speed.',
    draw: ({back}) => [
      path('M140 100 C152 62 270 66 420 100 C340 112 180 118 140 100 Z', '#e5e7eb', INK, 4),
      `<g transform="rotate(34 428 104)">${path('M428 98 L540 108 L428 112 Z', AMBER, INK, 3)}</g>`,
      back(label(200, 188, 'higher CL,max → slower', GREEN, 24)),
    ],
  },
};

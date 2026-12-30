import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, axes, box, circle, dot, label, line, path} from './common.js';

export default {
  sign: {
    hook: 'Used up counts negative.',
    draw: ({back}) => [
      axes(160, 25, 320, 170, 't', 'C_A'),
      path('M165 45 Q 240 170 470 180', 'none', BLUE, 5),
      label(560, 100, 'slope?', AMBER, 30),
      back(label(560, 150, '< 0', GREEN, 34)),
    ],
  },
  order: {
    hook: 'Add the powers.',
    draw: ({back}) => [
      label(320, 90, 'k · A^0.5 · B^1', INK, 40),
      label(320, 150, 'order = ?', AMBER, 32),
      back(label(320, 210, '1.5', GREEN, 40)),
    ],
  },
  arrhenius: {
    hook: 'Downhill line, slope −E over R.',
    draw: ({back}) => [
      axes(160, 25, 320, 170, '1/T', 'ln k'),
      path('M170 45 L470 175', 'none', BLUE, 5),
      back(label(400, 85, 'slope −E/R', GREEN, 30)),
    ],
  },
  series: {
    hook: 'Born, then eaten.',
    draw: ({back}) => [
      box(60, 30, 130, 60, 'A', 'info'),
      box(255, 30, 130, 60, 'B', 'warn'),
      box(450, 30, 130, 60, 'D', 'good'),
      arrow(192, 60, 252, 60, INK, {w: 5}),
      arrow(387, 60, 447, 60, INK, {w: 5}),
      line(150, 195, 500, 195, GRAY, {w: 3}),
      label(320, 130, 'B over time?', INK, 28),
      back(path('M160 195 Q 250 125 320 165 Q 390 193 490 193', 'none', AMBER, 6)),
    ],
  },
  select: {
    hook: 'High order loves high concentration.',
    draw: ({back}) => [
      box(60, 90, 130, 60, 'A', 'info'),
      box(440, 25, 150, 60, 'wanted, n=2', 'good'),
      box(440, 150, 150, 60, 'waste, n=1', 'gray'),
      arrow(192, 110, 437, 55, GREEN, {w: 6}),
      arrow(192, 130, 437, 180, GRAY, {w: 6}),
      back(label(350, 128, 'keep C_A high', GREEN, 30)),
    ],
  },
  catalyst: {
    hook: 'A lower pass over the hill.',
    draw: ({back}) => [
      path('M80 160 L170 160 Q 320 -60 470 190 L560 190', 'none', INK, 5),
      label(100, 190, 'reactants', INK, 22),
      label(530, 220, 'products', INK, 22),
      back(path('M170 160 Q 320 60 470 190', 'none', GREEN, 6), label(320, 160, 'with catalyst', GREEN, 26)),
    ],
  },
  loglog: {
    hook: 'Slope is the order.',
    draw: ({back}) => [
      axes(160, 25, 320, 170, 'log C', 'log rate'),
      path('M180 180 L440 50', 'none', BLUE, 5),
      label(520, 80, 'slope = ?', AMBER, 30),
      back(label(520, 130, 'n', GREEN, 40)),
    ],
  },
};

import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, axes, box, circle, dot, ground, label, line, path, plot} from './common.js';

export default {
  area: {
    hook: 'Same load, same real contact, same friction.',
    draw: ({back}) => [
      ground(60, 580, 180),
      box(90, 110, 180, 70, 'brick flat', 'warn', {z: 20}),
      box(420, 40, 70, 140, 'end', 'warn', {z: 20}),
      arrow(270, 145, 340, 145, BLUE, {w: 4}),
      arrow(490, 110, 560, 110, BLUE, {w: 4}),
      back(label(180, 70, 'F = μW', GREEN, 22), label(300, 40, 'equal', GREEN, 26)),
    ],
  },
  stickslip: {
    hook: 'Build up, let go, repeat: stick-slip.',
    draw: ({back}) => [
      axes(70, 40, 500, 160, 'time', 'F'),
      path('M70 180 L140 80 L150 150 L220 80 L230 150 L300 80 L310 150 L380 80 L390 150 L460 80 L470 150 L540 80', 'none', BLUE, 3),
      back(label(330, 45, 'stick … slip', RED, 24)),
    ],
  },
  hardness: {
    hook: 'V = kWx/H.',
    draw: ({back}) => [
      box(120, 90, 130, 110, 'wear V', 'bad', {z: 20}),
      label(185, 224, 'hardness H', GRAY, 18),
      label(455, 224, 'hardness 2H', GRAY, 18),
      box(390, 90, 130, 110, '', 'gray'),
      label(455, 140, '?', INK, 36),
      back(box(390, 90, 130, 110, '', 'gray'), box(390, 145, 130, 55, 'V/2', 'good', {z: 22}), label(455, 60, 'half', GREEN, 24)),
    ],
  },
  stribeck: {
    hook: 'The minimum sits where the film just separates the surfaces.',
    draw: ({back}) => [
      axes(70, 30, 500, 180, 'ηN/p', 'μ'),
      path('M80 60 L160 65 C220 80 240 185 300 185 C360 185 450 140 560 120', 'none', BLUE, 4),
      back(dot(300, 185, RED, 9), label(300, 150, 'minimum', RED, 20), label(130, 40, 'boundary', GRAY, 16), label(490, 100, 'full film', GRAY, 16)),
    ],
  },
  pits: {
    hook: 'Cracks grow unseen, then flakes break out.',
    draw: ({back}) => [
      box(100, 140, 440, 50, '', 'gray'),
      circle(320, 85, 52, '#fff', INK, 5),
      arrow(230, 60, 180, 60, BLUE, {w: 3}),
      path('M190 140 q14 26 34 0 M400 140 q18 30 42 0', '#fff', RED, 3),
      back(path('M205 158 l18 16 M420 160 l20 14', 'none', RED, 2), label(520, 80, 'fatigue', RED, 26)),
    ],
  },
};

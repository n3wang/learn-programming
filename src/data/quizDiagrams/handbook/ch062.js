import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, axes, box, circle, dot, ground, label, line, path, plot} from './common.js';

export default {
  zone: {
    hook: 'Feed the seeds, make no new ones.',
    draw: ({back}) => [
      axes(100, 20, 440, 180, 'temperature', 'concentration'),
      path('M110 185 Q 320 160 500 50', 'none', INK, 5),
      path('M110 150 Q 300 120 460 25', 'none', GRAY, 3),
      label(410, 165, 'solubility', INK, 22),
      back(path('M300 133 l34 14', 'none', 'none', 0), label(250, 75, 'metastable: growth', GREEN, 24), arrow(280, 90, 320, 132, GREEN, {w: 4})),
    ],
  },
  inclusion: {
    hook: 'Caught inside.',
    draw: ({back}) => [
      path('M250 60 L390 60 L440 120 L390 180 L250 180 L200 120 Z', '#e0f2fe', INK, 5),
      circle(290, 110, 16, '#fde68a', AMBER, 4),
      circle(360, 140, 11, '#fde68a', AMBER, 4),
      back(label(530, 80, 'trapped liquor', AMBER, 24)),
    ],
  },
  slope: {
    hook: 'A straight line down.',
    draw: ({back}) => [
      axes(140, 25, 360, 170, 'L', 'ln n'),
      line(140, 50, 470, 175, BLUE, {w: 6}),
      back(label(390, 80, 'slope −1/GT', GREEN, 28)),
    ],
  },
  fines: {
    hook: 'Fewer mouths to feed.',
    draw: ({back}) => [
      path('M230 40 H410 V150 L340 210 H300 L230 150 Z', '#f3f4f6', INK, 5),
      ...[[290, 90], [350, 120], [320, 160]].map(([x, y]) => path(`M${x - 14} ${y} l14 -14 l14 14 l-14 14 Z`, '#bfdbfe', BLUE, 3)),
      arrow(230, 60, 120, 60, AMBER, {w: 6}),
      back(label(110, 35, 'fines', AMBER, 26), label(520, 100, 'redissolve', GREEN, 26), arrow(120, 75, 120, 150, AMBER, {w: 4}), label(120, 180, 'heat', RED, 24)),
    ],
  },
  bpe: {
    hook: 'A hill the compressor must climb.',
    draw: ({back}) => [
      box(230, 100, 180, 80, 'evaporator', 'plain'),
      path('M320 100 V55 H500 V140 H414', 'none', AMBER, 6),
      circle(500, 100, 24, '#fff', INK, 4),
      back(label(140, 70, 'large ΔT lost', RED, 26), label(560, 45, 'compressor', INK, 22)),
    ],
  },
  effects: {
    hook: 'Use the heat again.',
    draw: ({back}) => [
      box(100, 90, 100, 80, '1', 'warn'),
      box(270, 90, 100, 80, '2', 'warn'),
      box(440, 90, 100, 80, '3', 'warn'),
      arrow(40, 130, 96, 130, RED, {w: 8}),
      arrow(204, 130, 266, 130, AMBER, {w: 6}),
      arrow(374, 130, 436, 130, AMBER, {w: 4}),
      label(60, 100, 'steam', RED, 22),
      back(label(320, 45, 'vapour heats the next', GREEN, 28)),
    ],
  },
};

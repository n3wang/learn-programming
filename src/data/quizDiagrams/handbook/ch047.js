import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, axes, box, circle, dot, ground, label, line, path, plot} from './common.js';

export default {
  mixing: {
    hook: 'More room, more arrangements.',
    draw: ({back}) => [
      path('M80 40 H560 V190 H80 Z', 'none', INK, 5),
      line(320, 40, 320, 190, INK, {w: 5, dash: true}),
      ...[[130, 70], [190, 140], [250, 80], [150, 160], [270, 160]].map(([x, y]) => dot(x, y, BLUE, 12)),
      ...[[390, 80], [450, 150], [510, 70], [400, 160], [520, 150]].map(([x, y]) => dot(x, y, AMBER, 12)),
      back(label(320, 220, 'remove the wall: S rises', GREEN, 24)),
    ],
  },
  excess: {
    hook: 'Alone, nothing is extra.',
    draw: ({back}) => [
      axes(100, 30, 440, 160, 'x1', 'excess'),
      back(path('M100 190 Q 310 20, 520 190', 'none', BLUE, 6), dot(100, 190, RED, 10), dot(520, 190, RED, 10)),
    ],
  },
  positive: {
    hook: 'Unhappy neighbours leave sooner.',
    draw: ({back}) => [
      axes(100, 30, 440, 160, 'x1', 'P'),
      line(100, 160, 520, 80, GRAY, {w: 3, dash: true}),
      label(430, 140, 'Raoult', GRAY, 22),
      back(path('M100 160 Q 300 40, 520 80', 'none', BLUE, 6), label(250, 55, 'γ > 1', BLUE, 28)),
    ],
  },
  roots: {
    hook: 'Dense is small.',
    draw: ({back}) => [
      axes(100, 30, 440, 160, 'v', 'P'),
      path('M130 40 C 170 260, 260 60, 320 90 S 420 160, 520 160', 'none', BLUE, 5),
      line(100, 140, 520, 140, AMBER, {w: 4}),
      back(dot(147, 140, GREEN, 11), label(200, 215, 'liquid', GREEN, 24)),
    ],
  },
  equal: {
    hook: 'No push either way.',
    draw: ({back}) => [
      box(150, 30, 340, 80, 'vapour', 'plain'),
      box(150, 130, 340, 80, 'liquid', 'info'),
      arrow(240, 150, 240, 90, GRAY, {w: 5}),
      arrow(400, 90, 400, 150, GRAY, {w: 5}),
      back(label(560, 120, 'same μ', GREEN, 28)),
    ],
  },
};

import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, axes, box, circle, dot, ground, label, line, path, plot} from './common.js';

const column = (x) => path(`M${x} 40 H${x + 80} V190 H${x} Z`, '#f3f4f6', INK, 5);

export default {
  solvent: {
    hook: 'Like dissolves like.',
    draw: ({back}) => [
      column(280),
      arrow(150, 170, 276, 170, AMBER, {w: 6}),
      arrow(480, 60, 364, 60, BLUE, {w: 6}),
      label(120, 140, 'dirty gas', AMBER, 22),
      label(500, 35, 'solvent', BLUE, 22),
      back(dot(300, 110, AMBER, 9), dot(330, 140, AMBER, 9), dot(340, 95, AMBER, 9), label(510, 120, 'solubility', GREEN, 28)),
    ],
  },
  limit: {
    hook: 'The ceiling is A.',
    draw: ({back}) => [
      axes(100, 20, 440, 180, 'stages', 'fraction removed'),
      line(100, 30, 520, 30, GRAY, {w: 2, dash: true}),
      label(80, 30, '1', GRAY, 22),
      path('M110 190 C 170 95, 260 72, 380 68', 'none', BLUE, 6),
      label(250, 130, 'A = 0.8', INK, 26),
      back(line(100, 66, 520, 66, RED, {w: 4, dash: true}), label(560, 66, '0.8', RED, 26)),
    ],
  },
  strip: {
    hook: 'Let it boil off.',
    draw: ({back}) => [
      column(280),
      arrow(150, 60, 276, 60, BLUE, {w: 6}),
      arrow(480, 170, 364, 170, GRAY, {w: 6}),
      label(150, 35, 'loaded liquid', BLUE, 22),
      label(500, 145, 'gas', GRAY, 22),
      back(label(130, 150, 'low P', GREEN, 30), label(490, 80, 'high T', RED, 30)),
    ],
  },
  factor: {
    hook: 'Gas pull over liquid hold.',
    draw: ({back}) => [
      column(280),
      arrow(320, 232, 320, 196, AMBER, {w: 7}),
      arrow(470, 40, 364, 55, BLUE, {w: 7}),
      label(400, 215, 'V, K', AMBER, 26),
      label(500, 40, 'L', BLUE, 30),
      back(label(150, 115, 'S = VK / L', GREEN, 30)),
    ],
  },
  eff: {
    hook: 'Five real for one ideal.',
    draw: ({back}) => [
      column(280),
      ...[70, 100, 130, 160].map((y) => line(285, y, 355, y, INK, {w: 4})),
      label(150, 115, 'real trays', INK, 26),
      back(label(490, 115, '≈ 20 %', GREEN, 34)),
    ],
  },
};

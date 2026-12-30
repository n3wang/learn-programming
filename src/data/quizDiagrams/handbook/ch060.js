import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, axes, box, circle, dot, ground, label, line, path, plot} from './common.js';

const column = () => path('M280 40 H360 V190 H280 Z', '#f3f4f6', INK, 5);

export default {
  streams: {
    hook: 'What is left behind.',
    draw: ({back}) => [
      column(),
      arrow(140, 55, 276, 55, BLUE, {w: 6}),
      arrow(500, 175, 364, 175, AMBER, {w: 6}),
      arrow(340, 40, 340, 8, AMBER, {w: 6}),
      arrow(300, 190, 300, 232, BLUE, {w: 6}),
      label(130, 30, 'feed', BLUE, 24),
      label(510, 150, 'solvent', AMBER, 24),
      back(label(200, 215, 'raffinate', GREEN, 28), label(440, 20, 'extract', AMBER, 26)),
    ],
  },
  scrub: {
    hook: 'A wash for the solvent.',
    draw: ({back}) => [
      box(120, 100, 140, 70, 'load', 'info'),
      box(290, 100, 140, 70, '?', 'plain'),
      box(460, 100, 140, 70, 'unload', 'warn'),
      arrow(264, 135, 286, 135, GRAY, {w: 5}),
      arrow(434, 135, 456, 135, GRAY, {w: 5}),
      back(label(360, 60, 'scrubbing', GREEN, 30), arrow(360, 215, 360, 175, RED, {w: 5}), label(450, 215, 'Hf out', RED, 24)),
    ],
  },
  parts: {
    hook: 'Three jobs, one liquid.',
    draw: ({back}) => [
      box(80, 90, 150, 60, 'bulk', 'gray'),
      box(245, 90, 150, 60, 'grabs solute', 'good'),
      box(410, 90, 150, 60, 'tunes surface', 'gray'),
      back(label(155, 185, 'diluent', INK, 24), label(320, 185, 'extractant', GREEN, 30), label(485, 185, 'modifier', INK, 24)),
    ],
  },
  spin: {
    hook: 'When gravity is too weak.',
    draw: ({back}) => [
      path('M250 50 H390 V190 H250 Z', '#f3f4f6', INK, 5),
      ...[[280, 80], [330, 100], [300, 140], [360, 150], [350, 70], [285, 170]].map(([x, y]) => circle(x, y, 8, '#93c5fd', BLUE, 3)),
      label(130, 120, 'emulsion', INK, 26),
      back(path('M440 70 A 60 60 0 1 1 440 170', 'none', GREEN, 6), label(575, 120, 'spin', GREEN, 30)),
    ],
  },
  counter: {
    hook: 'Lean meets lean.',
    draw: ({back}) => [
      box(170, 90, 80, 60, '1', 'plain'),
      box(280, 90, 80, 60, '2', 'plain'),
      box(390, 90, 80, 60, '3', 'plain'),
      arrow(80, 105, 540, 105, BLUE, {w: 5}),
      label(80, 75, 'feed', BLUE, 24),
      back(arrow(540, 135, 80, 135, AMBER, {w: 5}), label(540, 170, 'fresh solvent', AMBER, 22)),
    ],
  },
};

import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, axes, box, circle, dot, label, line, path} from './common.js';

export default {
  rational: {
    hook: 'Measure, model, design.',
    draw: ({back}) => [
      box(30, 80, 150, 80, 'small flask', 'info'),
      box(460, 80, 150, 80, 'plant', 'plain'),
      arrow(185, 120, 450, 120, INK, {w: 6}),
      label(320, 90, 'how?', AMBER, 34),
      back(label(320, 175, 'kinetics + model', GREEN, 32)),
    ],
  },
  models: {
    hook: 'Kinetics: T and C only.',
    draw: ({back}) => [
      box(40, 70, 250, 110, 'kinetics model', 'info'),
      box(350, 70, 250, 110, 'reactor model', 'warn'),
      label(320, 40, 'what goes in each?', INK, 28),
      back(label(165, 215, 'T, C', GREEN, 32), label(475, 215, 'geometry, flow', GREEN, 30)),
    ],
  },
  stages: {
    hook: 'Narrower spread, more B.',
    draw: ({back}) => [
      axes(150, 25, 330, 170, 'conversion', 'B'),
      path('M150 195 Q 300 20 470 195', 'none', BLUE, 5),
      path('M150 195 Q 320 70 470 195', 'none', AMBER, 5),
      path('M150 195 Q 340 125 470 195', 'none', GRAY, 5),
      label(540, 60, 'which is which?', INK, 24),
      back(label(550, 110, 'blue: batch', BLUE, 26), label(550, 140, 'amber: 3 tanks', AMBER, 24), label(550, 170, 'grey: 1 tank', GRAY, 26)),
    ],
  },
  direct: {
    hook: 'In minus out over volume.',
    draw: ({back}) => [
      `<rect x="240" y="60" width="160" height="130" rx="16" fill="#dbeafe" stroke="${INK}" stroke-width="4"/>`,
      arrow(100, 100, 235, 100, BLUE, {w: 7}),
      arrow(405, 150, 540, 150, AMBER, {w: 7}),
      label(140, 70, 'C in', BLUE, 30),
      label(500, 195, 'C out', AMBER, 30),
      label(320, 40, 'rate?', INK, 30),
      back(label(320, 135, 'F ΔC / V', GREEN, 32)),
    ],
  },
  fluid: {
    hook: 'Bubbling beds surprise you.',
    draw: ({back}) => [
      `<rect x="250" y="30" width="140" height="180" fill="none" stroke="${INK}" stroke-width="5"/>`,
      ...[[280, 180], [320, 195], [360, 170], [295, 140], [345, 120], [310, 85], [370, 90], [275, 105]].map(([a, b]) => circle(a, b, 9, AMBER, INK, 2)),
      circle(320, 160, 20, '#ffffff', BLUE, 4),
      circle(330, 60, 26, '#ffffff', BLUE, 4),
      label(520, 110, 'scale up?', INK, 30),
      back(label(130, 110, 'hard to predict', RED, 28)),
    ],
  },
  recycle: {
    hook: 'Loops pile up traces.',
    draw: ({back}) => [
      box(120, 100, 130, 70, 'reactor', 'info'),
      box(390, 100, 130, 70, 'separation', 'plain'),
      arrow(255, 135, 385, 135, INK, {w: 5}),
      path('M455 100 L455 50 L185 50 L185 95', 'none', AMBER, 5),
      label(320, 28, 'recycle', AMBER, 28),
      back(dot(260, 50, RED, 8), dot(320, 50, RED, 8), dot(380, 50, RED, 8), label(320, 210, 'impurities build up', RED, 28)),
    ],
  },
  yield: {
    hook: 'Multiply them.',
    draw: ({back}) => [
      box(60, 80, 180, 80, 'conversion 80 %', 'info'),
      label(285, 135, '×', INK, 44),
      box(330, 80, 190, 80, 'selectivity 75 %', 'warn'),
      label(570, 135, '= ?', AMBER, 40),
      back(label(320, 205, 'yield 60 %', GREEN, 34)),
    ],
  },
};

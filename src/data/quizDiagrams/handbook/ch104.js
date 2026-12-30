import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, box, circle, dot, label, line, path} from './common.js';

const rect = (x, y, w, h, fill, stroke = 'none') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}" stroke-width="3"/>`;
const plane = () => [line(60, 110, 300, 110, GRAY, {w: 3}), line(180, 20, 180, 200, GRAY, {w: 3})];

export default {
  zeroinput: {
    hook: 'No drive, only memory.',
    draw: ({back}) => [
      box(250, 60, 160, 90, 'system', 'gray'),
      arrow(120, 80, 245, 80, GRAY, {w: 4}),
      label(150, 60, 'r = 0', INK, 30),
      arrow(415, 105, 540, 105, INK, {w: 4}),
      arrow(120, 130, 245, 130, AMBER, {w: 4}),
      label(150, 165, '?', AMBER, 40),
      back(rect(50, 136, 200, 68, '#ffffff'), label(150, 170, 'initial state', GREEN, 30)),
    ],
  },
  lhp: {
    hook: 'Everything on the left.',
    draw: ({back}) => [
      ...plane(),
      label(470, 110, 'which half?', AMBER, 34),
      back(rect(62, 22, 116, 176, '#dcfce7'), label(100, 70, '×', RED, 40), label(135, 150, '×', RED, 40), rect(360, 80, 230, 60, '#ffffff'), label(470, 110, 'left', GREEN, 40)),
    ],
  },
  cancel: {
    hook: 'Hidden, not gone.',
    draw: ({back}) => [
      box(60, 60, 170, 80, '1/(s−2)', 'bad'),
      arrow(235, 100, 325, 100, INK, {w: 5}),
      box(330, 60, 170, 80, '?', 'warn'),
      arrow(505, 100, 600, 100, INK, {w: 5}),
      label(320, 185, 'what hides the pole', GRAY, 26),
      back(box(330, 60, 170, 80, '(s−2)/(s+3)', 'good')),
    ],
  },
  ramp: {
    hook: 'Twice at zero runs away.',
    draw: ({back}) => [
      ...plane(),
      label(180, 110, '✱', RED, 46),
      label(470, 45, 'double pole', INK, 30),
      label(470, 125, '?', AMBER, 44),
      back(line(360, 195, 560, 170, RED, {w: 6}), rect(385, 92, 180, 66, '#ffffff'), label(475, 125, 'unstable', RED, 34)),
    ],
  },
  integrator: {
    hook: 'On the fence.',
    draw: ({back}) => [
      ...plane(),
      label(180, 110, '×', RED, 46),
      label(470, 80, 'class?', AMBER, 36),
      back(rect(360, 52, 230, 58, '#ffffff'), label(475, 80, 'marginal', GREEN, 38), line(390, 160, 560, 160, BLUE, { w: 6 })),
    ],
  },
  resonate: {
    hook: 'Push in step, swing higher.',
    draw: ({back}) => [
      line(40, 110, 600, 110, GRAY, {w: 3}),
      label(320, 30, 'drive at the pole frequency', INK, 28),
      label(320, 185, 'output?', AMBER, 36),
      back(path('M60 110 Q80 98 100 110 T140 110 Q160 80 180 110 T220 110 Q240 62 260 110 T300 110 Q320 46 340 110 T380 110', 'none', BLUE, 5), rect(200, 160, 250, 52, '#ffffff'), label(325, 185, 'grows', GREEN, 38)),
    ],
  },
  implies: {
    hook: 'Inside good, outside good.',
    draw: ({back}) => [
      box(60, 60, 200, 80, 'asymptotic', 'gray'),
      arrow(265, 100, 375, 100, INK, {w: 5}),
      box(380, 60, 200, 80, 'BIBO', 'gray'),
      label(320, 60, '?', AMBER, 40),
      back(rect(268, 20, 104, 68, '#ffffff'), label(320, 62, 'always', GREEN, 28)),
    ],
  },
};

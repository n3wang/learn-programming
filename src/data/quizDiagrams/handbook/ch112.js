import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, box, circle, dot, label, line, path} from './common.js';

const rect = (x, y, w, h, fill, stroke = 'none') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}" stroke-width="3"/>`;
const answer = (text, size = 34, y = 100) => [rect(400, y - 36, 240, 72, '#ffffff'), label(520, y, text, GREEN, size)];
const ask = (text, size = 34, y = 100) => label(520, y, text, AMBER, size);

export default {
  primary: {
    hook: 'Four wires, many grounds.',
    draw: ({back}) => [
      ...[50, 85, 120].map((y) => line(60, y, 380, y, BLUE, {w: 5})),
      line(60, 160, 380, 160, GRAY, {w: 5}),
      line(120, 160, 120, 190, GRAY, {w: 4}), line(260, 160, 260, 190, GRAY, {w: 4}),
      ask('which?'),
      back(answer('3φ, 4-wire', 34)),
    ],
  },
  radial: {
    hook: 'One road in.',
    draw: ({back}) => [
      box(40, 70, 90, 60, 'S', 'dark'),
      line(130, 100, 370, 100, INK, {w: 4}),
      line(220, 100, 260, 40, INK, {w: 4}),
      line(290, 100, 340, 165, INK, {w: 4}),
      dot(260, 40, BLUE, 12), dot(340, 165, BLUE, 12), dot(370, 100, BLUE, 12),
      ask('type?'),
      back(answer('radial', 42)),
    ],
  },
  reverse: {
    hook: 'Wrong way flow.',
    draw: ({back}) => [
      box(50, 70, 120, 60, 'xfmr', 'gray'),
      box(230, 70, 80, 60, 'NP', 'warn'),
      line(170, 100, 230, 100, INK, {w: 4}),
      line(310, 100, 390, 100, INK, {w: 4}),
      arrow(380, 60, 200, 60, RED, {w: 6}),
      ask('opens?'),
      back(answer('yes: reverse', 32)),
    ],
  },
  diversity: {
    hook: 'Peaks miss each other.',
    draw: ({back}) => [
      line(60, 180, 390, 180, INK, {w: 3}),
      path('M60 180 C100 180 110 50 150 50 S200 180 240 180', 'none', BLUE, 5),
      path('M180 180 C220 180 230 60 270 60 S320 180 360 180', 'none', AMBER, 5),
      ask('factor?'),
      back(answer('≥ 1', 44)),
    ],
  },
  closest: {
    hook: 'Nearest acts first.',
    draw: ({back}) => [
      line(60, 100, 380, 100, INK, {w: 5}),
      box(100, 75, 50, 50, '1', 'gray'), box(200, 75, 50, 50, '2', 'gray'), box(300, 75, 50, 50, '3', 'gray'),
      label(375, 60, '✱', RED, 46),
      ask('which trips?'),
      back(box(300, 75, 50, 50, '3', 'good'), answer('device 3', 36)),
    ],
  },
  saifi: {
    hook: 'How often.',
    draw: ({back}) => [
      label(210, 60, 'interruptions', INK, 34),
      line(90, 95, 330, 95, INK, {w: 4}),
      label(210, 135, 'customers', INK, 34),
      ask('= ?'),
      back(answer('SAIFI', 42)),
    ],
  },
  ladder: {
    hook: 'Back for current, out for voltage.',
    draw: ({back}) => [
      box(40, 80, 80, 50, 'S', 'dark'),
      line(120, 105, 390, 105, INK, {w: 4}),
      dot(200, 105, INK, 10), dot(290, 105, INK, 10), dot(390, 105, INK, 10),
      ask('sum I ?'),
      back(arrow(380, 60, 140, 60, BLUE, {w: 7}), answer('ends → S', 34)),
    ],
  },
};

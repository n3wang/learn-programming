import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, box, circle, dot, label, line, path} from './common.js';

const rect = (x, y, w, h, fill, stroke = 'none') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}" stroke-width="3"/>`;
const answer = (text, size = 34, y = 100) => [rect(400, y - 36, 240, 72, '#ffffff'), label(520, y, text, GREEN, size)];
const ask = (text, size = 34, y = 100) => label(520, y, text, AMBER, size);

export default {
  faraday: {
    hook: 'Change makes a swirl.',
    draw: ({back}) => [
      circle(220, 120, 70, 'none', AMBER, 5),
      ...[160, 220, 280].map((x) => arrow(x, 180, x, 40, BLUE, {w: 5})),
      label(335, 50, 'B(t)', BLUE, 30),
      ask('∇×E = ?'),
      back(answer('−∂B/∂t', 40)),
    ],
  },
  gap: {
    hook: 'A current without charges.',
    draw: ({back}) => [
      line(40, 105, 180, 105, INK, {w: 5}),
      line(180, 45, 180, 165, INK, {w: 8}),
      line(260, 45, 260, 165, INK, {w: 8}),
      line(260, 105, 390, 105, INK, {w: 5}),
      arrow(60, 75, 140, 75, AMBER, {w: 5}),
      ask('in the gap?'),
      back(...[75, 105, 135].map((y) => arrow(190, y, 250, y, GREEN, {w: 4})), answer('∂D/∂t', 42)),
    ],
  },
  mono: {
    hook: 'Lines close on themselves.',
    draw: ({back}) => [
      rect(150, 85, 70, 40, RED), rect(220, 85, 70, 40, BLUE),
      label(185, 107, 'N', '#ffffff', 26), label(255, 107, 'S', '#ffffff', 26),
      path('M165 85 C165 10 275 10 275 85', 'none', GRAY, 4),
      path('M165 125 C165 200 275 200 275 125', 'none', GRAY, 4),
      ask('∇·B = ?'),
      back(answer('0', 56)),
    ],
  },
  continuity: {
    hook: 'Charge is conserved.',
    draw: ({back}) => [
      circle(210, 110, 60, 'none', INK, 4),
      ...[[190, 95], [225, 90], [210, 130]].map(([x, y]) => dot(x, y, RED, 10)),
      arrow(275, 110, 370, 110, AMBER, {w: 6}),
      arrow(145, 110, 50, 110, AMBER, {w: 6}),
      ask('charge?'),
      back(answer('decreases', 36)),
    ],
  },
  wall: {
    hook: 'Shorted out.',
    draw: ({back}) => [
      rect(40, 140, 360, 45, '#cbd5e1', INK),
      label(220, 163, 'perfect conductor', INK, 24),
      ...[90, 180, 270, 360].map((x) => arrow(x, 40, x, 135, BLUE, {w: 5})),
      ask('E tangent?'),
      back(answer('zero', 46)),
    ],
  },
  poynting: {
    hook: 'Right-hand rule for power.',
    draw: ({back}) => [
      arrow(150, 150, 150, 30, BLUE, {w: 6}),
      arrow(150, 150, 280, 190, RED, {w: 6}),
      label(120, 45, 'E', BLUE, 32), label(300, 170, 'H', RED, 32),
      ask('power?'),
      back(arrow(150, 150, 340, 80, GREEN, {w: 7}), answer('E × H', 44)),
    ],
  },
  speed: {
    hook: 'Root of the permittivity.',
    draw: ({back}) => [
      rect(210, 30, 190, 150, '#dbeafe'),
      path('M30 105 Q75 35 120 105 T210 105', 'none', BLUE, 5),
      path('M210 105 Q232 40 255 105 T300 105 T345 105 T390 105', 'none', BLUE, 5),
      label(305, 55, 'εr = 4', INK, 28),
      ask('u = ?'),
      back(answer('c / 2', 46)),
    ],
  },
};

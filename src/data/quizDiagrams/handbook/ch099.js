import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, box, circle, label, line} from './common.js';

const rect = (x, y, w, h, fill, stroke = 'none') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}" stroke-width="3"/>`;
const sum = (x, y) => [circle(x, y, 24, '#ffffff', INK, 3), label(x, y, 'Σ', INK, 26)];

export default {
  integrator: {
    hook: 'One per state.',
    draw: ({back}) => [
      arrow(80, 100, 230, 100, INK, {w: 5}),
      box(240, 55, 160, 90, '?', 'warn'),
      arrow(410, 100, 560, 100, INK, {w: 5}),
      label(320, 195, 'building block', INK, 28),
      back(box(240, 55, 160, 90, '1/s', 'good')),
    ],
  },
  series: {
    hook: 'A chain multiplies.',
    draw: ({back}) => [
      arrow(40, 100, 120, 100, INK, {w: 5}),
      box(125, 60, 120, 80, 'H₁', 'gray'),
      arrow(250, 100, 330, 100, INK, {w: 5}),
      box(335, 60, 120, 80, 'H₂', 'gray'),
      arrow(460, 100, 560, 100, INK, {w: 5}),
      label(300, 195, 'H = ?', AMBER, 34),
      back(rect(200, 170, 200, 50, '#ffffff'), label(300, 195, 'H₁ · H₂', GREEN, 36)),
    ],
  },
  loop: {
    hook: 'One plus the loop.',
    draw: ({back}) => [
      arrow(40, 70, 106, 70, INK, {w: 4}),
      ...sum(130, 70),
      arrow(156, 70, 230, 70, INK, {w: 4}),
      box(235, 40, 110, 60, 'G', 'gray'),
      arrow(350, 70, 450, 70, INK, {w: 4}),
      line(400, 70, 400, 165, INK, {w: 4}),
      line(400, 165, 345, 165, INK, {w: 4}),
      box(235, 135, 110, 60, 'F', 'gray'),
      line(235, 165, 130, 165, INK, {w: 4}),
      arrow(130, 165, 130, 98, INK, {w: 4}),
      label(108, 115, '−', RED, 30),
      label(540, 115, 'Y/X = ?', AMBER, 30),
      back(rect(465, 88, 165, 56, '#ffffff'), label(548, 115, 'G/(1+GF)', GREEN, 30)),
    ],
  },
  order: {
    hook: 'Order equals integrators.',
    draw: ({back}) => [
      label(320, 60, 's⁴ + … in the denominator', INK, 32),
      label(320, 140, 'integrators: ?', AMBER, 34),
      back(rect(170, 115, 300, 55, '#ffffff'), label(320, 140, 'integrators: 4', GREEN, 34)),
    ],
  },
  jordan: {
    hook: 'Twins must queue.',
    draw: ({back}) => [
      label(160, 70, '1 / (s+2)²', INK, 36),
      label(470, 70, 'form?', AMBER, 34),
      back(
        rect(390, 33, 190, 72, '#ffffff'),
        label(485, 70, 'Jordan', GREEN, 36),
        arrow(70, 160, 150, 160, INK, {w: 4}),
        box(155, 130, 130, 60, '1/(s+2)', 'gray'),
        arrow(290, 160, 350, 160, INK, {w: 4}),
        box(355, 130, 130, 60, '1/(s+2)', 'gray'),
        arrow(490, 160, 560, 160, INK, {w: 4}),
      ),
    ],
  },
  pairblock: {
    hook: 'Keep the couple together.',
    draw: ({back}) => [
      line(60, 110, 280, 110, GRAY, {w: 3}),
      line(200, 20, 200, 205, GRAY, {w: 3}),
      label(150, 60, '×', RED, 44),
      label(150, 160, '×', RED, 44),
      label(460, 70, 'build as?', AMBER, 30),
      back(rect(380, 45, 170, 50, '#ffffff'), label(465, 70, 'one block', GREEN, 30), box(360, 120, 210, 70, '2nd order', 'good')),
    ],
  },
  mason: {
    hook: 'Strangers multiply.',
    draw: ({back}) => [
      circle(150, 90, 55, 'none', BLUE, 6),
      circle(430, 90, 55, 'none', RED, 6),
      label(150, 90, 'L₁', BLUE, 32),
      label(430, 90, 'L₂', RED, 32),
      label(320, 190, 'Δ = ?', AMBER, 34),
      back(rect(120, 156, 400, 66, '#ffffff'), label(320, 190, '1 − L₁ − L₂ + L₁L₂', GREEN, 30)),
    ],
  },
};

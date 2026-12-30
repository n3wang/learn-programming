import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, circle, dot, label, line, path} from './common.js';

const rect = (x, y, w, h, fill, stroke = 'none') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}" stroke-width="3"/>`;

export default {
  nodes: {
    hook: 'Dots are signals.',
    draw: ({back}) => [
      arrow(120, 120, 320, 120, INK, {w: 5}),
      arrow(320, 120, 520, 120, INK, {w: 5}),
      dot(120, 120, INK, 13),
      dot(320, 120, INK, 13),
      dot(520, 120, INK, 13),
      label(320, 45, 'dots are ?', AMBER, 34),
      back(rect(190, 20, 270, 50, '#ffffff'), label(320, 45, 'variables', GREEN, 36)),
    ],
  },
  selfloop: {
    hook: 'One minus the loop.',
    draw: ({back}) => [
      arrow(80, 150, 300, 150, INK, {w: 5}),
      path('M300 150 C230 40 370 40 300 150', 'none', BLUE, 6),
      dot(80, 150, INK, 12),
      dot(300, 150, INK, 12),
      label(300, 35, 'G', BLUE, 34),
      label(490, 110, '÷ ?', AMBER, 40),
      back(rect(400, 80, 190, 60, '#ffffff'), label(495, 110, '1 − G', GREEN, 40)),
    ],
  },
  touching: {
    hook: 'No shared dot.',
    draw: ({back}) => [
      circle(180, 100, 55, 'none', BLUE, 6),
      circle(440, 100, 55, 'none', RED, 6),
      label(320, 195, 'nontouching means?', AMBER, 30),
      back(rect(120, 170, 400, 50, '#ffffff'), label(320, 195, 'no node in common', GREEN, 32)),
    ],
  },
  convolve: {
    hook: 'Product there, convolution here.',
    draw: ({back}) => [
      label(150, 80, 'H(s) ·', INK, 36),
      arrow(250, 80, 390, 80, INK, {w: 5}),
      label(490, 80, 'h(t) ?', AMBER, 36),
      back(rect(410, 52, 180, 58, '#ffffff'), label(500, 80, 'h(t) ∗', GREEN, 40), label(320, 160, 'convolution', GREEN, 34)),
    ],
  },
  order: {
    hook: 'Three powers, three states.',
    draw: ({back}) => [
      label(320, 60, '1 / (s³ + …)', INK, 40),
      label(320, 150, 'states: ?', AMBER, 36),
      back(rect(200, 122, 240, 58, '#ffffff'), label(320, 150, 'states: 3', GREEN, 38)),
    ],
  },
  initial: {
    hook: 'The past walks in from the side.',
    draw: ({back}) => [
      arrow(100, 160, 330, 160, INK, {w: 5}),
      arrow(330, 160, 540, 160, INK, {w: 5}),
      dot(100, 160, INK, 12),
      dot(330, 160, INK, 12),
      label(215, 130, '1/s', INK, 28),
      label(330, 40, 'x(0) enters as?', AMBER, 30),
      back(dot(430, 80, RED, 14), arrow(425, 90, 340, 150, RED, {w: 5}), rect(210, 16, 250, 46, '#ffffff'), label(335, 40, 'a source node', GREEN, 30)),
    ],
  },
  observe: {
    hook: 'Unseen is unobservable.',
    draw: ({back}) => [
      arrow(70, 110, 240, 110, INK, {w: 5}),
      arrow(240, 110, 450, 110, INK, {w: 5}),
      arrow(240, 110, 300, 180, INK, {w: 5}),
      dot(240, 110, INK, 12),
      dot(310, 188, RED, 14),
      label(525, 110, 'output', INK, 28),
      label(470, 190, 'this state is?', AMBER, 26),
      back(rect(370, 166, 230, 48, '#ffffff'), label(485, 190, 'unobservable', GREEN, 30)),
    ],
  },
};

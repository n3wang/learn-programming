import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, box, label, line, path} from './common.js';

const rect = (x, y, w, h, fill, stroke = 'none') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}" stroke-width="3"/>`;
const cross = (x, y) => path(`M${x - 10} ${y - 10} L${x + 10} ${y + 10} M${x - 10} ${y + 10} L${x + 10} ${y - 10}`, 'none', RED, 6);

export default {
  box: {
    hook: 'Start from rest.',
    draw: ({back}) => [
      arrow(60, 110, 220, 110, INK, {w: 5}),
      box(230, 60, 180, 100, 'G = Y / X', 'gray'),
      arrow(420, 110, 580, 110, INK, {w: 5}),
      label(320, 195, 'stored energy: ?', AMBER, 30),
      back(rect(180, 172, 290, 48, '#ffffff'), label(320, 196, 'none', GREEN, 36)),
    ],
  },
  decay: {
    hook: 'The sign flips into the denominator.',
    draw: ({back}) => [
      line(60, 190, 300, 190, INK, {w: 3}),
      path('M70 40 C120 140 180 180 290 186', 'none', BLUE, 6),
      label(190, 50, 'exp(−3t)', BLUE, 30),
      label(480, 100, 'F(s) = ?', AMBER, 34),
      back(rect(375, 65, 225, 75, '#ffffff'), label(485, 100, '1/(s+3)', GREEN, 36)),
    ],
  },
  derivative: {
    hook: 'Times s, less where you began.',
    draw: ({back}) => [
      label(150, 110, 'df/dt', INK, 40),
      arrow(240, 110, 360, 110, INK, {w: 5}),
      label(490, 110, '?', AMBER, 44),
      back(rect(380, 66, 240, 88, '#ffffff'), label(500, 110, 'sF − f(0⁻)', GREEN, 34)),
    ],
  },
  impulse: {
    hook: 'Kick it and listen.',
    draw: ({back}) => [
      line(60, 165, 260, 165, INK, {w: 3}),
      arrow(100, 165, 100, 50, RED, {w: 7}),
      label(100, 30, 'δ', RED, 30),
      box(280, 80, 110, 80, 'G(s)', 'gray'),
      label(510, 110, 'response', INK, 28),
      label(320, 205, 'its transform is?', AMBER, 26),
      back(rect(200, 182, 250, 44, '#ffffff'), label(325, 205, 'G(s) itself', GREEN, 30)),
    ],
  },
  delay: {
    hook: 'Late by an exponential.',
    draw: ({back}) => [
      line(40, 170, 340, 170, INK, {w: 3}),
      path('M60 170 L60 70 L130 170', 'none', GRAY, 5),
      path('M200 170 L200 70 L270 170', 'none', BLUE, 5),
      arrow(70, 50, 190, 50, INK, {w: 4}),
      label(130, 25, 't₀', INK, 28),
      label(500, 110, '× ?', AMBER, 40),
      back(rect(405, 80, 200, 60, '#ffffff'), label(505, 110, 'e^(−s t₀)', GREEN, 36)),
    ],
  },
  final: {
    hook: 'Multiply by s, let s vanish.',
    draw: ({back}) => [
      label(180, 60, '5 / (s(s+2))', INK, 34),
      line(60, 195, 560, 195, INK, {w: 3}),
      path('M70 195 C160 120 260 110 550 108', 'none', BLUE, 6),
      label(520, 70, 'ends at ?', AMBER, 30),
      back(rect(430, 45, 180, 48, '#ffffff'), label(520, 70, '2.5', GREEN, 40)),
    ],
  },
  pair: {
    hook: 'Left and lifted: a dying ring.',
    draw: ({back}) => [
      line(60, 110, 280, 110, GRAY, {w: 3}),
      line(200, 20, 200, 205, GRAY, {w: 3}),
      cross(160, 60),
      cross(160, 160),
      label(450, 50, 'response?', AMBER, 30),
      back(path('M330 130 C350 50 370 50 390 130 S430 180 450 130 S490 100 510 130 S550 145 600 133', 'none', BLUE, 5), rect(355, 18, 200, 66, '#ffffff'), label(450, 50, 'rings down', GREEN, 30)),
    ],
  },
};

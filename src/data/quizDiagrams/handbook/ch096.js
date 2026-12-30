import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, box, dot, label, line, path} from './common.js';

const rect = (x, y, w, h, fill, stroke = 'none') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}" stroke-width="3"/>`;

export default {
  soil: {
    hook: 'In first, then down.',
    draw: ({back}) => [
      rect(60, 70, 300, 140, '#fde68a', INK),
      arrow(140, 30, 140, 90, BLUE, {w: 6}),
      arrow(230, 110, 230, 190, RED, {w: 6}),
      label(105, 45, 'in', BLUE, 26),
      label(470, 140, 'this is?', AMBER, 32),
      back(rect(390, 115, 180, 50, '#ffffff'), label(480, 140, 'percolation', GREEN, 30)),
    ],
  },
  pores: {
    hook: 'Air in the pores.',
    draw: ({back}) => [
      rect(70, 40, 300, 160, '#fde68a', INK),
      dot(140, 90, '#ffffff', 26),
      dot(250, 130, '#60a5fa', 26),
      dot(310, 80, '#ffffff', 22),
      dot(160, 160, '#60a5fa', 22),
      label(490, 90, 'air + water', INK, 26),
      label(490, 140, 'which equation?', AMBER, 24),
      back(rect(395, 118, 200, 46, '#ffffff'), label(490, 140, 'Richards', GREEN, 34)),
    ],
  },
  thiessen: {
    hook: 'Nearest ground, biggest say.',
    draw: ({back}) => [
      rect(80, 30, 320, 175, '#ffffff', INK),
      line(250, 30, 200, 205, INK, {w: 3}),
      line(228, 108, 400, 140, INK, {w: 3}),
      dot(140, 110, BLUE, 10),
      dot(320, 75, BLUE, 10),
      dot(300, 170, BLUE, 10),
      label(520, 110, 'weight = ?', AMBER, 28),
      back(path('M80 30 L250 30 L200 205 L80 205 Z', 'rgba(21,128,61,0.3)', GREEN, 3), rect(430, 85, 190, 50, '#ffffff'), label(525, 110, 'area share', GREEN, 30)),
    ],
  },
  horton: {
    hook: 'Thirsty soil fills up.',
    draw: ({back}) => [
      line(80, 195, 560, 195, INK, {w: 3}),
      line(80, 195, 80, 30, INK, {w: 3}),
      label(120, 25, 'rate', INK, 24),
      label(540, 218, 'time', INK, 22),
      label(330, 80, 'what shape?', AMBER, 30),
      back(rect(230, 55, 210, 50, '#ffffff'), path('M90 50 C160 140 240 155 550 160', 'none', BLUE, 6), label(360, 80, 'decays to steady', GREEN, 30)),
    ],
  },
  kinematic: {
    hook: 'Water parallel to the bed.',
    draw: ({back}) => [
      line(60, 130, 560, 190, INK, {w: 6}),
      line(60, 70, 560, 130, BLUE, {w: 5}),
      label(500, 75, 'water', BLUE, 24),
      label(170, 190, 'bed', INK, 24),
      label(320, 40, 'which slopes match?', AMBER, 26),
      back(rect(140, 15, 360, 48, '#ffffff'), label(320, 40, 'friction = bed', GREEN, 32)),
    ],
  },
  curve: {
    hook: 'Higher number, harder ground.',
    draw: ({back}) => [
      box(60, 70, 160, 80, 'CN 60', 'gray'),
      arrow(250, 110, 340, 110, INK, {w: 5}),
      box(370, 70, 160, 80, 'CN 90', 'gray'),
      label(300, 190, 'runoff does what?', AMBER, 28),
      back(rect(160, 166, 290, 50, '#ffffff'), label(300, 190, 'goes up', GREEN, 34)),
    ],
  },
  dam: {
    hook: 'Plan for the worst.',
    draw: ({back}) => [
      path('M300 60 L350 60 L420 190 L280 190 Z', '#9ca3af', INK, 4),
      path('M60 90 L300 80 L282 190 L60 190 Z', '#93c5fd', BLUE, 3),
      label(510, 100, 'design', INK, 28),
      label(510, 145, 'flood?', AMBER, 30),
      back(rect(445, 122, 135, 46, '#ffffff'), label(512, 145, 'PMF', GREEN, 38)),
    ],
  },
};

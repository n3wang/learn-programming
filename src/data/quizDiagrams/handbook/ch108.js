import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, box, circle, dot, label, line, path} from './common.js';

const rect = (x, y, w, h, fill, stroke = 'none') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}" stroke-width="3"/>`;
const resistor = (x, y) => path(`M${x} ${y} h40 l8 -16 l16 32 l16 -32 l16 32 l16 -32 l8 16 h40`, 'none', INK, 4);

export default {
  count: {
    hook: 'One node is the yardstick.',
    draw: ({back}) => [
      line(100, 60, 300, 60, INK, {w: 3}),
      line(100, 60, 200, 170, INK, {w: 3}),
      line(300, 60, 200, 170, INK, {w: 3}),
      dot(100, 60, INK, 12),
      dot(300, 60, INK, 12),
      dot(200, 170, INK, 12),
      label(470, 100, '3 nodes: ? eqs', AMBER, 32),
      back(dot(200, 170, GRAY, 16), rect(345, 70, 260, 60, '#ffffff'), label(475, 100, '2 equations', GREEN, 36)),
    ],
  },
  resistor: {
    hook: 'Difference over resistance.',
    draw: ({back}) => [
      resistor(200, 80),
      dot(200, 80, INK, 9),
      dot(360, 80, INK, 9),
      label(200, 40, 'v1', BLUE, 30),
      label(360, 40, 'v2', BLUE, 30),
      label(280, 160, 'i = ?', AMBER, 40),
      back(rect(150, 130, 260, 62, '#ffffff'), label(280, 160, '(v1 − v2)/R', GREEN, 36)),
    ],
  },
  source: {
    hook: 'Give its current a name.',
    draw: ({back}) => [
      circle(200, 100, 50, '#ffffff', INK, 4),
      label(200, 80, '+', INK, 30),
      label(200, 122, '−', INK, 30),
      line(200, 20, 200, 50, INK, {w: 4}),
      line(200, 150, 200, 200, INK, {w: 4}),
      label(450, 100, 'current = ?', AMBER, 34),
      back(rect(330, 62, 260, 80, '#ffffff'), label(460, 88, 'a new', GREEN, 34), label(460, 124, 'unknown', GREEN, 34)),
    ],
  },
  law: {
    hook: 'Round the loop, volts.',
    draw: ({back}) => [
      rect(150, 40, 220, 140, 'none', INK),
      path('M230 130 C200 100 230 70 270 80 S310 130 270 145', 'none', BLUE, 5),
      arrow(275, 143, 250, 145, BLUE, {w: 5}),
      label(490, 105, 'which law?', AMBER, 34),
      back(rect(395, 75, 200, 62, '#ffffff'), label(495, 105, 'KVL', GREEN, 44)),
    ],
  },
  shared: {
    hook: 'Opposing currents subtract.',
    draw: ({back}) => [
      line(320, 20, 320, 180, INK, {w: 4}),
      rect(300, 70, 40, 60, '#fde9c8', INK),
      path('M200 130 A50 50 0 1 1 220 140', 'none', BLUE, 5),
      path('M440 130 A50 50 0 1 1 460 140', 'none', AMBER, 5),
      label(210, 100, 'i1', BLUE, 30),
      label(450, 100, 'i2', AMBER, 30),
      label(560, 190, 'v = ?', INK, 32),
      back(rect(465, 165, 175, 56, '#ffffff'), label(550, 190, 'R(i1 − i2)', GREEN, 30)),
    ],
  },
  planar: {
    hook: 'No crossings allowed.',
    draw: ({back}) => [
      rect(120, 40, 180, 140, 'none', INK),
      line(120, 40, 300, 180, INK, {w: 3}),
      line(300, 40, 120, 180, INK, {w: 3}),
      label(470, 105, 'meshes?', AMBER, 36),
      back(rect(370, 75, 230, 62, '#ffffff'), label(485, 105, 'planar only', GREEN, 34)),
    ],
  },
  dependent: {
    hook: 'Name the controller first.',
    draw: ({back}) => [
      path('M200 40 L250 100 L200 160 L150 100 Z', '#ffffff', INK, 4),
      label(200, 100, '2 i2', INK, 28),
      label(450, 100, 'i2 = ?', AMBER, 38),
      back(rect(340, 68, 260, 66, '#ffffff'), label(470, 100, 'use unknowns', GREEN, 32)),
    ],
  },
};

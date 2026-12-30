import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, box, circle, dot, label, line, path} from './common.js';

const rect = (x, y, w, h, fill, stroke = 'none') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}" stroke-width="3"/>`;

export default {
  diameter: {
    hook: 'Area goes as the square.',
    draw: ({back}) => [
      circle(120, 100, 30, '#fde9c8', INK, 4),
      label(120, 175, 'R', INK, 30),
      circle(330, 100, 60, '#fde9c8', INK, 4),
      label(330, 185, '2× diameter', INK, 24),
      label(520, 100, '?', AMBER, 52),
      back(rect(440, 50, 160, 90, '#ffffff'), label(520, 100, 'R / 4', GREEN, 40)),
    ],
  },
  square: {
    hook: 'A square is a square.',
    draw: ({back}) => [
      rect(70, 80, 60, 60, '#dbeafe', BLUE),
      label(100, 175, '100 Ω', BLUE, 28),
      rect(260, 30, 160, 160, '#dbeafe', BLUE),
      label(340, 110, '?', AMBER, 52),
      back(rect(280, 62, 120, 90, '#dcfce7'), label(340, 110, '100 Ω', GREEN, 36)),
    ],
  },
  bands: {
    hook: 'Four, seven, two zeros.',
    draw: ({back}) => [
      line(40, 90, 130, 90, GRAY, {w: 6}),
      line(510, 90, 600, 90, GRAY, {w: 6}),
      rect(130, 50, 380, 80, '#fde9c8', INK),
      rect(180, 50, 36, 80, '#facc15'),
      rect(250, 50, 36, 80, '#7c3aed'),
      rect(320, 50, 36, 80, '#dc2626'),
      label(320, 180, '? Ω', AMBER, 36),
      back(rect(230, 152, 180, 58, '#ffffff'), label(320, 180, '4.7 kΩ', GREEN, 38)),
    ],
  },
  largest: {
    hook: 'Big and cheap, but leaky.',
    draw: ({back}) => [
      line(60, 160, 600, 160, INK, {w: 3}),
      label(90, 190, 'pF', INK, 26),
      label(560, 190, 'mF', INK, 26),
      line(70, 60, 260, 60, GRAY, {w: 10}),
      line(380, 110, 590, 110, AMBER, {w: 10}),
      label(470, 70, '?', AMBER, 44),
      back(rect(330, 28, 290, 66, '#ffffff'), label(475, 66, 'Al electrolytic', GREEN, 30)),
    ],
  },
  short: {
    hook: 'Charge creeps back.',
    draw: ({back}) => [
      line(250, 60, 250, 160, INK, {w: 8}),
      line(300, 60, 300, 160, INK, {w: 8}),
      line(150, 110, 250, 110, INK, {w: 4}),
      line(300, 110, 400, 110, INK, {w: 4}),
      line(150, 110, 150, 35, GRAY, {w: 5}),
      line(150, 35, 400, 35, GRAY, {w: 5}),
      line(400, 35, 400, 110, GRAY, {w: 5}),
      label(520, 110, 'why?', AMBER, 40),
      back(rect(420, 70, 210, 80, '#ffffff'), label(525, 95, 'dielectric', GREEN, 30), label(525, 130, 'absorption', GREEN, 30)),
    ],
  },
  turns: {
    hook: 'Turns count twice.',
    draw: ({back}) => [
      label(180, 60, 'N → 2N', INK, 40),
      label(180, 150, 'L → ?', AMBER, 40),
      ...[0, 1, 2, 3].map((k) => circle(400 + k * 40, 105, 35, 'none', BLUE, 5)),
      back(rect(90, 120, 190, 60, '#ffffff'), label(180, 150, 'L → 4L', GREEN, 40)),
    ],
  },
  qf: {
    hook: 'Low loss, high Q.',
    draw: ({back}) => [
      label(180, 100, 'DF = 0.01', INK, 38),
      arrow(300, 100, 390, 100, INK, {w: 5}),
      label(480, 100, 'Q = ?', AMBER, 40),
      back(rect(400, 54, 180, 80, '#ffffff'), label(485, 100, 'Q = 100', GREEN, 40)),
    ],
  },
};

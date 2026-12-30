import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, box, circle, dot, label, line, path} from './common.js';

const rect = (x, y, w, h, fill, stroke = 'none') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}" stroke-width="3"/>`;

export default {
  screen: {
    hook: 'Catch the rags first.',
    draw: ({back}) => [
      line(300, 40, 300, 180, INK, {w: 5}),
      line(330, 40, 330, 180, INK, {w: 5}),
      line(360, 40, 360, 180, INK, {w: 5}),
      path('M120 90 q30 -40 60 0 q20 40 -30 40 q-50 5 -30 -40 Z', '#9ca3af', INK, 3),
      dot(220, 150, AMBER, 9),
      arrow(90, 185, 270, 185, BLUE, {w: 6}),
      label(490, 115, 'why?', AMBER, 34),
      back(rect(400, 90, 190, 50, '#ffffff'), label(495, 115, 'save the plant', GREEN, 28)),
    ],
  },
  film: {
    hook: 'Slime on stones.',
    draw: ({back}) => [
      circle(210, 150, 38, '#d1d5db', GREEN, 9),
      circle(300, 165, 34, '#d1d5db', GREEN, 9),
      circle(385, 148, 40, '#d1d5db', GREEN, 9),
      arrow(240, 30, 240, 100, BLUE, {w: 5}),
      arrow(350, 30, 350, 90, BLUE, {w: 5}),
      label(510, 80, 'process?', AMBER, 30),
      back(rect(430, 55, 190, 90, '#ffffff'), label(515, 80, 'trickling', GREEN, 30), label(515, 120, 'filter', GREEN, 30)),
    ],
  },
  nitrify: {
    hook: 'Changed, not gone.',
    draw: ({back}) => [
      box(60, 80, 170, 70, 'ammonia', 'warn'),
      arrow(250, 115, 380, 115, INK, {w: 5}),
      label(315, 80, 'air', BLUE, 24),
      box(400, 80, 180, 70, 'N is now…?', 'gray'),
      back(box(400, 80, 180, 70, 'nitrate', 'info')),
    ],
  },
  denit: {
    hook: 'No air: breathe the nitrate.',
    draw: ({back}) => [
      rect(60, 90, 300, 110, '#dbeafe', INK),
      label(210, 145, 'nitrate', INK, 30),
      circle(170, 45, 12, 'none', GRAY, 3),
      circle(240, 35, 16, 'none', GRAY, 3),
      label(490, 100, 'needs?', AMBER, 30),
      back(rect(390, 60, 220, 110, '#ffffff'), label(500, 90, 'no oxygen,', GREEN, 28), label(500, 135, 'add carbon', GREEN, 28)),
    ],
  },
  thicken: {
    hook: 'Four times thicker, a quarter the size.',
    draw: ({back}) => [
      rect(100, 40, 130, 150, '#d6b98c', INK),
      label(165, 215, '1 % solids', INK, 24),
      arrow(260, 115, 360, 115, INK, {w: 5}),
      rect(390, 40, 130, 150, 'none', GRAY),
      label(455, 115, '?', AMBER, 40),
      label(455, 215, '4 % solids', INK, 24),
      back(rect(393, 43, 124, 144, '#ffffff'), rect(393, 152, 124, 35, AMBER), label(455, 100, '¼', GREEN, 40)),
    ],
  },
  methane: {
    hook: 'No air, free fuel.',
    draw: ({back}) => [
      path('M220 190 L220 90 Q320 30 420 90 L420 190 Z', '#d6b98c', INK, 4),
      label(320, 145, 'no air', INK, 28),
      arrow(420, 70, 500, 40, GRAY, {w: 5}),
      label(540, 90, 'gas?', AMBER, 30),
      back(rect(490, 65, 130, 50, '#ffffff'), label(545, 90, 'methane', GREEN, 28)),
    ],
  },
  combined: {
    hook: 'One pipe for both.',
    draw: ({back}) => [
      path('M60 50 L220 50 L320 115', 'none', AMBER, 14),
      path('M60 185 L220 185 L320 115', 'none', BLUE, 14),
      line(320, 115, 440, 115, GRAY, {w: 18}),
      label(130, 25, 'sanitary', AMBER, 24),
      label(130, 215, 'stormwater', BLUE, 24),
      label(520, 115, 'name?', INK, 30),
      back(rect(455, 90, 160, 50, '#ffffff'), label(530, 115, 'combined', GREEN, 30)),
    ],
  },
};

import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, box, circle, dot, label, line, path} from './common.js';

const rect = (x, y, w, h, fill, stroke = 'none') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}" stroke-width="3"/>`;

export default {
  cradle: {
    hook: 'You made it, you own it.',
    draw: ({back}) => [
      box(30, 80, 140, 70, 'generator', 'info'),
      arrow(185, 115, 240, 115, INK, {w: 4}),
      box(250, 80, 140, 70, 'transport', 'gray'),
      arrow(405, 115, 460, 115, INK, {w: 4}),
      box(470, 80, 140, 70, 'disposal', 'gray'),
      label(320, 40, 'who stays responsible?', AMBER, 30),
      back(rect(130, 15, 380, 50, '#ffffff'), label(320, 40, 'the generator', GREEN, 34), line(100, 180, 540, 180, GREEN, {w: 5}), line(100, 180, 100, 155, GREEN, {w: 5})),
    ],
  },
  ph: {
    hook: 'Ends of the scale bite.',
    draw: ({back}) => [
      rect(70, 100, 90, 40, '#fca5a5'),
      rect(160, 100, 340, 40, '#e5e7eb'),
      rect(500, 100, 70, 40, '#c4b5fd'),
      label(70, 170, '0', INK, 24),
      label(570, 170, '14', INK, 24),
      arrow(137, 40, 137, 95, INK, {w: 5}),
      label(230, 55, 'pH 1.5 is…?', INK, 28),
      back(rect(146, 30, 200, 50, '#ffffff'), label(245, 55, 'corrosive', RED, 30)),
    ],
  },
  tclp: {
    hook: 'What washes out.',
    draw: ({back}) => [
      path('M240 50 L240 180 Q320 200 400 180 L400 50', '#dbeafe', INK, 4),
      circle(290, 165, 14, '#9ca3af'),
      circle(330, 170, 18, '#9ca3af'),
      circle(370, 162, 12, '#9ca3af'),
      dot(300, 110, RED, 5),
      dot(350, 90, RED, 5),
      dot(330, 130, RED, 5),
      label(520, 110, 'measures?', AMBER, 30),
      back(rect(430, 85, 190, 50, '#ffffff'), label(525, 110, 'leaching', GREEN, 32)),
    ],
  },
  mixed: {
    hook: 'Two rule books at once.',
    draw: ({back}) => [
      circle(260, 115, 90, 'none', AMBER, 6),
      circle(380, 115, 90, 'none', BLUE, 6),
      label(215, 115, 'haz.', AMBER, 28),
      label(425, 115, 'radio.', BLUE, 28),
      label(320, 115, '?', INK, 34),
      back(rect(285, 90, 70, 50, '#ffffff'), label(320, 115, 'mixed', GREEN, 24)),
    ],
  },
  manifest: {
    hook: 'The paper rides along.',
    draw: ({back}) => [
      rect(140, 90, 150, 70, BLUE),
      rect(295, 115, 55, 45, INK),
      circle(175, 170, 16, INK),
      circle(320, 170, 16, INK),
      rect(420, 50, 100, 130, '#ffffff', INK),
      line(438, 80, 502, 80, GRAY, {w: 5}),
      line(438, 105, 502, 105, GRAY, {w: 5}),
      line(438, 130, 502, 130, GRAY, {w: 5}),
      label(200, 45, 'which paper?', AMBER, 30),
      back(rect(90, 20, 220, 50, '#ffffff'), label(200, 45, 'manifest', GREEN, 34)),
    ],
  },
  half: {
    hook: 'Halve, halve, halve.',
    draw: ({back}) => [
      rect(90, 40, 80, 150, AMBER),
      rect(210, 115, 80, 75, AMBER),
      rect(330, 152, 80, 38, AMBER),
      rect(450, 171, 80, 19, GRAY),
      label(130, 215, '1', INK, 24),
      label(250, 215, '1/2', INK, 24),
      label(370, 215, '1/4', INK, 24),
      label(490, 140, '?', AMBER, 36),
      back(rect(455, 112, 70, 55, '#ffffff'), label(490, 140, '1/8', GREEN, 32)),
    ],
  },
  ladder: {
    hook: 'Do not make it.',
    draw: ({back}) => [
      box(190, 20, 260, 45, '?', 'gray'),
      box(220, 75, 200, 40, 'recycle', 'gray'),
      box(245, 125, 150, 40, 'treat', 'gray'),
      box(270, 175, 100, 40, 'bury', 'gray'),
      arrow(130, 200, 130, 35, INK, {w: 5}),
      label(75, 115, 'better', INK, 24),
      back(box(190, 20, 260, 45, 'reduce', 'good')),
    ],
  },
};

import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, box, circle, label, line, path} from './common.js';

const rect = (x, y, w, h, fill, stroke = 'none') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}" stroke-width="3"/>`;

export default {
  continuity: {
    hook: 'Area times speed.',
    draw: ({back}) => [
      rect(80, 70, 360, 100, '#dbeafe', INK),
      arrow(140, 120, 300, 120, BLUE, {w: 7}),
      label(220, 45, '3 ft/s', BLUE, 28),
      label(380, 120, '2 ft²', INK, 28),
      label(540, 120, 'Q = ?', AMBER, 34),
      back(rect(470, 85, 150, 68, '#ffffff'), label(545, 120, '6 cfs', GREEN, 36)),
    ],
  },
  column: {
    hook: 'Two point three one feet per psi.',
    draw: ({back}) => [
      rect(230, 20, 70, 175, '#93c5fd', INK),
      line(330, 20, 330, 195, INK, {w: 3}),
      label(390, 110, '23.1 ft', INK, 28),
      circle(265, 208, 14, '#ffffff', INK, 3),
      label(130, 200, 'psi?', AMBER, 32),
      back(rect(70, 175, 120, 50, '#ffffff'), label(130, 200, '10 psi', GREEN, 34)),
    ],
  },
  hammer: {
    hook: 'Stop it fast, it hits hard.',
    draw: ({back}) => [
      rect(60, 90, 460, 60, '#dbeafe', INK),
      arrow(120, 120, 330, 120, BLUE, {w: 7}),
      rect(520, 60, 22, 120, RED, INK),
      label(550, 30, 'slam shut', INK, 24),
      label(280, 200, 'what happens?', AMBER, 28),
      back(path('M500 90 l-30 -25 l22 2 l-28 -30 M500 150 l-30 25 l22 -2 l-28 30', 'none', RED, 5), rect(165, 172, 250, 58, '#ffffff'), label(290, 200, 'water hammer', RED, 30)),
    ],
  },
  parallel: {
    hook: 'Same ends, same drop.',
    draw: ({back}) => [
      path('M60 115 L160 115 L220 55 L420 55 L480 115 L580 115', 'none', BLUE, 14),
      path('M160 115 L220 175 L420 175 L480 115', 'none', BLUE, 8),
      label(320, 30, 'large', INK, 24),
      label(320, 205, 'small', INK, 24),
      label(320, 115, 'same what?', AMBER, 28),
      back(rect(230, 90, 180, 50, '#ffffff'), label(320, 115, 'head loss', GREEN, 30)),
    ],
  },
  radius: {
    hook: 'Water area over wet edge.',
    draw: ({back}) => [
      path('M110 40 L180 180 L380 180 L450 40', 'none', INK, 5),
      path('M135 90 L425 90 L380 180 L180 180 Z', '#dbeafe', 'none', 0),
      path('M135 90 L180 180 L380 180 L425 90', 'none', RED, 7),
      label(540, 90, 'R = ?', AMBER, 32),
      back(rect(455, 65, 175, 110, '#ffffff'), label(545, 90, 'area', BLUE, 28), line(490, 115, 600, 115, INK, {w: 3}), label(545, 145, 'wet edge', RED, 26)),
    ],
  },
  venturi: {
    hook: 'Gently in, gently out.',
    draw: ({back}) => [
      path('M60 60 L200 60 L280 95 L340 95 L520 60 L580 60 L580 160 L520 160 L340 125 L280 125 L200 160 L60 160 Z', '#dbeafe', INK, 4),
      line(160, 60, 160, 20, INK, {w: 5}),
      line(310, 95, 310, 20, INK, {w: 5}),
      label(320, 200, 'name?', AMBER, 30),
      back(rect(240, 176, 170, 50, '#ffffff'), label(325, 200, 'Venturi', GREEN, 34)),
    ],
  },
  series: {
    hook: 'One after another stacks the lift.',
    draw: ({back}) => [
      line(40, 120, 600, 120, BLUE, {w: 10}),
      circle(220, 120, 38, '#e5e7eb', INK, 4),
      circle(380, 120, 38, '#e5e7eb', INK, 4),
      label(220, 120, 'P', INK, 32),
      label(380, 120, 'P', INK, 32),
      label(320, 40, 'adds what?', AMBER, 30),
      back(rect(230, 15, 180, 50, '#ffffff'), label(320, 40, 'head', GREEN, 36)),
    ],
  },
};

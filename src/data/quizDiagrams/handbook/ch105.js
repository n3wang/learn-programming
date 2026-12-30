import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, box, circle, dot, label, line, path} from './common.js';

const rect = (x, y, w, h, fill, stroke = 'none') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}" stroke-width="3"/>`;

export default {
  shift: {
    hook: 'z steps ahead.',
    draw: ({back}) => [
      label(170, 80, 'x(k+1)', INK, 40),
      arrow(260, 80, 380, 80, INK, {w: 5}),
      label(470, 80, '? X(z)', AMBER, 40),
      back(rect(390, 50, 200, 62, '#ffffff'), label(480, 80, 'z X(z)', GREEN, 40)),
    ],
  },
  stepz: {
    hook: 'z over z minus one.',
    draw: ({back}) => [
      line(40, 130, 340, 130, INK, {w: 3}),
      ...[0, 1, 2, 3, 4].flatMap((k) => [line(90 + k * 55, 130, 90 + k * 55, 60, BLUE, {w: 5}), dot(90 + k * 55, 60, BLUE, 8)]),
      label(480, 95, 'X(z) = ?', AMBER, 36),
      back(rect(370, 64, 250, 62, '#ffffff'), label(492, 95, 'z / (z − 1)', GREEN, 36)),
    ],
  },
  copies: {
    hook: 'Copies every ωs.',
    draw: ({back}) => [
      line(20, 150, 620, 150, INK, {w: 3}),
      path('M270 150 L320 60 L370 150', '#dbeafe', BLUE, 5),
      label(320, 185, 'sample it…', INK, 28),
      label(500, 80, '?', AMBER, 44),
      label(140, 80, '?', AMBER, 44),
      back(rect(100, 32, 80, 88, '#ffffff'), rect(460, 32, 80, 88, '#ffffff'), path('M80 150 L130 60 L180 150', '#dcfce7', GREEN, 5), path('M460 150 L510 60 L560 150', '#dcfce7', GREEN, 5)),
    ],
  },
  fold: {
    hook: 'Fold at half the rate.',
    draw: ({back}) => [
      line(40, 130, 600, 130, INK, {w: 3}),
      line(340, 40, 340, 140, GRAY, {w: 4, d: 1}),
      label(340, 170, '5 Hz', GRAY, 28),
      dot(460, 130, RED, 14),
      label(460, 100, '7 Hz', RED, 30),
      label(220, 100, '?', AMBER, 44),
      back(rect(160, 66, 120, 56, '#ffffff'), dot(220, 130, GREEN, 14), label(220, 95, '3 Hz', GREEN, 32)),
    ],
  },
  circle: {
    hook: 'Stay inside the ring.',
    draw: ({back}) => [
      line(120, 110, 360, 110, GRAY, {w: 3}),
      line(240, 10, 240, 210, GRAY, {w: 3}),
      circle(240, 110, 90, 'none', INK, 5),
      label(500, 110, 'poles where?', AMBER, 32),
      back(circle(240, 110, 87, '#dcfce7', GREEN, 3), label(210, 80, '×', RED, 40), label(210, 140, '×', RED, 40), rect(390, 82, 220, 58, '#ffffff'), label(500, 110, 'inside', GREEN, 40)),
    ],
  },
  fir: {
    hook: 'It stops.',
    draw: ({back}) => [
      line(40, 140, 420, 140, INK, {w: 3}),
      ...[80, 60, 95, 45].flatMap((h, k) => [line(90 + k * 55, 140, 90 + k * 55, 140 - h, BLUE, {w: 5}), dot(90 + k * 55, 140 - h, BLUE, 8)]),
      ...[4, 5, 6].map((k) => dot(90 + k * 55, 140, GRAY, 8)),
      label(530, 90, 'name?', AMBER, 36),
      back(rect(460, 62, 150, 58, '#ffffff'), label(535, 90, 'FIR', GREEN, 44)),
    ],
  },
  kalman: {
    hook: 'Smallest squared miss.',
    draw: ({back}) => [
      path('M80 40 Q240 280 400 40', 'none', BLUE, 6),
      line(60, 190, 440, 190, INK, {w: 3}),
      label(240, 30, 'error against gain K', INK, 28),
      label(540, 110, 'best K?', AMBER, 32),
      back(dot(240, 160, RED, 13), line(240, 160, 240, 190, RED, {w: 4}), rect(450, 78, 180, 66, '#ffffff'), label(540, 110, 'least error', GREEN, 30)),
    ],
  },
};

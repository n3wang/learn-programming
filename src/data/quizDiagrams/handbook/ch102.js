import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, box, circle, dot, label, line, path} from './common.js';

const rect = (x, y, w, h, fill, stroke = 'none') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}" stroke-width="3"/>`;
const wave = (x, y, a, c) => path(`M${x} ${y} Q${x + 20} ${y - a} ${x + 40} ${y} T${x + 80} ${y} T${x + 120} ${y} T${x + 160} ${y}`, 'none', c, 5);

export default {
  same: {
    hook: 'Same beat, new size and timing.',
    draw: ({back}) => [
      wave(40, 100, 70, BLUE),
      box(235, 60, 130, 80, 'H', 'gray'),
      label(490, 100, '?', AMBER, 44),
      back(rect(400, 40, 200, 125, '#ffffff'), wave(420, 100, 40, GREEN), label(500, 185, 'same frequency', GREEN, 26)),
    ],
  },
  decibel: {
    hook: 'Twenty per factor of ten.',
    draw: ({back}) => [
      label(320, 60, 'voltage gain × 10', INK, 36),
      label(320, 150, '? dB', AMBER, 44),
      back(rect(230, 118, 180, 66, '#ffffff'), label(320, 150, '20 dB', GREEN, 44)),
    ],
  },
  corner: {
    hook: 'Three at the knee.',
    draw: ({back}) => [
      line(60, 60, 300, 60, GRAY, {w: 4}),
      line(300, 60, 560, 185, GRAY, {w: 4}),
      path('M60 62 C220 66 270 80 300 95 S420 120 560 188', 'none', BLUE, 5),
      line(300, 62, 300, 92, RED, {w: 4}),
      label(450, 36, 'gap = ?', AMBER, 32),
      back(rect(370, 6, 170, 60, '#ffffff'), label(450, 36, '3 dB', GREEN, 36)),
    ],
  },
  slope: {
    hook: 'One pole, twenty down.',
    draw: ({back}) => [
      line(80, 50, 300, 50, INK, {w: 5}),
      line(300, 50, 500, 170, BLUE, {w: 5}),
      dot(300, 50, RED, 10),
      label(510, 50, 'slope?', AMBER, 34),
      back(rect(390, 18, 245, 64, '#ffffff'), label(512, 50, '−20 dB/dec', GREEN, 34)),
    ],
  },
  peak: {
    hook: 'Lines miss the hump.',
    draw: ({back}) => [
      line(60, 100, 300, 100, GRAY, {w: 4}),
      line(300, 100, 500, 185, GRAY, {w: 4}),
      path('M60 100 C220 100 270 90 295 30 C320 90 360 130 500 188', 'none', BLUE, 5),
      label(480, 70, 'ζ is?', AMBER, 36),
      back(rect(400, 42, 200, 58, '#ffffff'), label(495, 70, 'small', GREEN, 38)),
    ],
  },
  nyquist: {
    hook: 'Real across, imaginary up.',
    draw: ({back}) => [
      arrow(120, 60, 500, 60, INK, {w: 4}),
      arrow(220, 200, 220, 15, INK, {w: 4}),
      path('M420 60 C430 200 180 220 190 100 C195 70 210 55 220 60', 'none', BLUE, 5),
      label(560, 60, '?', AMBER, 40),
      label(265, 30, '?', AMBER, 40),
      back(rect(520, 22, 100, 76, '#ffffff'), label(570, 60, 'Re', GREEN, 36), rect(232, 0, 90, 58, '#ffffff'), label(275, 30, 'Im', GREEN, 36)),
    ],
  },
  origin: {
    hook: 'j points up.',
    draw: ({back}) => [
      line(100, 160, 360, 160, GRAY, {w: 3}),
      arrow(220, 160, 220, 40, BLUE, {w: 6}),
      label(150, 80, 'jω', BLUE, 38),
      label(470, 100, 'phase?', AMBER, 36),
      back(rect(390, 72, 170, 58, '#ffffff'), label(475, 100, '+90°', GREEN, 42)),
    ],
  },
};

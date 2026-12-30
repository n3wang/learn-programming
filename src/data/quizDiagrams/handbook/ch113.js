import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, box, circle, dot, label, line, path} from './common.js';

const rect = (x, y, w, h, fill, stroke = 'none') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}" stroke-width="3"/>`;
const answer = (text, size = 34, y = 100) => [rect(400, y - 36, 240, 72, '#ffffff'), label(520, y, text, GREEN, size)];
const ask = (text, size = 34, y = 100) => label(520, y, text, AMBER, size);

export default {
  dvdt: {
    hook: 'Steep edges leak.',
    draw: ({back}) => [
      path('M60 160 H140 V60 H240 V160 H320 V60 H380', 'none', BLUE, 5),
      ask('i = ?'),
      back(answer('C dv/dt', 40)),
    ],
  },
  length: {
    hook: 'One twentieth.',
    draw: ({back}) => [
      line(60, 70, 380, 70, INK, {w: 8}),
      line(60, 160, 380, 160, GRAY, {w: 4}),
      line(380, 70, 380, 160, INK, {w: 5}),
      label(220, 40, 'ground lead', INK, 28),
      ask('< ?'),
      back(answer('λ/20', 46)),
    ],
  },
  single: {
    hook: 'One meeting place.',
    draw: ({back}) => [
      box(60, 30, 80, 50, 'A', 'gray'), box(180, 30, 80, 50, 'B', 'gray'), box(300, 30, 80, 50, 'C', 'gray'),
      ask('at low f?'),
      back(line(100, 80, 220, 170, INK, {w: 4}), line(220, 80, 220, 170, INK, {w: 4}), line(340, 80, 220, 170, INK, {w: 4}), dot(220, 170, GREEN, 14), answer('single point', 32)),
    ],
  },
  magnetic: {
    hook: 'Give the flux a path.',
    draw: ({back}) => [
      ...[50, 100, 150].map((y) => arrow(50, y, 200, y, BLUE, {w: 5})),
      rect(210, 20, 50, 170, '#cbd5e1', INK),
      label(330, 100, 'H', BLUE, 40),
      ask('material?'),
      back(rect(210, 20, 50, 170, '#86efac', INK), answer('iron, thick', 34)),
    ],
  },
  slot: {
    hook: 'A slot is an antenna.',
    draw: ({back}) => [
      rect(60, 30, 330, 160, '#cbd5e1', INK),
      rect(110, 100, 240, 16, '#ffffff', INK),
      label(230, 70, 'L', INK, 36),
      ask('L = ?'),
      back(answer('≥ λ/2', 42)),
    ],
  },
  faraday: {
    hook: 'A grounded screen.',
    draw: ({back}) => [
      ...[50, 80, 110, 140].map((y) => circle(150, y, 18, 'none', BLUE, 5)),
      ...[50, 80, 110, 140].map((y) => circle(280, y, 18, 'none', AMBER, 5)),
      line(215, 25, 215, 170, INK, {w: 6}),
      line(215, 170, 215, 195, INK, {w: 4}),
      ask('cuts?'),
      back(answer('CM noise', 38)),
    ],
  },
  matched: {
    hook: 'The field is not 50 ohms.',
    draw: ({back}) => [
      box(40, 70, 90, 60, '50 Ω', 'gray'),
      box(165, 70, 100, 60, 'filter', 'info'),
      box(300, 70, 90, 60, '50 Ω', 'gray'),
      line(130, 100, 165, 100, INK, {w: 4}), line(265, 100, 300, 100, INK, {w: 4}),
      ask('flaw?'),
      back(answer('matched', 38)),
    ],
  },
};

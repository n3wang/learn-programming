import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, axes, box, circle, dot, ground, label, line, path, plot} from './common.js';

const bar = (x, y, rad = 10) => circle(x, y, rad, INK, INK, 2);

export default {
  block: {
    hook: 'Steel takes the tension.',
    draw: ({back}) => [
      box(180, 30, 120, 180, '', 'gray'),
      line(160, 90, 420, 90, GRAY, {w: 3, dash: 1}),
      label(456, 90, 'N.A.', GRAY, 18),
      [210, 240, 270].map((x) => bar(x, 186)).join(''),
      back([44, 60, 76].map((y) => arrow(390, y, 320, y, BLUE, {w: 3})).join(''), arrow(320, 186, 410, 186, RED, {w: 5}), label(500, 140, 'no concrete', GRAY, 20), label(500, 164, 'tension', GRAY, 20)),
    ],
  },
  air: {
    hook: 'Bubbles relieve ice pressure.',
    draw: ({back}) => [
      box(160, 40, 320, 160, '', 'gray'),
      [[200, 80], [260, 150], [320, 90], [380, 160], [430, 80], [230, 180], [350, 130]].map(([x, y]) => circle(x, y, 11, '#fff', BLUE, 3)).join(''),
      back(label(320, 226, 'room for ice', GREEN, 24)),
    ],
  },
  cracks: {
    hook: 'Diagonal cracks where shear is high.',
    draw: ({back}) => [
      box(90, 80, 460, 80, '', 'gray'),
      path('M115 160 l-20 30 h40 z M525 160 l-20 30 h40 z', '#e5e7eb', INK, 3),
      Array.from({length: 9}, (_, i) => arrow(110 + i * 52.5, 30, 110 + i * 52.5, 74, BLUE, {w: 3})).join(''),
      back([[140, 1], [175, 1], [500, -1], [465, -1]].map(([x, s]) => line(x, 152, x + 40 * s, 96, RED, {w: 4})).join(''), label(320, 214, 'near supports', RED, 24)),
    ],
  },
  bars: {
    hook: 'Spread the steel.',
    draw: ({back}) => [
      box(70, 50, 200, 120, '', 'gray'),
      box(370, 50, 200, 120, '', 'gray'),
      bar(170, 145, 22),
      [400, 435, 470, 505, 540].map((x) => bar(x, 145, 10)).join(''),
      label(170, 30, 'one big', INK, 20),
      label(470, 30, 'many small', INK, 20),
      back(path('M160 170 l8 -40 l-6 -30', 'none', RED, 6), [410, 450, 490, 530].map((x) => line(x, 170, x, 148, RED, {w: 1.5})).join(''), label(470, 208, 'fine cracks', GREEN, 24)),
    ],
  },
  tendon: {
    hook: 'Precompress the face that will be pulled.',
    draw: ({back}) => [
      box(100, 60, 440, 110, '', 'gray'),
      line(100, 115, 540, 115, GRAY, {w: 2, dash: 1}),
      line(100, 148, 540, 148, AMBER, {w: 6}),
      arrow(40, 148, 96, 148, AMBER, {w: 6}),
      arrow(600, 148, 544, 148, AMBER, {w: 6}),
      back(label(320, 210, 'bottom in compression', GREEN, 26)),
    ],
  },
};

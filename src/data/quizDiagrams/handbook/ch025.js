import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, axes, box, circle, dot, ground, label, line, path, plot} from './common.js';

const grid = () => [170, 320, 470].map((x) => [50, 120, 190].map((y) => [line(170, y, 470, y, GRAY, {w: 2}), line(x, 50, x, 190, GRAY, {w: 2}), dot(x, y, INK, 7)].join('')).join('')).join('');

export default {
  influence: {
    hook: 'All four panels around the column.',
    draw: ({back}) => [
      box(245, 85, 150, 70, '', 'info'),
      grid(),
      dot(320, 120, RED, 11),
      label(90, 120, 'tributary', BLUE, 19),
      back(path('M170 50 H470 V190 H170 Z', 'none', GREEN, 6), label(560, 120, '4 ×', GREEN, 30)),
    ],
  },
  garage: {
    hook: 'A garage can be full everywhere at once.',
    draw: ({back}) => [
      [0, 1, 2, 3, 4].map((i) => box(90 + i * 96, 90, 76, 44, 'car', 'info', {z: 18})).join(''),
      line(70, 150, 580, 150, INK, {w: 8}),
      back(label(320, 50, 'no reduction', RED, 26)),
    ],
  },
  impact: {
    hook: 'Short spans feel the truck more.',
    draw: ({back}) => [
      axes(80, 30, 480, 170, 'span', 'I'),
      back(plot(80, 40, 480, 160, (u) => Math.min(0.75, (50 / (u * 500 + 125)) * 2.5), BLUE, 4), label(170, 50, '0.3 cap', BLUE, 18), label(470, 140, '→ 0', GRAY, 18)),
    ],
  },
  slope: {
    hook: 'Above 70° snow is taken to slide off.',
    draw: ({back}) => [
      path('M250 200 L320 30 L390 200', '#e5e7eb', INK, 4),
      ground(150, 500, 200),
      label(200, 120, '75°', INK, 24),
      [[300, 30], [345, 45], [280, 70]].map(([x, y]) => circle(x - 40, y, 6, '#fff', BLUE, 3)).join(''),
      back(label(500, 110, 'Cs = 0', GREEN, 28)),
    ],
  },
};

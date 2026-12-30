import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, axes, box, circle, dot, ground, label, line, path, plot} from './common.js';

export default {
  dew: {
    hook: 'Cold enough to rain on the glass.',
    draw: ({back}) => [
      path('M250 40 L270 200 H370 L390 40', '#dbeafe', INK, 5),
      ...[[238, 80], [248, 130], [260, 170], [402, 90], [393, 140], [381, 178]].map(([x, y]) => dot(x, y, BLUE, 7)),
      back(label(510, 110, 'below dew point', GREEN, 24)),
    ],
  },
  latent: {
    hook: 'Water out, not degrees.',
    draw: ({back}) => [
      box(220, 50, 200, 90, 'cold coil', 'info'),
      arrow(70, 95, 214, 95, GRAY, {w: 8}),
      label(110, 60, 'moist air', INK, 22),
      ...[260, 320, 380].map((x) => dot(x, 172, BLUE, 9)),
      back(label(320, 215, 'latent load', GREEN, 30)),
    ],
  },
  swamp: {
    hook: 'Thirsty air cools best.',
    draw: ({back}) => [
      box(240, 90, 160, 80, 'wet pad', 'info'),
      arrow(80, 130, 234, 130, RED, {w: 8}),
      arrow(406, 130, 560, 130, BLUE, {w: 8}),
      label(130, 95, 'hot', RED, 26),
      label(500, 95, 'cooler', BLUE, 26),
      back(label(320, 40, 'needs dry air', GREEN, 30)),
    ],
  },
  absorb: {
    hook: 'Heat does the lifting.',
    draw: ({back}) => [
      box(250, 30, 140, 55, 'generator', 'bad'),
      box(250, 150, 140, 55, 'absorber', 'info'),
      circle(150, 118, 28, '#f3f4f6', INK, 4),
      label(150, 118, 'P', INK, 24),
      path('M250 178 H150 V146 M150 90 V57 H250', 'none', GRAY, 5),
      back(arrow(520, 57, 396, 57, RED, {w: 8}), label(515, 100, 'waste heat', GREEN, 26)),
    ],
  },
  slug: {
    hook: 'Gas only, please.',
    draw: ({back}) => [
      circle(420, 115, 70, '#f3f4f6', INK, 5),
      label(420, 115, 'compressor', INK, 20),
      arrow(80, 115, 344, 115, GRAY, {w: 8}),
      ...[140, 200, 260].map((x) => circle(x, 80, 9, '#dbeafe', BLUE, 3)),
      back(label(200, 200, 'no droplets allowed', GREEN, 28), line(130, 60, 280, 100, RED, {w: 5})),
    ],
  },
};

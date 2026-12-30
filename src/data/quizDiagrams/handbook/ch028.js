import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, axes, box, circle, dot, ground, label, line, path, plot} from './common.js';

const pin = (x, y) => path(`M${x} ${y} l-16 28 h32 z`, '#e5e7eb', INK, 3);
const roller = (x, y) => [pin(x, y), circle(x - 9, y + 34, 5, '#fff', INK, 2), circle(x + 9, y + 34, 5, '#fff', INK, 2)].join('');
const wall = (x, y) => [line(x, y - 45, x, y + 45, INK, {w: 6}), [-36, -18, 0, 18, 36].map((d) => line(x, y + d, x - 16, y + d + 14, INK, {w: 2})).join('')].join('');

export default {
  propped: {
    hook: 'Four unknowns, three equations.',
    draw: ({back}) => [
      wall(130, 100),
      line(130, 100, 500, 100, INK, {w: 10}),
      roller(500, 105),
      arrow(330, 30, 330, 90, BLUE, {w: 5}),
      back(label(320, 190, '1 redundant: need compatibility', RED, 24)),
    ],
  },
  cable: {
    hook: 'Uniform per horizontal metre gives a parabola.',
    draw: ({back}) => [
      line(100, 30, 540, 30, INK, {w: 6}),
      Array.from({length: 12}, (_, i) => arrow(120 + i * 36.5, 36, 120 + i * 36.5, 70, BLUE, {w: 3})).join(''),
      pin(100, 90),
      pin(540, 90),
      path('M100 90 Q320 270 540 90', 'none', AMBER, 5),
      back(label(320, 214, 'parabola', GREEN, 26)),
    ],
  },
  flagpole: {
    hook: 'A cantilever column acts twice as long.',
    draw: ({back}) => [
      ground(170, 330, 130),
      line(250, 130, 250, 45, GRAY, {w: 3, dash: 1}),
      path('M250 130 Q250 80 295 45', 'none', INK, 7),
      arrow(295, 4, 295, 36, RED, {w: 5}),
      back(path('M250 130 Q250 180 295 215', 'none', RED, 4), label(460, 110, 'K = 2', GREEN, 30)),
    ],
  },
  hinged: {
    hook: 'The peak of the line is at the hinge.',
    draw: ({back}) => [
      line(80, 60, 560, 60, INK, {w: 8}),
      pin(80, 64),
      roller(320, 64),
      circle(400, 60, 10, '#fff', INK, 4),
      roller(560, 64),
      label(80, 30, 'A', INK, 20),
      label(200, 30, 'D', INK, 20),
      label(320, 30, 'B', INK, 20),
      label(560, 30, 'C', INK, 20),
      back(line(80, 190, 560, 190, GRAY, {w: 2}), path('M80 190 L320 150 L400 137 L560 190', 'none', RED, 4), label(400, 118, '4/3', RED, 22)),
    ],
  },
  superpose: {
    hook: 'Add the separate answers.',
    draw: ({back}) => [
      box(50, 60, 140, 70, 'load 1', 'info', {z: 22}),
      label(220, 98, '+', INK, 36),
      box(250, 60, 140, 70, 'load 2', 'info', {z: 22}),
      label(420, 98, '=', INK, 36),
      box(450, 60, 140, 70, 'both', 'gray', {z: 22}),
      back(label(320, 190, 'only if linear elastic', GREEN, 26)),
    ],
  },
};

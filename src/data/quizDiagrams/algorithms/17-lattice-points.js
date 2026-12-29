import {t, box, line, dot, INK, GRAY, GREEN, BLUE} from '../kit.js';

export default {
  'pick': {
    hook: 'Pick needs corners on the grid.',
    draw: ({q}) => [...[0, 1, 2, 3, 4].flatMap((i) => [0, 1, 2, 3].map((j) => dot(60 + i * 55, 45 + j * 55, GRAY, 4))), line(60, 210, 280, 210, BLUE, {w: 5}), line(280, 210, 170, 45, BLUE, {w: 5}), line(170, 45, 60, 210, BLUE, {w: 5}), q(340, 45, 280, 70, box(340, 45, 280, 70, 'corners on grid points', 'good', {z: 21})), q(340, 135, 280, 70, box(340, 135, 280, 70, 'A = I + B/2 − 1', 'good', {m: 1, z: 21}))],
  },
  'floor-sum': {
    hook: 'Count the grid points under a line.',
    draw: ({q}) => [line(60, 215, 330, 215, INK), line(60, 215, 60, 40, INK), line(60, 200, 330, 50, BLUE, {w: 5}), t(345, 50, 'kx + b', {m: 1, b: 1, z: 19, a: 'start'}), ...[0, 1, 2, 3, 4].flatMap((i) => [...Array(Math.floor(0.6 * i + 0.4) + (i ? 0 : 0)).keys()].map((j) => dot(75 + i * 55, 190 - j * 42, GREEN, 6))), q(360, 110, 260, 90, box(360, 110, 260, 90, 'Σ ⌊k x + b⌋\nx = 0 … n−1', 'good', {m: 1, z: 22}))],
  },
  'slope-reduction': {
    hook: 'Take the whole steps away first.',
    draw: ({q, chain}) => [t(320, 38, 'k = 2.3', {b: 1, z: 21, w: 600, m: 1}), chain([['whole part 2:\na formula', 'good', 1, {z: 21}], ['rest 0.3:\ngo on', 'good', 1, {z: 21}]], {y: 105, h: 80})],
  },
  'lattice-time': {
    hook: 'It is Euclid again: log n.',
    draw: (p) => p.rows([['point by point', 'O(n)', 'gray'], ['like Euclid', 'O(log n)', 'good']], {m: 0, z: 23}),
  },
};

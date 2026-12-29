import {t, box, line, arrow, dot, INK, GREEN, BLUE} from '../kit.js';

export default {
  'manhattan-value': {
    hook: 'Walk the streets: right, then up.',
    draw: ({q}) => [dot(90, 200, BLUE, 9), dot(390, 80, BLUE, 9), t(90, 232, '(0,0)', {m: 1, z: 19}), t(390, 62, '(5,2)', {m: 1, z: 19}), q(105, 85, 345, 125, line(90, 200, 390, 200, GREEN, {w: 5}), line(390, 200, 390, 80, GREEN, {w: 5}), t(240, 185, '5', {b: 1, z: 22}), t(415, 150, '2', {b: 1, z: 22})), q(470, 100, 150, 80, box(470, 100, 150, 80, '5 + 2 = 7', 'good', {m: 1, z: 22}))],
  },
  'sign-masks': {
    hook: 'Every axis: plus or minus.',
    draw: (p) => p.rows([['1 axis', '+, −', 'info'], ['2 axes', '++, +−, −+, −−', 'info'], ['d axes', '2ᵈ sign patterns', 'good']], {m: 0, z: 22}),
  },
  'to-chebyshev': {
    hook: 'Turn the diamond and it becomes a square.',
    draw: ({q}) => [line(150, 50, 230, 125, BLUE, {w: 5}), line(230, 125, 150, 200, BLUE, {w: 5}), line(150, 200, 70, 125, BLUE, {w: 5}), line(70, 125, 150, 50, BLUE, {w: 5}), t(150, 232, 'Manhattan', {b: 1, z: 20}), arrow(255, 125, 335, 125), t(295, 105, 'x+y, y−x', {m: 1, z: 16}), q(350, 40, 270, 200, box(400, 50, 150, 150, '', 'good'), t(475, 232, 'Chebyshev: max', {b: 1, z: 20, c: GREEN}))],
  },
  'manhattan-mst': {
    hook: 'Look in 8 directions, take the nearest in each.',
    draw: ({q}) => [q(40, 15, 260, 220, ...[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {const a = (i * 45 + 22) * Math.PI / 180; return line(170, 125, +(170 + 95 * Math.cos(a)).toFixed(1), +(125 + 95 * Math.sin(a)).toFixed(1), GREEN)}), dot(170, 125, INK, 11)), q(330, 40, 290, 75, box(330, 40, 290, 75, 'nearest in each octant', 'good', {z: 21})), q(330, 135, 290, 75, box(330, 135, 290, 75, 'O(n) edges, then Kruskal', 'good', {z: 21}))],
  },
};

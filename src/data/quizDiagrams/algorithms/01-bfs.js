import {t, box, arrow, GREEN} from '../kit.js';

export default {
  'when-01': {
    hook: '0-1 BFS: only the weights 0 and 1.',
    draw: (p) => p.rows([['every weight 1', 'plain BFS', 'gray'], ['weights 0 or 1', '0-1 BFS: a deque', 'good', 'b'], ['any weight ≥ 0', 'Dijkstra', 'gray']], {m: 0, z: 21}),
  },
  'weight-zero-front': {
    hook: 'Cost 0: you are still here, so go to the front.',
    draw: ({q, cells}) => [cells(['3', '3', '4', '4'], {x: 170, y: 90, w: 300, idx: false}), t(320, 60, 'distances in the deque', {z: 18, b: 1}), t(320, 205, 'now d = 3, edge weight 0', {z: 20, b: 1}), q(20, 85, 140, 75, box(20, 90, 95, 64, '3', 'good', {m: 1, z: 24}), arrow(120, 122, 165, 122, GREEN)), q(480, 85, 140, 75)],
  },
  'weight-one-back': {
    hook: 'Cost 1: one step later, so go to the back.',
    draw: ({q, cells}) => [cells(['3', '3', '4', '4'], {x: 170, y: 90, w: 300, idx: false}), t(320, 60, 'distances in the deque', {z: 18, b: 1}), t(320, 205, 'now d = 3, edge weight 1', {z: 20, b: 1}), q(20, 85, 140, 75), q(480, 85, 140, 75, box(525, 90, 95, 64, '4', 'good', {m: 1, z: 24}), arrow(520, 122, 474, 122, GREEN))],
  },
  'time-01': {
    hook: 'Each edge once, no heap.',
    draw: (p) => p.rows([['Dijkstra with a heap', 'O(E log V)', 'gray'], ['0-1 BFS with a deque', 'O(E)', 'good']], {m: 0, z: 22}),
  },
  'dial': {
    hook: 'Dial: one bucket for each number, like an old phone.',
    draw: ({q}) => [t(320, 38, 'weights are whole numbers up to k', {b: 1, z: 21}), q(30, 70, 580, 140, ...['d', 'd+1', 'd+2', '…', 'd+k'].map((s, i) => box(40 + i * 114, 80, 104, 70, s, i ? 'info' : 'good', {m: 1, z: 22})), t(320, 190, 'k + 1 buckets instead of a heap', {b: 1, z: 21, c: GREEN}))],
  },
  'arbitrary-dijkstra': {
    hook: 'Any weight? Call Dijkstra.',
    draw: (p) => p.rows([['weights 0 or 1', 'deque', 'gray'], ['weights 0 … k', 'k + 1 buckets', 'gray'], ['any weight ≥ 0', 'Dijkstra: priority queue', 'good']], {m: 0, z: 20}),
  },
  'plain-bfs': {
    hook: 'All steps cost the same: just count steps.',
    draw: (p) => p.rows([['no weights', 'plain BFS, a\nnormal queue', 'good', 'b'], ['weights 0 and 1', 'deque', 'gray']], {m: 0, z: 21}),
  },
  'bucket-count': {
    hook: 'From d to d + k: that is k + 1 numbers.',
    draw: ({q}) => [t(320, 40, 'k = 3: distances in the queue', {b: 1, z: 21}), ...[0, 1, 2, 3].map((i) => box(60 + i * 132, 65, 122, 65, i ? `d + ${i}` : 'd', 'info', {m: 1, z: 22})), q(120, 155, 400, 65, box(120, 155, 400, 65, '4 buckets: k + 1', 'good', {z: 23}))],
  },
};

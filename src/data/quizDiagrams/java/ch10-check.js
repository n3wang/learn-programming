import {t, box, line, arrow, curve, cross, tick, dot, person, disk, folder, lock, INK, GRAY, RED, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  'binary-search-right': {
    hook: 'Too small? Throw away the middle and all to its left.',
    draw: ({q, cells}) => [cells(['2', '5', '8', '12', '16', '23', '38', '56', '72', '91'], {y: 55, h: 60}), arrow(287, 165, 287, 122, BLUE), t(287, 188, 'mid: 16 < 23', {b: 1, z: 19}), q(370, 135, 250, 75, box(370, 135, 250, 75, 'go right: lo = 5', 'good', {z: 23}))],
  },
  'log2-million': {
    hook: 'Half, half, half … 20 times and a million is gone.',
    draw: ({q}) => [...[600, 300, 150, 75, 38].map((w, i) => box(20, 25 + i * 38, w, 30, i === 0 ? '1,000,000' : i === 1 ? '500,000' : '', 'info', {z: 17})), q(340, 115, 280, 100, box(340, 115, 280, 100, 'log₂(1,000,000)\n≈ 20 steps', 'good', {z: 23}))],
  },
  'merge-sort': {
    hook: 'Merge sort: always n log n, but it needs a second table.',
    draw: (p) => p.rows([['quick sort', 'worst case O(n²)', 'gray', 'r'], ['bubble, selection', 'O(n²)', 'gray', 'r'], ['merge sort', 'always O(n log n),\nO(n) extra memory', 'good', 'b']], {m: 0, z: 20}),
  },
  'quicksort-first-pivot': {
    hook: 'Sorted and first pivot: each round removes just one.',
    draw: ({q, cells}) => [cells(['1', '2', '3', '4', '5'], {x: 20, y: 25, w: 340, h: 42, idx: false}), cells(['2', '3', '4', '5'], {x: 88, y: 80, w: 272, h: 42, idx: false}), cells(['3', '4', '5'], {x: 156, y: 135, w: 204, h: 42, idx: false}), cells(['4', '5'], {x: 224, y: 190, w: 136, h: 42, idx: false}), q(390, 70, 230, 110, box(390, 70, 230, 110, 'n levels × n work\n= O(n²)', 'bad', {z: 23}))],
  },
  'rotated-sorted-half': {
    hook: 'Start bigger than middle? The break is on the left; the right is tidy.',
    draw: ({q, cells}) => [cells(['15', '16', '19', '20', '25', '1', '3', '4', '5', '7', '10', '14'], {y: 55, h: 60}), t(42, 140, 'lo', {b: 1, z: 18}), t(292, 140, 'mid', {b: 1, z: 18}), q(20, 155, 245, 65, box(20, 155, 245, 65, '15 > 1: the break is here', 'bad', {z: 19})), q(275, 155, 345, 65, box(275, 155, 345, 65, 'sorted: 1 … 14', 'good', {z: 22}))],
  },
};

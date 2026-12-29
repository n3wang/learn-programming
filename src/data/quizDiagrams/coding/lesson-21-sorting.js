import {t, box} from '../kit.js';

export default {
  'stable-nlogn': {
    hook: 'Merge is calm and fair.',
    draw: (p) => p.rows([['mergesort', 'N log N, stable', 'good'], ['quicksort', 'worst N², not stable', 'bad'], ['heapsort', 'N log N, not stable', 'warn']], {m: 0}),
  },
  'quicksort-worst': {
    hook: 'The worst cut: one and the rest.',
    draw: ({q, chain}) => [chain([['1 2 3 4 5', 'info', 0, {z: 21}], ['pivot 1', 'gray', 0, {z: 21}], ['nothing |\n2 3 4 5', 'bad', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'sorted input, end pivot: O(N²)', 'bad', {z: 21}))],
  },
  'sort-choice': {
    hook: 'Right tool, right job.',
    draw: (p) => p.rows([['tiny, nearly sorted', 'insertion', 'good'], ['O(1) space, safe N log N', 'heapsort', 'good'], ['must be stable', 'mergesort', 'good'], ['N ≤ 10, short code', 'bubble, selection', 'good']], {m: 0}),
  },
  'mergesort-steps': {
    hook: 'Cut, sort, zip.',
    draw: ({steps}) => steps(['divide until\nsize 1', 'sort the halves', 'merge the\nsorted runs']),
  },
  'heapsort-step': {
    hook: 'Top to the end, shrink, sink.',
    draw: ({q, chain}) => [t(320, 38, 'the max is at the root', {b: 1, z: 21, w: 600}), chain([['swap root\nwith last', 'good', 1, {z: 21}], ['heap is one\nsmaller', 'good', 1, {z: 21}], ['sift down', 'good', 1, {z: 21}]], {y: 105, h: 80})],
  },
  'sorting-facts': {
    hook: 'Always N², fair, mixed.',
    draw: (p) => p.rows([['selection sort', 'always N² compares', 'good'], ['stable', 'equal keys keep\ntheir order', 'good'], ['timsort, introsort', 'mix of several sorts', 'good']], {m: 0}),
  },
};

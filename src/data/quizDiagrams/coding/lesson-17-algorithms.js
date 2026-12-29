import {t, box} from '../kit.js';

export default {
  'naive-fib': {
    hook: 'The same work again and again.',
    draw: ({q, chain}) => [chain([['fib(5)', 'info', 0, {z: 21}], ['fib(4), fib(3)', 'gray', 0, {z: 21}], ['fib(3) again,\nfib(2) again', 'bad', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'exponential', 'bad', {z: 21}))],
  },
  'iteration-stack': {
    hook: 'A loop does not pile up.',
    draw: (p) => p.rows([['recursion, depth 10,000', 'stack overflow', 'bad'], ['loop', 'O(1) extra space', 'good']], {m: 0}),
  },
  'recursion-facts': {
    hook: 'Remember, stop, pile.',
    draw: (p) => p.rows([['memoization', 'each subproblem once', 'good'], ['base case', 'stops it', 'good'], ['stack depth', 'can be N', 'good']], {m: 0}),
  },
  'knapsack-example': {
    hook: 'Two small ones beat the big one.',
    draw: ({rows}) => [t(320, 32, 'W = 5   items (2,3) (3,4) (4,5)', {b: 1, z: 19, w: 600}), rows([['(4,5)', '5', 'gray'], ['(2,3) + (3,4)', '7', 'good', 'b']], {heads: ['', ''], m: 0})],
  },
  'greedy-safe': {
    hook: 'Ends first, smallest first, big coins.',
    draw: (p) => p.rows([['activities', 'earliest end first', 'good'], ['Huffman', 'join the two smallest', 'good'], ['US coins', 'biggest coin first', 'good']], {m: 0}),
  },
  'greedy-tree': {
    hook: 'Best now, no looking ahead.',
    draw: ({q, chain}) => [chain([['node', 'info', 0, {z: 21}], ['best split now', 'good', 1, {z: 21}], ['children', 'info', 0, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'a greedy local choice', 'good', {z: 21}))],
  },
  'knapsack-downward': {
    hook: 'Go down, or you take it twice.',
    draw: (p) => p.rows([['j goes up', 'item can count twice', 'bad'], ['j goes down', 'old values: item once', 'good']], {m: 0}),
  },
  'unbounded-upward': {
    hook: 'Go up, take it again.',
    draw: (p) => p.rows([['0/1', 'j goes down: once', 'info'], ['unbounded', 'j goes up:\nagain and again', 'good']], {m: 0}),
  },
  'knapsack-steps': {
    hook: 'Zero, items, down.',
    draw: ({steps}) => steps(['f[0..W] = 0', 'for each item i', 'for j from\nW down to w']),
  },
  'knapsack-facts': {
    hook: 'One row, n times W, remember who.',
    draw: (p) => p.rows([['space', 'O(W)', 'good'], ['time', 'O(nW)', 'good'], ['which items?', 'keep the choice', 'good']], {m: 0}),
  },
  'meet-middle': {
    hook: 'Cut the list in two.',
    draw: ({rows}) => [t(320, 32, 'n = 40, W is huge', {b: 1, z: 19, w: 600}), rows([['all sets', '2⁴⁰', 'bad'], ['two halves of 20', '2 × 2²⁰', 'good', 'b']], {heads: ['', ''], m: 0})],
  },
};

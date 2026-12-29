import {box} from '../kit.js';

export default {
  'restate-first': {
    hook: 'Say it back before you run.',
    draw: ({q, chain}) => [chain([['prompt', 'info', 0, {z: 21}], ['say it\nback, input,\noutput', 'good', 1, {z: 21}], ['one\nexample', 'good', 1, {z: 21}], ['code', 'gray', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'runtime-order': {
    hook: 'One, N, N log N, N squared.',
    draw: ({steps}) => steps(['O(1)', 'O(N)', 'O(N log N)', 'O(N²)']),
  },
  'binary-search-cost': {
    hook: 'Half, half, half.',
    draw: ({q, chain}) => [chain([['16', 'info', 0, {z: 21}], ['8', 'good', 1, {z: 21}], ['4', 'good', 1, {z: 21}], ['2', 'good', 1, {z: 21}], ['1', 'good', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'O(log N) time, O(1) space', 'good', {z: 21}))],
  },
  'interview-habits': {
    hook: 'Simple first, talk, expect more.',
    draw: (p) => p.rows([['first idea', 'brute force, then better', 'good'], ['while you type', 'talk', 'good'], ['at the end', 'complexity, edge cases', 'good']], {m: 0}),
  },
};

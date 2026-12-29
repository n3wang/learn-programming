import {t, box} from '../kit.js';

export default {
  'array-index': {
    hook: 'Counting starts at 0, so [2] is the third.',
    draw: ({q, cells}) => [t(320, 38, 'nums[2]', {b: 1, z: 21, w: 600, m: 1}), cells(['5', '10', '15'], {y: 72, h: 64, hit: [2]}), q(60, 172, 520, 60, box(60, 172, 520, 60, '15', 'good', {z: 21}))],
  },
  'array-length': {
    hook: 'length counts the boxes; no brackets after it.',
    draw: ({q, cells}) => [cells(['5', '10', '15'], {y: 55, h: 64, idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'nums.length = 3', 'good', {m: 1, z: 21}))],
  },
  'double-in-place': {
    hook: 'for-each hands you a copy; the index opens the box.',
    draw: (p) => p.rows([['for (int v : arr) v = v * 2;', 'a copy changes', 'bad'], ['arr[i] = arr[i] * 2;', 'the array changes', 'good']], {lw: 370, z: 21}),
  },
  'last-index': {
    hook: 'Last index = length minus 1.',
    draw: ({q, cells}) => [t(320, 38, 'new int[6]', {b: 1, z: 21, w: 600, m: 1}), cells(['', '', '', '', '', ''], {y: 72, h: 64, hide: [0, 1, 2, 3, 4, 5], idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'first 0, last 5', 'good', {z: 21}))],
  },
};

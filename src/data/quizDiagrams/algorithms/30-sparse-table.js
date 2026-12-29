import {t, box, line, GREEN, BLUE} from '../kit.js';

export default {
  'sparse-immutable': {
    hook: 'Carved in stone: one change, build all again.',
    draw: (p) => p.rows([['only questions', 'sparse table', 'good'], ['a[i] changes', 'rebuild everything', 'bad']], {m: 0, z: 22}),
  },
  'sparse-build': {
    hook: 'n starts × log n lengths.',
    draw: ({q, chain}) => [t(320, 38, 'lengths', {b: 1, z: 21, w: 600}), chain([['1', 'info', 0, {m: 1, z: 21}], ['2', 'good', 1, {m: 1, z: 21}], ['4', 'good', 1, {m: 1, z: 21}], ['8', 'good', 1, {m: 1, z: 21}], ['…', 'good', 1, {m: 1, z: 21}]], {y: 70, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'log n rows of n numbers: O(n log n)', 'good', {z: 21}))],
  },
  'idempotent': {
    hook: 'Counting twice does not hurt a minimum.',
    draw: ({q, cells}) => [t(320, 32, 'min of 5 numbers: two blocks of 4', {b: 1, z: 19}), cells(['4', '7', '1', '9', '3'], {y: 45, h: 56, idx: false}), q(20, 110, 600, 50, line(25, 122, 490, 122, GREEN, {w: 6}), line(145, 145, 610, 145, BLUE, {w: 6})), q(60, 172, 520, 58, box(60, 172, 520, 58, 'min(x, x) = x: overlap is fine', 'good', {z: 21}))],
  },
  'sparse-sum': {
    hook: 'A sum may not overlap.',
    draw: (p) => p.rows([['min, two blocks', 'O(1)', 'info'], ['sum, two overlapping blocks', 'counts twice', 'bad'], ['sum, blocks 4 + 2 + 1', 'O(log n)', 'good']], {m: 0, z: 20, lw: 330}),
  },
};

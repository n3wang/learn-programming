import {t, box} from '../kit.js';

export default {
  'mex-one-based': {
    hook: 'Mex begins to look at 0.',
    draw: ({q, cells}) => [t(320, 38, '{1, 2, 3, 4, 5}', {b: 1, z: 21, w: 600, m: 1}), cells(['0', '1', '2', '3', '4', '5'], {y: 72, h: 64, hide: [0], hit: [0], idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'mex: the first one missing', 'good', {z: 21}))],
  },
  'mex-bound': {
    hook: 'N numbers can fill only N places.',
    draw: ({q, cells}) => [t(320, 38, 'N = 3: the best you can do', {b: 1, z: 21, w: 600}), cells(['0', '1', '2', '3'], {y: 72, h: 64, hide: [3], idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'mex ≤ N', 'good', {z: 21}))],
  },
  'mex-marking': {
    hook: 'Tick them off, then find the first empty box.',
    draw: ({q, chain}) => [chain([['mark the\nN values', 'info', 0, {z: 21}], ['walk from 0', 'gray', 0, {z: 21}], ['first empty\n= mex', 'good', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'O(N)', 'good', {z: 21}))],
  },
  'mex-set': {
    hook: 'Keep a sorted list of the missing ones.',
    draw: ({q, chain}) => [chain([['missing =\n{2, 4, 5}', 'info', 0, {m: 1, z: 21}], ['*missing.begin()', 'good', 1, {m: 1, z: 21}], ['mex = 2', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
};

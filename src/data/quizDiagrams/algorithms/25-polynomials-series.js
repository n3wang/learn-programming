import {t} from '../kit.js';

export default {
  'convolution': {
    hook: 'The two indexes add up to k.',
    draw: ({q, chain}) => [t(320, 38, 'coefficient of x²', {b: 1, z: 21, w: 600}), chain([['a₀ · b₂', 'good', 1, {m: 1, z: 21}], ['+', 'gray', 0, {z: 21}], ['a₁ · b₁', 'good', 1, {m: 1, z: 21}], ['+', 'gray', 0, {z: 21}], ['a₂ · b₀', 'good', 1, {m: 1, z: 21}]], {y: 105, h: 80})],
  },
  'fft-time': {
    hook: 'FFT: n² becomes n log n.',
    draw: (p) => p.rows([['school way', 'O(n²)', 'gray'], ['FFT / NTT', 'O(n log n)', 'good']], {m: 0, z: 24}),
  },
  'newton-series': {
    hook: 'B times (2 minus A times B).',
    draw: ({q, chain}) => [chain([['B: correct\nto x⁴', 'info', 0, {z: 21}], ['B · (2 − A·B)', 'good', 1, {m: 1, z: 21}], ['correct\nto x⁸', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'multipoint': {
    hook: 'Go down the product tree.',
    draw: (p) => p.rows([['point by point', 'O(n²)', 'gray'], ['product tree', 'O(n log² n)', 'good']], {m: 0, z: 23}),
  },
};

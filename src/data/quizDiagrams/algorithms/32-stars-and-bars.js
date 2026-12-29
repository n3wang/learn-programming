import {t} from '../kit.js';

export default {
  'stars-bars': {
    hook: 'Stars are things, bars are walls.',
    draw: ({q, chain}) => [t(320, 38, '★★ | ★ | ★★★   n = 6, k = 3', {b: 1, z: 21, w: 600, m: 1}), chain([['8 places', 'info', 0, {z: 21}], ['choose 6\nfor the stars', 'good', 1, {z: 21}], ['C(n+k−1, n)', 'good', 1, {m: 1, z: 21}]], {y: 105, h: 80})],
  },
  'non-negative': {
    hook: 'Zero is allowed: the same stars and bars.',
    draw: ({q, chain}) => [t(320, 38, 'x₁ + x₂ + x₃ = 4', {b: 1, z: 21, w: 600, m: 1}), chain([['2 + 0 + 2', 'info', 0, {m: 1, z: 21}], ['★★||★★', 'gray', 0, {m: 1, z: 21}], ['C(n+k−1, n)', 'good', 1, {m: 1, z: 21}]], {y: 105, h: 80})],
  },
  'positive-solutions': {
    hook: 'Everybody has one: walls only in the gaps.',
    draw: ({q, chain}) => [t(320, 38, '★ _ ★ _ ★ _ ★   n = 4', {b: 1, z: 21, w: 600, m: 1}), chain([['n − 1 gaps', 'info', 0, {z: 21}], ['put k − 1 walls', 'good', 1, {z: 21}], ['C(n−1, k−1)', 'good', 1, {m: 1, z: 21}]], {y: 105, h: 80})],
  },
  'lower-bounds': {
    hook: 'First give everyone the minimum.',
    draw: ({q, chain}) => [t(320, 38, 'x₁ ≥ 2,  x₂ ≥ 1,  sum = 10', {b: 1, z: 21, w: 600, m: 1}), chain([['give 2 + 1 = 3', 'good', 1, {z: 21}], ['10 − 3 = 7', 'good', 1, {m: 1, z: 21}], ['solve for ≥ 0', 'info', 0, {z: 21}]], {y: 105, h: 80})],
  },
};

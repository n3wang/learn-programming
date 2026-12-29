import {t} from '../kit.js';

export default {
  'divisor-count': {
    hook: 'Each power gives e + 1 choices.',
    draw: ({rows}) => [t(320, 32, '12 = 2² · 3¹', {b: 1, z: 19, w: 600, m: 1}), rows([['2: use 0, 1 or 2', '3 choices', 'info'], ['3: use 0 or 1', '2 choices', 'info'], ['d(12)', '3 · 2 = 6', 'good']], {heads: ['', ''], m: 0, z: 20})],
  },
  'divisor-sum': {
    hook: '1 + p + p² … up to pᵉ.',
    draw: ({q, chain}) => [t(320, 38, 'σ(2³)', {b: 1, z: 21, w: 600, m: 1}), chain([['1 + 2 + 4 + 8', 'info', 0, {m: 1, z: 21}], ['(2⁴ − 1)\n/ (2 − 1)', 'good', 1, {m: 1, z: 21}], ['15', 'good', 1, {m: 1, z: 21}]], {y: 105, h: 80})],
  },
  'd-sixty': {
    hook: '60: 3 · 2 · 2.',
    draw: ({q, chain}) => [t(320, 38, '60 = 2² · 3 · 5', {b: 1, z: 21, w: 600, m: 1}), chain([['(2+1)', 'good', 1, {m: 1, z: 21}], ['(1+1)', 'good', 1, {m: 1, z: 21}], ['(1+1)', 'good', 1, {m: 1, z: 21}], ['= 12', 'good', 1, {m: 1, z: 21}]], {y: 105, h: 80})],
  },
  'multiplicative': {
    hook: 'They must share nothing.',
    draw: (p) => p.rows([['gcd(a, b) = 1', 'f(ab) = f(a) · f(b)', 'good', 'b'], ['a, b share a factor', 'may be wrong', 'bad', '']], {z: 20, m: 0, rm: 1}),
  },
};

import {t} from '../kit.js';

export default {
  'gamma-parameters': {
    hook: 'Mean and spread give shape and scale.',
    draw: (p) => p.rows([['k = μ²/σ²', '4', 'good', 'b'], ['θ = σ²/μ', '25', 'good', 'b']], {heads: ['','mean 100, sd 50'], m: 1, rm: 1}),
  },
  'gamma-skewness': {
    hook: 'Two by the root of k.',
    draw: ({q, chain}) => [t(320, 38, '2 / √k', {b: 1, z: 21, w: 600, m: 1}), chain([['k = 4', 'info', 0, {z: 21}], ['√4 = 2', 'gray', 0, {z: 21}], ['2 / 2 = 1', 'good', 1, {z: 21}]], {y: 105, h: 80})],
  },
  'gamma-sum': {
    hook: 'Shapes add, the scale stays.',
    draw: (p) => p.rows([['1 week', 'Gamma(k, θ)', 'info'], ['τ weeks', 'Gamma(τk, θ)', 'good']], {m: 0}),
  },
  'skew-not-enough': {
    hook: 'One number does not show the tail.',
    draw: (p) => p.rows([['skewness is positive', 'one number', 'info'], ['the top 5% of demand', 'may still not fit', 'warn']], {m: 0}),
  },
  'bin-mass': {
    hook: 'Compare area with area.',
    draw: (p) => p.rows([['height of the curve', 'not a share', 'bad'], ['CDF(b) − CDF(a)', 'the share in the bin', 'good']], {m: 0}),
  },
  'choose-distribution': {
    hook: 'Look, count, compare, test, write.',
    draw: ({steps}) => steps(['look at the data', 'mean, sd,\nskewness', 'compare the fits', 'test on new weeks', 'write it down']),
  },
};

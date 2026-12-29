import {t, box} from '../kit.js';

export default {
  'variance-nonneg': {
    hook: 'A square is never below zero.',
    draw: ({q, chain}) => [chain([['x − mean', 'info', 0, {z: 21}], ['square it', 'good', 1, {z: 21}], ['average', 'good', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'never negative', 'good', {z: 21}))],
  },
  'var-rho-sigma': {
    hook: 'Zero up, minus one to one, root.',
    draw: (p) => p.rows([['Var(X)', '≥ 0', 'good'], ['ρ', 'from −1 to 1', 'good'], ['σ', '√Var(X)', 'good']], {m: 0}),
  },
  'correlation': {
    hook: 'Covariance without units.',
    draw: ({q, chain}) => [chain([['Cov(X, Y)', 'info', 0, {z: 21}], ['÷ σx σy', 'good', 1, {z: 21}], ['ρ, from −1 to 1', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'std-dev': {
    hook: 'Back to the real units.',
    draw: ({q, chain}) => [chain([['variance: cm²', 'info', 0, {z: 21}], ['√', 'gray', 0, {z: 21}], ['standard\ndeviation: cm', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'uniform-mean': {
    hook: 'The middle.',
    draw: ({q, chain}) => [chain([['0', 'info', 0, {z: 21}], ['3', 'good', 1, {z: 21}], ['6', 'info', 0, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, '(0 + 6) / 2', 'good', {m: 1, z: 21}))],
  },
  'uniform-twelve': {
    hook: 'Like a clock: 12.',
    draw: ({q, term}) => [term(20, 98, 600, 54, ['Var = (b - a)^2 / {?|12}'], {z: 20})],
  },
  'lln': {
    hook: 'Throw more, get closer.',
    draw: (p) => p.rows([['10 throws of a die', 'mean 4.1', 'warn'], ['100 throws', 'mean 3.62', 'info'], ['10,000 throws', 'mean 3.50', 'good']], {m: 0}),
  },
  'lln-intuition': {
    hook: 'The long run is calm.',
    draw: (p) => p.rows([['casino, a million games', 'profit near the expected', 'good'], ['bigger n', 'sample mean nearer to μ', 'good']], {m: 0}),
  },
  'casino': {
    hook: 'One night is luck. One year is math.',
    draw: ({rows, q}) => [rows([['one game', 'anything', 'warn'], ['a million games', 'the average is sure', 'good']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'law of large numbers', 'good', {z: 20}))],
  },
  'clt': {
    hook: 'Averages make a bell.',
    draw: ({q, chain}) => [chain([['any shape', 'info', 0, {z: 21}], ['take n, average', 'gray', 0, {z: 21}], ['the averages:\na bell', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'clt-steps': {
    hook: 'Sample, bell, standard bell.',
    draw: ({steps}) => steps(['draw n, take\nthe mean', 'mean ≈\nNormal(μ, σ²/n)', 'standardize:\nN(0, 1)']),
  },
  'clt-takeaways': {
    hook: 'Bell, root n, tests.',
    draw: (p) => p.rows([['X is not normal', 'the mean still\nis, nearly', 'good'], ['spread of the mean', 'σ / √n', 'good'], ['z-tests', 'stand on the CLT', 'good']], {m: 0}),
  },
  'standard-error': {
    hook: 'Four times more data, half the error.',
    draw: ({rows, q}) => [rows([['n = 25, σ = 10', '2', 'good'], ['n = 100, σ = 10', '1', 'good']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'σ / √n', 'good', {m: 1, z: 20}))],
  },
  'test-steps': {
    hook: 'Claim, compute, decide.',
    draw: ({steps}) => steps(['write H₀ and H₁', 'statistic\nand p-value', 'compare p with α']),
  },
  't-vs-z': {
    hook: 'Small and unknown: t.',
    draw: (p) => p.rows([['n large, σ known', 'z-test', 'info'], ['n small, σ unknown', 't-test', 'good']], {m: 0}),
  },
  'test-pairings': {
    hook: 'Big z, small t, counts chi.',
    draw: (p) => p.rows([['large n, known σ', 'z-test', 'good'], ['small n, unknown σ', 't-test', 'good'], ['counts in groups', 'χ²', 'good']], {m: 0}),
  },
  'chi-square': {
    hook: 'What I saw, what I expected.',
    draw: (p) => p.rows([['red: 30', '25', 'info'], ['blue: 20', '25', 'info']], {m: 0, heads: ['observed O','expected E'], rm: 0}),
  },
  'ab-ztest': {
    hook: 'Two rates, one z.',
    draw: ({rows, q}) => [rows([['page A', '200 of 4,000 buy: 5%', 'info'], ['page B', '240 of 4,000 buy: 6%', 'info']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'two-proportion z-test', 'good', {z: 20}))],
  },
  'pvalue-null': {
    hook: 'Suppose nothing is going on.',
    draw: ({q, chain}) => [chain([['assume H₀\nis true', 'good', 1, {z: 21}], ['how rare is\nthis data?', 'info', 0, {z: 21}], ['p-value', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'ci-careful': {
    hook: 'The net moves, the fish stays.',
    draw: (p) => p.rows([['100 samples, 100 intervals', 'about 95 hold\nthe true value', 'good'], ['0 is inside the interval', 'do not reject H₀', 'good'], ['before the sample', 'the interval is random', 'good']], {m: 0}),
  },
  'ci-coverage': {
    hook: 'Throw 100 nets, 95 catch it.',
    draw: ({q, cells}) => [cells(['in', 'in', 'in', 'out', 'in', 'in'], {y: 55, h: 64, hit: [0, 1, 2, 4, 5], idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'about 95% of the intervals hold μ', 'good', {z: 21}))],
  },
  'type-one': {
    hook: 'The alarm, but no fire.',
    draw: (p) => p.rows([['no fire, alarm', 'type I: rejected\na true H₀', 'good'], ['fire, no alarm', 'type II', 'gray']], {m: 0}),
  },
  'errors-and-power': {
    hook: 'False alarm, missed, caught.',
    draw: (p) => p.rows([['type I', 'false positive', 'good'], ['type II', 'false negative', 'good'], ['power', '1 − β', 'good']], {m: 0}),
  },
  'false-to-power': {
    hook: 'First the false alarm, then the catch.',
    draw: ({steps}) => steps(['type I: reject a true H₀', 'power: reject a false H₀']),
  },
  'power-def': {
    hook: 'The chance to see a real effect.',
    draw: ({rows}) => [t(320, 32, 'the effect is real', {b: 1, z: 19, w: 600}), rows([['missed', 'β', 'info'], ['found', '1 − β', 'good']], {heads: ['', ''], m: 0})],
  },
  'bonferroni': {
    hook: 'Many tests, share the α.',
    draw: ({q, chain}) => [chain([['0.05', 'info', 0, {z: 21}], ['÷ 100 tests', 'gray', 0, {z: 21}], ['0.0005', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'log-likelihood': {
    hook: 'Same top, easier climb.',
    draw: ({rows, q}) => [rows([['L = p · p · p', 'product: tiny numbers', 'bad'], ['log L', 'sum: easy', 'good']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'the best θ stays the same', 'good', {z: 20}))],
  },
  'map-prior': {
    hook: 'MLE plus an opinion.',
    draw: (p) => p.rows([['MLE', 'likelihood', 'info'], ['MAP', 'likelihood × prior', 'good']], {m: 0}),
  },
};

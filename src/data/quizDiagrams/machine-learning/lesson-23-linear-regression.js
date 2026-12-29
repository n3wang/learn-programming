import {t, box} from '../kit.js';

export default {
  'slope-meaning': {
    hook: 'One step right, how much up?',
    draw: ({rows}) => [t(320, 32, 'y = 50 + 3x', {b: 1, z: 19, w: 600, m: 1}), rows([['x = 10', '80', 'info'], ['x = 11', '83: + 3', 'good']], {heads: ['', ''], m: 0})],
  },
  'ols-facts': {
    hook: 'One, many, start, noise.',
    draw: (p) => p.rows([['simple', 'one predictor', 'good'], ['multiple', 'many predictors', 'good'], ['β₀', 'value when all x = 0', 'good'], ['ε', 'mean zero', 'good']], {m: 0}),
  },
  'model-pieces': {
    hook: 'y is Xβ plus noise.',
    draw: ({steps}) => steps(['y', 'Xβ', 'ε']),
  },
  'holding-fixed': {
    hook: 'You cannot move one alone if they are tied.',
    draw: (p) => p.rows([['free features', 'change one,\nkeep the rest', 'good'], ['rooms and m²', 'they move\ntogether: unclear', 'warn']], {m: 0}),
  },
  'ols-minimize': {
    hook: 'Square the misses, add them.',
    draw: ({q, cells}) => [cells(['2', '−1', '3'], {y: 55, h: 64, idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, '4 + 1 + 9 = Σ(y − ŷ)²', 'good', {m: 1, z: 21}))],
  },
  'closed-form-steps': {
    hook: 'y, X, solve.',
    draw: ({steps}) => steps(['collect y', 'build X', 'β = (XᵀX)⁻¹ Xᵀy']),
  },
  'ols-geometry': {
    hook: 'The shadow of y.',
    draw: (p) => p.rows([['ŷ', 'the shadow of y\non the space of X', 'good'], ['residuals', 'at a right angle to X', 'good'], ['in the library', 'QR or SVD', 'good']], {m: 0}),
  },
  'twin-columns': {
    hook: 'Two twins, no answer.',
    draw: ({rows, q}) => [rows([['x₁', '1  2  3', 'info'], ['x₂', '1  2  3', 'info']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'XᵀX has no inverse', 'bad', {z: 20}))],
  },
  'homoscedasticity': {
    hook: 'The same spread everywhere.',
    draw: ({rows, q}) => [rows([['small x', 'errors ± 2', 'good'], ['big x', 'errors ± 2', 'good']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'constant variance', 'good', {z: 20}))],
  },
  'ols-assumptions': {
    hook: 'Straight, alone, no twins.',
    draw: (p) => p.rows([['shape', 'linear in the parameters', 'good'], ['errors', 'independent', 'good'], ['features', 'no perfect copies', 'good']], {m: 0}),
  },
  'residual-check': {
    hook: 'Fit, look, fix.',
    draw: ({steps}) => steps(['fit, get\nresiduals', 'plot them', 'pattern? Change\nthe model']),
  },
  'normal-residuals': {
    hook: 'For the tests, not for the line.',
    draw: (p) => p.rows([['the line itself', 'does not need it', 'gray'], ['t-test, F-test', 'need normal errors', 'good']], {m: 0}),
  },
  'rmse': {
    hook: 'Take the root.',
    draw: ({q, chain}) => [chain([['MSE = 25', 'info', 0, {z: 21}], ['√', 'good', 1, {z: 21}], ['RMSE = 5', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'regression-metrics': {
    hook: 'Share, absolute, same unit.',
    draw: (p) => p.rows([['R²', '1 − SS_res / SS_tot', 'good'], ['MAE', 'mean of |y − ŷ|', 'good'], ['RMSE', 'in the unit of y', 'good']], {m: 0}),
  },
  'metric-units': {
    hook: 'First dollars, then no unit.',
    draw: ({steps}) => steps(['RMSE', 'MAE', 'R²']),
  },
  'ss-res': {
    hook: 'What is left over, squared.',
    draw: (p) => p.rows([['SS_tot', 'Σ(y − ȳ)²', 'info'], ['SS_res', 'Σ(y − ŷ)²', 'good']], {m: 0}),
  },
  'multicollinearity': {
    hook: 'Two voices saying the same.',
    draw: ({rows, q}) => [rows([['sample 1', 'β₁ = 9, β₂ = −4', 'bad'], ['sample 2', 'β₁ = −2, β₂ = 7', 'bad']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'the variance of the weights blows up', 'good', {z: 20}))],
  },
  'collinear-fixes': {
    hook: 'Drop, shrink, check.',
    draw: (p) => p.rows([['two that say the same', 'drop or combine', 'good'], ['keep both', 'ridge', 'good'], ['not sure', 'look at VIF', 'good']], {m: 0}),
  },
  'penalty-order': {
    hook: 'Free, squeezed, cut.',
    draw: ({steps}) => steps(['OLS', 'ridge (L2)', 'lasso (L1)']),
  },
  'sklearn-linear': {
    hook: 'No extra name, no penalty.',
    draw: (p) => p.rows([['LinearRegression', 'plain OLS', 'good'], ['Ridge', 'L2', 'info'], ['Lasso', 'L1', 'info']], {m: 1}),
  },
};

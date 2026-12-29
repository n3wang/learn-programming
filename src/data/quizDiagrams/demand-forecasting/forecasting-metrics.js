import {t, box} from '../kit.js';

export default {
  'bias-minus': {
    hook: 'Plus five, minus ten, by two.',
    draw: ({q, chain}) => [chain([['25 − 20 = +5', 'info', 0, {z: 21}], ['20 − 30 = −10', 'info', 0, {z: 21}], ['−5 / 2 = −2.5', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'mae-percent-30': {
    hook: 'Errors by demand.',
    draw: ({q, chain}) => [chain([['5 + 10 = 15', 'info', 0, {z: 21}], ['/ (20 + 30)', 'gray', 0, {z: 21}], ['30%', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'mape-29': {
    hook: 'Each one by its own, then the middle.',
    draw: ({rows, q}) => [rows([['5 / 20', '25%', 'good'], ['10 / 30', '33.3%', 'good']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, '29.2%', 'good', {z: 20}))],
  },
  'mae-steps': {
    hook: 'Error, no sign, sum, divide.',
    draw: ({steps}) => steps(['error', 'drop the sign', 'add', '/ demand']),
  },
  'rmse-274': {
    hook: 'Square, mean, root.',
    draw: ({q, chain}) => [chain([['9 + 1 + 16\n+ 4 = 30', 'info', 0, {z: 21}], ['/ 4 = 7.5', 'gray', 0, {z: 21}], ['√ = 2.74', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'mape-lowest': {
    hook: 'MAPE likes it low.',
    draw: (p) => p.rows([['RMSE', 'near the mean', 'info'], ['MAE', 'near the median', 'info'], ['MAPE', 'lowest', 'good', 'b']], {m: 0}),
  },
  'mae-median': {
    hook: 'MAE stands in the middle of the row.',
    draw: (p) => p.rows([['median 254', 'MAE likes it', 'good'], ['mean: higher', 'RMSE likes it', 'info']], {m: 0}),
  },
  'weight-errors': {
    hook: 'Square, plain, small.',
    draw: ({steps}) => steps(['RMSE', 'MAE', 'MAPE']),
  },
  'rmse-steps': {
    hook: 'Error, square, mean, root.',
    draw: ({steps}) => steps(['error', 'square', 'mean', 'root']),
  },
  'metric-size-rank': {
    hook: 'Bias, MAE, RMSE, MAPE.',
    draw: ({steps}) => steps(['Bias 21.2%', 'MAE 51.5%', 'RMSE 56.5%', 'MAPE 61.9%']),
  },
  'accuracy-bias': {
    hook: 'How far, which side.',
    draw: (p) => p.rows([['accuracy', 'size of the errors', 'good'], ['bias', 'the side: + or −', 'good']], {m: 0}),
  },
  'error-sign': {
    hook: 'Too much is plus.',
    draw: ({q, chain}) => [chain([['forecast 12, demand 10', 'info', 0, {z: 21}], ['12 − 10 = +2', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'bias-five': {
    hook: 'Error by demand.',
    draw: ({q, chain}) => [chain([['60', 'info', 0, {z: 21}], ['/ 1,200', 'gray', 0, {z: 21}], ['+5%', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'mape-zero': {
    hook: 'You cannot divide by zero.',
    draw: ({q, chain}) => [t(320, 38, '|error| / demand', {b: 1, z: 21, w: 600, m: 1}), chain([['demand = 0', 'info', 0, {z: 21}], ['not possible', 'bad', 1, {z: 21}]], {y: 105, h: 80})],
  },
  'rmse-unbiased': {
    hook: 'The square aims at the mean.',
    draw: (p) => p.rows([['MAE', 'median: may be off', 'info'], ['MAPE', 'too low', 'info'], ['RMSE', 'mean', 'good', 'b']], {m: 0}),
  },
  'wrong-name': {
    hook: 'Total by total has another name.',
    draw: (p) => p.rows([['mean of each %', 'MAPE', 'info'], ['total error / total demand', 'MAE%', 'good']], {m: 0}),
  },
};

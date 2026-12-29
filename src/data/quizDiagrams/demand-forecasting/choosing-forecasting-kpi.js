import {t, box} from '../kit.js';

export default {
  'rmse-spike': {
    hook: 'Squares make giants.',
    draw: ({rows}) => [t(320, 32, 'errors 1, 1, 1, 10', {b: 1, z: 19, w: 600}), rows([['MAE', '3.25', 'info'], ['RMSE', '5.07', 'good', 'b']], {heads: ['', ''], m: 0})],
  },
  'mae-zero': {
    hook: 'If most are zero, zero is the middle.',
    draw: ({q, cells}) => [cells(['0', '0', '0', '0', '8'], {y: 55, h: 64, idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'the median is 0', 'good', {z: 21}))],
  },
  'mae-fifty': {
    hook: 'Sum of errors by sum of demand.',
    draw: ({rows, q}) => [rows([['errors: 0 + 0 + 0 + 200', '200', 'info'], ['demand', '400', 'info']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, '200 / 400 = 50%', 'good', {z: 20}))],
  },
  'outlier-rank': {
    hook: 'Square, plain, percent.',
    draw: ({steps}) => steps(['RMSE', 'MAE', 'MAPE']),
  },
  'score-48': {
    hook: 'Drop the minus, then add.',
    draw: ({q, chain}) => [chain([['40', 'info', 0, {z: 21}], ['+ |−8|', 'gray', 0, {z: 21}], ['48%', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'no-absolute': {
    hook: 'A minus looks like a gift.',
    draw: (p) => p.rows([['30 + (−10)', '20: looks good', 'bad'], ['30 + |−10|', '40: the truth', 'good']], {m: 0}),
  },
  'score-compare': {
    hook: 'Add the two, low wins.',
    draw: (p) => p.rows([['A: 30 + 2', '32', 'good'], ['B: 27 + 9', '36', 'info']], {m: 0}),
  },
  'score-rank': {
    hook: 'Low is good.',
    draw: ({steps}) => steps(['forecast 1: 68.9%', 'forecast 2: 97.6%', 'forecast\n3: 115.2%']),
  },
  'metric-setups': {
    hook: 'Both, square, one, percent.',
    draw: ({steps}) => steps(['MAE + bias', 'RMSE + bias', 'MAE only', 'MAPE only']),
  },
  'compare-steps': {
    hook: 'Collect, two numbers, add, pick, tell.',
    draw: ({steps}) => steps(['demand, forecasts', 'MAE%, Bias%', 'add', 'pick the lowest', 'report both']),
  },
  'mae-and-bias': {
    hook: 'How far, and which side.',
    draw: (p) => p.rows([['how far off?', 'MAE', 'good'], ['which side?', 'bias', 'good']], {m: 0}),
  },
  'mape-worst': {
    hook: 'It loves low, and breaks on zero.',
    draw: (p) => p.rows([['low demand', 'counts too much', 'bad'], ['forecast', 'pushed down', 'bad'], ['demand 0', 'cannot divide', 'bad']], {m: 0}),
  },
  'bias-minus-twelve': {
    hook: 'Always too low is not bad luck.',
    draw: ({q, chain}) => [chain([['−12%, each\nmonth', 'info', 0, {z: 21}], ['not by chance', 'warn', 1, {z: 21}], ['check the model', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'score-25': {
    hook: 'Just add.',
    draw: ({q, chain}) => [chain([['22', 'info', 0, {z: 21}], ['+ 3', 'gray', 0, {z: 21}], ['25%', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'every-lag': {
    hook: 'Check each step of the road.',
    draw: ({q, cells}) => [cells(['M+1', 'M+2', 'M+3', 'M+4'], {y: 55, h: 64, hide: [0, 1, 2, 3], idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'all that matter', 'good', {z: 21}))],
  },
};

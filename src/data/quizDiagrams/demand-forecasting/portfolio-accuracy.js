import {box} from '../kit.js';

export default {
  'volume-dominates': {
    hook: 'A million nails hide one machine.',
    draw: ({rows, q}) => [rows([['nails: 1,000,000', 'cheap', 'info'], ['machine: 10', 'dear', 'info']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'nails decide the number', 'bad', {z: 20}))],
  },
  'percent-cancel': {
    hook: 'Plus 10%, minus 10%: zero?',
    draw: (p) => p.rows([['average of %', '0%', 'bad'], ['in units', '−452', 'good']], {m: 0}),
  },
  'weighted-eighty': {
    hook: 'Error times cost.',
    draw: ({q, chain}) => [chain([['|50 − 40|', 'info', 0, {z: 21}], ['× €8', 'gray', 0, {z: 21}], ['€80', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'value-rank': {
    hook: 'Hammer, anvil, nail.',
    draw: ({steps}) => steps(['hammer €1,000', 'anvil €100', 'nail €50']),
  },
  'no-portfolio-rmse': {
    hook: 'Squares make giants.',
    draw: ({rows, q}) => [rows([['error 10', '100', 'info'], ['error 1,000', '1,000,000', 'good']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'one item decides all', 'bad', {z: 20}))],
  },
  'stockout-costly': {
    hook: 'Put the fear in the stock, not in the guess.',
    draw: (p) => p.rows([['forecast', 'no', 'bad', ''], ['service level, safety stock', 'yes', 'good', 'l']], {m: 0}),
  },
  'unit-cost-weight': {
    hook: 'Money on the shelf = cost.',
    draw: (p) => p.rows([['profit', 'margin', 'info'], ['money in stock', 'unit cost', 'good']], {m: 0}),
  },
  'dashboard-steps': {
    hook: 'Weight, times, sum, percent.',
    draw: ({steps}) => steps(['choose the weight', 'multiply', 'add up', 'Bias%, MAE%']),
  },
  'portfolio-rank': {
    hook: 'Value, by group, all, mean of MAPE.',
    draw: ({steps}) => steps(['value-weighted', 'per category', 'no weights', 'mean of MAPEs']),
  },
  'unweighted-rank': {
    hook: 'Nail, hammer, anvil.',
    draw: ({steps}) => steps(['nail 500', 'hammer 50', 'anvil 2']),
  },
  'value-weighted': {
    hook: 'A dear item counts more.',
    draw: ({q, chain}) => [chain([['error', 'info', 0, {z: 21}], ['× cost', 'good', 1, {z: 21}], ['score', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'weighted-bias': {
    hook: 'Money error by money demand.',
    draw: ({rows, q}) => [rows([['20 × 1 − 2 × 100', '−180', 'info'], ['100 × 1 + 10 × 100', '1,100', 'info']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, '−16.4%', 'good', {z: 20}))],
  },
  'units-vs-value': {
    hook: 'Few nails, many hammers.',
    draw: (p) => p.rows([['in units: minus', 'too few nails', 'good'], ['in money: plus', 'too many hammers', 'good']], {m: 0}),
  },
  'critical-safe': {
    hook: 'Safety lives in the stock.',
    draw: (p) => p.rows([['in the forecast', 'a bias', 'bad'], ['in the stock policy', 'right', 'good']], {m: 0}),
  },
};

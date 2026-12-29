import {box} from '../kit.js';

export default {
  'three-dimensions': {
    hook: 'What, where, when.',
    draw: (p) => p.rows([['what?', 'materiality', 'good'], ['where?', 'geography', 'good'], ['when?', 'temporality', 'good']], {m: 0}),
  },
  'country-warehouse': {
    hook: 'One number for four houses.',
    draw: ({q, chain}) => [chain([['forecast:\ncountry', 'info', 0, {z: 21}], ['how to share?', 'bad', 1, {z: 21}], ['4 warehouses,\nwrong stock', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'warehouse-b': {
    hook: '35 of each 100.',
    draw: ({q, chain}) => [chain([['12,000', 'info', 0, {z: 21}], ['× 35%', 'gray', 0, {z: 21}], ['4,200', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'material-levels': {
    hook: 'One piece up to the whole firm.',
    draw: ({steps}) => steps(['SKU', 'product', 'segment', 'brand', 'company']),
  },
  'weekly-or-daily': {
    hook: 'Try both, keep the best.',
    draw: ({rows, q}) => [rows([['weekly data', 'test it', 'info'], ['daily data', 'test it', 'info']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'the better one wins', 'good', {z: 20}))],
  },
  'week-220': {
    hook: 'Two days less, one day more.',
    draw: ({rows, q}) => [rows([['5 × 50', '250', 'info'], ['2 × −20', '− 40', 'good'], ['1 × +10', '+ 10', 'good']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, '220', 'good', {z: 20}))],
  },
  'update-too-often': {
    hook: 'Do not run after each wind.',
    draw: ({q, chain}) => [chain([['new forecast\neach day', 'info', 0, {z: 21}], ['runs after\nnoise', 'bad', 1, {z: 21}], ['wastes time', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'granularity-steps': {
    hook: 'Decide, level, try, measure, again.',
    draw: ({steps}) => steps(['which decision?', 'set the level', 'try models', 'measure there', 'test again']),
  },
  'noise-rank': {
    hook: 'Small and short is loud.',
    draw: ({steps}) => steps(['SKU, store, day', 'SKU, warehouse, week', 'family, month', 'brand, year']),
  },
  'fix-four-warehouses': {
    hook: 'Map, rebuild, forecast, measure.',
    draw: ({steps}) => steps(['customer → warehouse', 'rebuild history', 'per warehouse', 'measure, adjust']),
  },
  'bottom-up': {
    hook: 'Small ones make the big one.',
    draw: ({q, chain}) => [chain([['shops', 'info', 0, {z: 21}], ['add up', 'gray', 0, {z: 21}], ['country:\nbottom-up', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'middle-out': {
    hook: 'From the middle, up and down.',
    draw: ({q, chain}) => [chain([['up: regions', 'good', 1, {z: 21}], ['country', 'info', 0, {z: 21}], ['down: shops', 'good', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'middle-out', 'good', {z: 21}))],
  },
  'not-every-hour': {
    hook: 'Too fine is only noise.',
    draw: (p) => p.rows([['time, computers', 'not enough', 'good'], ['SKU × shop × hour', 'mostly noise', 'good']], {m: 0}),
  },
  'wrong-footprint': {
    hook: 'B did A\'s work.',
    draw: (p) => p.rows([['A: was empty', 'looks too low', 'good'], ['B: helped', 'looks too high', 'good']], {m: 0}),
  },
  'flat-split': {
    hook: '60% is not a third.',
    draw: ({rows, q}) => [rows([['true share', '3,600', 'info'], ['flat share', '2,000', 'info']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, '1,600 too low', 'bad', {z: 20}))],
  },
};

import {box} from '../kit.js';

export default {
  'demand-meaning': {
    hook: 'The wish, not the sale.',
    draw: (p) => p.rows([['wants 10', 'demand 10', 'good'], ['gets 6', 'sales 6', 'info']], {m: 0}),
  },
  'zero-spiral': {
    hook: 'Nothing there, nothing sold, nothing bought.',
    draw: ({q, chain}) => [chain([['empty', 'info', 0, {z: 21}], ['sales 0', 'bad', 1, {z: 21}], ['forecast 0', 'bad', 1, {z: 21}], ['order 0', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'revenue-72': {
    hook: 'You can only sell what you have.',
    draw: ({q, chain}) => [chain([['smaller of\n30 and 18', 'info', 0, {z: 21}], ['× 4', 'gray', 0, {z: 21}], ['72', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'wish-to-revenue': {
    hook: 'Wish, supply, sales, money.',
    draw: ({steps}) => steps(['demand', 'tell supply', 'cut to supply', '× price']),
  },
  'supply-plan-120': {
    hook: 'The plan is what you make.',
    draw: (p) => p.rows([['demand forecast', '100', 'info'], ['supply plan', '120', 'good'], ['sales', '95', 'info']], {m: 0}),
  },
  'budget-not-forecast': {
    hook: 'A wish is not a guess.',
    draw: (p) => p.rows([['budget', 'what we want', 'good'], ['forecast', 'what will be', 'good']], {m: 0}),
  },
  'low-target': {
    hook: 'Low bar, easy jump.',
    draw: ({q, chain}) => [chain([['low forecast', 'info', 0, {z: 21}], ['low target', 'good', 1, {z: 21}], ['easy bonus', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'prediction-rank': {
    hook: 'Guess, plan, promise, dream.',
    draw: ({steps}) => steps(['demand forecast', 'supply plan', 'budget', 'sales target']),
  },
  'fix-invoiced': {
    hook: 'Agree, record, cut, build, watch.',
    draw: ({steps}) => steps(['forecast demand', 'record orders', 'cut by supply', 'then the budget', 'watch the bias']),
  },
  'ice-cream-numbers': {
    hook: 'Demand, supply, target, sales.',
    draw: ({steps}) => steps(['demand: 10', 'supply: 15', 'target: 12', 'sold: 8']),
  },
  'enough-supply': {
    hook: 'Full shelf: sale = wish.',
    draw: (p) => p.rows([['supply ≥ demand', 'sales = demand', 'good'], ['supply < demand', 'sales = supply', 'info']], {m: 0}),
  },
  'hundred-percent': {
    hook: 'Zero guessed, zero sold: perfect?',
    draw: ({q, chain}) => [chain([['forecast 0', 'info', 0, {z: 21}], ['sold 0', 'gray', 0, {z: 21}], ['"100%", and\nnobody can buy', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'purchasing-forecast': {
    hook: 'Buy for the wish.',
    draw: (p) => p.rows([['sales forecast', 'cut by old supply', 'bad', ''], ['demand forecast', 'what they really want', 'good', 'l']], {m: 0}),
  },
  'revenue-230': {
    hook: 'The smaller one, times price.',
    draw: ({rows, q}) => [rows([['A: 40 × 2', '80', 'good'], ['B: 30 × 5', '150', 'good']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, '230', 'good', {z: 20}))],
  },
  'forecast-feeds': {
    hook: 'First the guess, then the plans.',
    draw: ({q, chain}) => [chain([['forecast', 'good', 1, {z: 21}], ['plan', 'info', 0, {z: 21}], ['budget', 'info', 0, {z: 21}], ['target', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
};

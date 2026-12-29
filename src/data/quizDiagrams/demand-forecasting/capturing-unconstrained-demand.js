import {box} from '../kit.js';

export default {
  'requested-date': {
    hook: 'When did they want it?',
    draw: ({rows, q}) => [rows([['wanted', '3 May', 'good'], ['shipped', '20 May', 'info']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'write down the date they wanted', 'good', {z: 20}))],
  },
  'duplicate-orders': {
    hook: 'One wish, three papers.',
    draw: ({q, cells}) => [cells(['10', '10', '10'], {y: 55, h: 64, idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'looks like 30, but it is 10', 'bad', {z: 21}))],
  },
  'censor-average': {
    hook: 'Do not count the empty weeks.',
    draw: ({q, cells}) => [cells(['20', '22', '0', '0', '18', '21', '19', '20'], {y: 55, h: 64, idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, '120 / 6 = 20.0', 'good', {z: 21}))],
  },
  'censor-steps': {
    hook: 'Stock, flag, skip, multiply.',
    draw: ({steps}) => steps(['keep the stock data', 'flag the empty days', 'leave them out', 'days × demand']),
  },
  'substitution': {
    hook: 'No chocolate? Then vanilla.',
    draw: ({q, chain}) => [chain([['chocolate empty', 'info', 0, {z: 21}], ['vanilla jumps', 'gray', 0, {z: 21}], ['substitution', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'cannibalization': {
    hook: 'One eats the other.',
    draw: ({q, chain}) => [chain([['vanilla 50% off', 'info', 0, {z: 21}], ['chocolate falls', 'gray', 0, {z: 21}], ['cannibalization', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'vicious-circle': {
    hook: 'Empty makes more empty.',
    draw: ({q, chain}) => [chain([['was empty', 'info', 0, {z: 21}], ['few sales', 'bad', 1, {z: 21}], ['small\nshare', 'bad', 1, {z: 21}], ['empty\nagain', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'top-down-steps': {
    hook: 'Group, total, shares, split.',
    draw: ({steps}) => steps(['group', 'forecast the total', 'shares, in stock', 'split']),
  },
  'source-quality': {
    hook: 'All notes, orders, shipments, bills.',
    draw: ({steps}) => steps(['full order log', 'order log only', 'flagged shipments', 'bills']),
  },
  'invoice-only-steps': {
    hook: 'Agree, stock, orders, reasons, visits.',
    draw: ({steps}) => steps(['one history', 'keep stock data', 'orders with dates', 'why cancelled?', 'visits, weather']),
  },
  'sales-equal-demand': {
    hook: 'Full shelf: sales tell the truth.',
    draw: (p) => p.rows([['shelf is full', 'sales = demand', 'good'], ['shelf is empty', 'sales < demand', 'bad']], {m: 0}),
  },
  'uncollected-order': {
    hook: 'They left, and nobody wrote it down.',
    draw: ({q, chain}) => [chain([['"out of stock"', 'info', 0, {z: 21}], ['they leave', 'bad', 1, {z: 21}], ['no order in\nthe data', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'lost-toppings': {
    hook: 'One in four of sixty.',
    draw: ({q, chain}) => [chain([['60', 'info', 0, {z: 21}], ['/ 4', 'gray', 0, {z: 21}], ['15', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'ghost-stock': {
    hook: 'The computer says 5, the shelf says 0.',
    draw: (p) => p.rows([['the system', '5', 'info'], ['the shelf', '0: leave the days out', 'good']], {m: 0}),
  },
  'date-hacking': {
    hook: 'You paint the clock, not fix the train.',
    draw: ({q, chain}) => [chain([['late order', 'info', 0, {z: 21}], ['change the date', 'bad', 0, {z: 21}], ['demand data\nis wrong', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'data-before-model': {
    hook: 'First clean water, then a better cup.',
    draw: (p) => p.rows([['bad data', '5% wrong', 'good'], ['better model', '0.1% gain', 'info']], {m: 0}),
  },
};

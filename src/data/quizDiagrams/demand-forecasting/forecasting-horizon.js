import {box} from '../kit.js';

export default {
  'risk-six-weeks': {
    hook: 'The wait plus one turn.',
    draw: ({q, chain}) => [chain([['lead time 5', 'info', 0, {z: 21}], ['+ 1 week', 'gray', 0, {z: 21}], ['6', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'm1-to-m4': {
    hook: 'Three months wait, one month turn.',
    draw: ({q, cells}) => [cells(['M1', 'M2', 'M3', 'M4', 'M5'], {y: 55, h: 64, hide: [0, 1, 2, 3], idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, '3 + 1 months', 'good', {z: 21}))],
  },
  'order-160': {
    hook: 'Need and goal, minus what you have.',
    draw: ({q, chain}) => [chain([['300 + 120', 'info', 0, {z: 21}], ['− 200 − 60', 'gray', 0, {z: 21}], ['160', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'order-steps': {
    hook: 'Horizon, demand, safety, minus stock.',
    draw: ({steps}) => steps(['risk horizon', 'add the demand', '+ safety stock', '− stock, on the way']),
  },
  'discontinued': {
    hook: 'The last day: an empty shelf.',
    draw: (p) => p.rows([['normal item', 'goal 100', 'info'], ['ends after M4', 'goal near 0', 'good']], {m: 0}),
  },
  'backorder-total': {
    hook: 'They wait, so only the sum counts.',
    draw: ({rows, q}) => [rows([['M1 80, M2 20', '100', 'info'], ['M1 20, M2 80', '100', 'info']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'the same order', 'good', {z: 20}))],
  },
  'lost-sales-order': {
    hook: 'M1 is lost. Only M2 counts.',
    draw: ({rows, q}) => [rows([['end of M1', '100 − 160 → 0', 'info'], ['M2 + goal', '60 + 50', 'good']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, '110', 'good', {z: 20}))],
  },
  'horizon-rank': {
    hook: 'Wait, risk, a bit more, far.',
    draw: ({steps}) => steps(['lead time', '+ review', '+ a few', 'far, suppliers']),
  },
  'focus-steps': {
    hook: 'Decisions, times, horizon, track, store.',
    draw: ({steps}) => steps(['list decisions', 'lead + review', 'set the horizon', 'track all lags', 'store versions']),
  },
  'surprise-rank': {
    hook: 'Gone, half wait, all wait.',
    draw: ({steps}) => steps(['lost sales', 'hybrid', 'backorders']),
  },
  'lag-two': {
    hook: 'March, plus two.',
    draw: ({q, cells}) => [cells(['March', 'April', 'May'], {y: 55, h: 64, hide: [2], idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'lag 0, 1, 2', 'good', {z: 21}))],
  },
  'single-lag': {
    hook: 'A chain needs all its links.',
    draw: (p) => p.rows([['only M+3', 'you do not see the rest', 'bad'], ['all lags', 'the order needs them all', 'good']], {m: 0}),
  },
  'new-order-100': {
    hook: 'New need, plus goal, minus have.',
    draw: ({rows, q}) => [rows([['50 + 75 + 45 + 50', '220', 'info'], ['+ 100 − 150 − 70', '− 120', 'info']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, '100', 'good', {z: 20}))],
  },
  'frozen-month': {
    hook: 'The plan is frozen, the shoppers are not.',
    draw: (p) => p.rows([['the plan for M1', 'fixed', 'info'], ['demand in M1', 'still changes\nthe stock for M2', 'good']], {m: 0}),
  },
  'lost-each-period': {
    hook: 'Gone in May is gone.',
    draw: ({q, chain}) => [chain([['M1 empty', 'info', 0, {z: 21}], ['those are lost', 'bad', 1, {z: 21}], ['so each\nmonth counts', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
};

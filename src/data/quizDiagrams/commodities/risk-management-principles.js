import {t, box} from '../kit.js';

export default {
  'hidden-losses': {
    hook: 'Nobody checked the book.',
    draw: ({q, chain}) => [chain([['hides losses', 'info', 0, {z: 21}], ['nobody checks', 'bad', 1, {z: 21}], ['operational\nrisk', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'chile-fx': {
    hook: 'Sells in dollars, counts in pesos.',
    draw: ({rows, q}) => [rows([['sells in', 'USD', 'info'], ['reports in', 'pesos', 'info']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'FX risk', 'good', {z: 20}))],
  },
  'business-risk': {
    hook: 'Nobody sells a hedge for a bad plan.',
    draw: (p) => p.rows([['price, FX, rates', 'can hedge', 'info'], ['business risk', 'cannot', 'good', 'b']], {m: 0}),
  },
  'mine-direct': {
    hook: 'Wrong metal, weak partner, other clock.',
    draw: (p) => p.rows([['product', 'ore, not sheets', 'good'], ['partner', 'may fail', 'good'], ['time', 'each wants another date', 'good']], {m: 0}),
  },
  'hedge-ease': {
    hook: 'Price, partner, paper, plan.',
    draw: ({steps}) => steps(['price risk', 'credit risk', 'legal risk', 'business risk']),
  },
  'medium-dated': {
    hook: 'Funds are near, firms are in the middle.',
    draw: (p) => p.rows([['near', 'speculators', 'info'], ['middle', 'producers, consumers', 'good'], ['far', 'lenders\' projects', 'info']], {m: 0}),
  },
  'project-hedge-far': {
    hook: 'Long loan, long hedge.',
    draw: ({q, chain}) => [chain([['loan for years', 'info', 0, {z: 21}], ['hedge for years: far end', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'hedge-proportion': {
    hook: 'Not sure of all? Do a part.',
    draw: (p) => p.rows([['100%', 'may be too much', 'warn'], ['60–80%', 'safe', 'good'], ['0%', 'no cover', 'bad']], {m: 0}),
  },
  'strategic-question': {
    hook: 'First: what do we protect?',
    draw: (p) => p.rows([['strategic', 'which number: profit,\ncash, share price?', 'good'], ['tactical', 'how much, when,\nwhich tool?', 'info']], {m: 0}),
  },
  'hedging-steps': {
    hook: 'Goal, size, plan, test, do.',
    draw: ({steps}) => steps(['goal', 'exposures', '%, price, tools', 'scenarios', 'do it, review']),
  },
  'clearing-house': {
    hook: 'It stands in the middle of all.',
    draw: ({q, chain}) => [chain([['client', 'info', 0, {z: 21}], ['clearing\nhouse, margin', 'good', 1, {z: 21}], ['other side', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'jet-basis': {
    hook: 'Jet and crude are cousins, not twins.',
    draw: ({q, chain}) => [chain([['jet', 'info', 0, {z: 21}], ['not the\nsame move', 'warn', 1, {z: 21}], ['crude', 'info', 0, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'basis risk', 'good', {z: 21}))],
  },
  'credit-in-money': {
    hook: 'You lose only if they owe you.',
    draw: (p) => p.rows([['they owe the bank', 'risk', 'good'], ['the bank owes them', 'no risk', 'info']], {m: 0}),
  },
  'default-claim': {
    hook: 'The gap times the tonnes.',
    draw: ({q, chain}) => [chain([['750 − 690', 'info', 0, {z: 21}], ['× 40,000', 'gray', 0, {z: 21}], ['2.4 m', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'correlation-input': {
    hook: 'Two prices, one more number.',
    draw: (p) => p.rows([['one price: call', 'no', 'info', ''], ['two prices: spread option', 'needs correlation', 'good', 'l']], {m: 0}),
  },
  'gold-carry-trade': {
    hook: '1440 is below 1449.',
    draw: ({rows}) => [t(320, 32, 'the forward says 1,449, you say 1,440', {b: 1, z: 19, w: 600}), rows([['today 1,425', 'sell spot', 'good'], ['then', 'earn the carry:\n24, lose only 15', 'good']], {heads: ['', ''], m: 0})],
  },
  'straddle-swings': {
    hook: 'Up and down: you pay each time.',
    draw: (p) => p.rows([['calm', 'you earn', 'info'], ['up, down, up, down', 'you lose each time', 'good']], {m: 0}),
  },
  'gamma-rent': {
    hook: 'Pay rent to live in gamma.',
    draw: (p) => p.rows([['buyer', 'pays theta, has gamma', 'good'], ['seller', 'gets the rent', 'good']], {m: 0}),
  },
  'spark-pairs': {
    hook: 'A spark lights the gas.',
    draw: (p) => p.rows([['power − gas', 'spark spread', 'good'], ['power − coal', 'dark spread', 'info']], {m: 0}),
  },
  'maturity-mismatch': {
    hook: 'Short hedge, long promise.',
    draw: ({q, chain}) => [chain([['10-year\nsales', 'info', 0, {z: 21}], ['1-month\nfutures', 'gray', 0, {z: 21}], ['price falls:\nmargin', 'bad', 1, {z: 21}], ['cash is\ngone', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'amaranth-steps': {
    hook: 'Big bet, calm sky, crash, calls, sell.',
    draw: ({steps}) => steps(['huge gas spread', 'mild season', 'spread falls', 'margin calls', 'must sell']),
  },
  'jet-hedge-rank': {
    hook: 'Nearer is safer.',
    draw: ({steps}) => steps(['jet swap', 'heating oil', 'crude oil', 'natural gas']),
  },
  'rehedge-steps': {
    hook: 'Jump, count, buy high, fall.',
    draw: ({steps}) => steps(['spot jumps', 'new delta', 'buy more', 'it falls: loss']),
  },
  'catastrophic-risks': {
    hook: 'The big ones have no hedge.',
    draw: (p) => p.rows([['price, FX', 'can hedge', 'info'], ['business, operational', 'cannot', 'good', 'b']], {m: 0}),
  },
  'translational-fx': {
    hook: 'Translate the books to your money.',
    draw: ({q, chain}) => [chain([['assets in USD', 'info', 0, {z: 21}], ['write them\nin EUR', 'good', 1, {z: 21}], ['the number\nmoves', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'cash-settled': {
    hook: 'Cash from the hedge, metal from your friend.',
    draw: (p) => p.rows([['hedge', 'only cash', 'good'], ['metal', 'from your own supplier', 'good']], {m: 0}),
  },
  'daily-vol': {
    hook: 'A year by the root of 250.',
    draw: ({q, chain}) => [chain([['25%', 'info', 0, {z: 21}], ['/ 15.81', 'gray', 0, {z: 21}], ['1.58%', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'delta-hedge-buy': {
    hook: 'Short calls? Buy delta.',
    draw: ({q, chain}) => [chain([['20,000', 'info', 0, {z: 21}], ['× 0.35', 'gray', 0, {z: 21}], ['buy 7,000', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'roll-backwardation': {
    hook: 'Sell dear, buy cheap.',
    draw: ({rows, q}) => [rows([['the old one', 'sell at 80', 'good'], ['the next one', 'buy at 78', 'good']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'earns', 'good', {z: 20}))],
  },
};

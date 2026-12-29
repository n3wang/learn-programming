import {t, box} from '../kit.js';

export default {
  'no-dcf-oil': {
    hook: 'A barrel pays no rent.',
    draw: (p) => p.rows([['bond', 'pays each year', 'info'], ['barrel', 'pays nothing:\nsupply and demand', 'good']], {m: 0}),
  },
  'copper-strike': {
    hook: 'Gold has a big store, copper has not.',
    draw: (p) => p.rows([['gold: huge stock', 'small move', 'info'], ['copper: small stock', 'big jump', 'good']], {m: 0, heads: ['a mine stops','price']}),
  },
  'price-elasticity': {
    hook: 'Quantity by price.',
    draw: ({q, chain}) => [chain([['−5%', 'info', 0, {z: 21}], ['/ +25%', 'gray', 0, {z: 21}], ['−0.2', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'below-cost': {
    hook: 'Closing is dear too.',
    draw: ({q, chain}) => [chain([['price < cost', 'info', 0, {z: 21}], ['costs are\nfixed now', 'good', 1, {z: 21}], ['wait for\nbetter days', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'commodity-cycle': {
    hook: 'Up, top, down, bottom, calm.',
    draw: ({steps}) => steps(['strong demand', 'price at the top', 'new supply', 'big stocks, crash', 'no investment']),
  },
  'cash-carry-forward': {
    hook: 'Add what you pay, take off what you get.',
    draw: ({q, chain}) => [chain([['200', 'info', 0, {z: 21}], ['+ 6', 'gray', 0, {z: 21}], ['− 2 − 1', 'gray', 0, {z: 21}], ['203', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'gold-arbitrage': {
    hook: 'Sell what is dear, buy what is cheap.',
    draw: (p) => p.rows([['forward 1,460: dear', 'sell', 'good'], ['spot', 'buy and keep', 'good']], {m: 0}),
  },
  'backwardation': {
    hook: 'Now is dear: the store is empty.',
    draw: (p) => p.rows([['forward', 'below spot', 'good'], ['stocks', 'low', 'good']], {m: 0}),
  },
  'no-borrow': {
    hook: 'You cannot lend what nobody has.',
    draw: ({q, chain}) => [chain([['sell spot now', 'info', 0, {z: 21}], ['must borrow\nmetal', 'bad', 1, {z: 21}], ['nobody has it', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'convenience-yield': {
    hook: 'Carry says 65, the market says 58.',
    draw: ({q, chain}) => [chain([['60 + 2 + 3', 'info', 0, {z: 21}], ['− 58', 'gray', 0, {z: 21}], ['7', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'contango-rank': {
    hook: 'Much stock first, no stock last.',
    draw: ({steps}) => steps(['gold', 'aluminium, glut', 'copper, thin', 'crude, shock']),
  },
  'locked-arbitrage': {
    hook: 'Sold minus bought minus carry.',
    draw: ({q, chain}) => [chain([['1,512', 'info', 0, {z: 21}], ['− 1,500', 'gray', 0, {z: 21}], ['− 6', 'gray', 0, {z: 21}], ['6', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'floating-storage': {
    hook: 'All do it, so it is gone.',
    draw: ({rows, q}) => [rows([['all buy spot', 'spot up', 'good'], ['all sell forward', 'forward down', 'good']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'no gap left', 'good', {z: 20}))],
  },
  'swap-average': {
    hook: 'One price for all the months.',
    draw: ({q, chain}) => [chain([['futures prices', 'info', 0, {z: 21}], ['weight:\ndiscount', 'gray', 0, {z: 21}], ['average:\nNPV = 0', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'two-month-swap': {
    hook: 'Weighted average of 40 and 44.',
    draw: ({rows, q}) => [rows([['40 × 0.99 + 44 × 0.98', '82.72', 'good'], ['0.99 + 0.98', '1.97', 'good']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, '41.99', 'good', {z: 20}))],
  },
  'ois-discount': {
    hook: 'Use the rate the cash really earns.',
    draw: ({q, chain}) => [chain([['collateral', 'info', 0, {z: 21}], ['earns\novernight rate', 'good', 1, {z: 21}], ['so discount\nwith OIS', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'call-forward-itm': {
    hook: 'European: look at the forward.',
    draw: ({rows}) => [t(320, 32, 'strike 1,400', {b: 1, z: 19, w: 600}), rows([['spot 1,400', 'not used', 'info'], ['forward 1,420', 'above: ITM', 'good']], {heads: ['', ''], m: 0})],
  },
  'no-early-exercise': {
    hook: 'Do not throw the time away.',
    draw: (p) => p.rows([['exercise', 'only intrinsic value', 'bad'], ['sell', 'intrinsic + time value', 'good']], {m: 0}),
  },
  'bachelier-negative': {
    hook: 'Bachelier can go below zero.',
    draw: (p) => p.rows([['Black', 'only above 0', 'info'], ['Bachelier', 'also below 0', 'good', 'b']], {m: 0}),
  },
  'net-delta': {
    hook: 'Plus 24, minus 5.',
    draw: ({rows, q}) => [rows([['40,000 × 0.6', '+ 24,000', 'good'], ['10,000 × 0.5', '− 5,000', 'good']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, '19,000', 'good', {z: 20}))],
  },
  'buyer-greeks': {
    hook: 'The buyer likes moves and fear.',
    draw: (p) => p.rows([['gamma', '+', 'good'], ['vega', '+', 'good'], ['theta', '−', 'info']], {m: 0}),
  },
  'upside-skew': {
    hook: 'Winter fear is on the up side.',
    draw: (p) => p.rows([['low strikes, puts', '45%', 'info'], ['high strikes, calls', '70%', 'good']], {m: 0, heads: ['','implied vol']}),
  },
  'theta-rank': {
    hook: 'Ice melts fastest at the end.',
    draw: ({steps}) => steps(['0.1 → 0.01', '0.2 → 0.1', '0.6 → 0.5', '1.0 → 0.9']),
  },
  'swap-pricing-steps': {
    hook: 'Curve, cash, discount, solve.',
    draw: ({steps}) => steps(['futures curve', 'cash flows', 'discount', 'solve for fixed']),
  },
  'call-strikes': {
    hook: 'Low strike, dear call.',
    draw: ({steps}) => steps(['K 1,400', 'K 1,420', 'K 1,450']),
  },
  'hedge-cost': {
    hook: 'The price is what the hedge costs.',
    draw: (p) => p.rows([['what I think will happen', 'not the price', 'bad'], ['what the hedge costs', 'the price', 'good']], {m: 0}),
  },
  'contango-glut': {
    hook: 'Too much now, no fear.',
    draw: (p) => p.rows([['stocks', 'a glut', 'good'], ['mood', 'calm', 'good']], {m: 0}),
  },
  'convergence': {
    hook: 'Both roads meet on the last day.',
    draw: (p) => p.rows([['90', '12', 'info'], ['30', '4', 'good'], ['0', '0', 'good']], {m: 0, heads: ['days left','gap']}),
  },
  'swap-npv': {
    hook: 'Fixed receiver loses when it goes up.',
    draw: ({q, chain}) => [chain([['+1', 'info', 0, {z: 21}], ['× 10,000', 'gray', 0, {z: 21}], ['× 5.96', 'gray', 0, {z: 21}], ['−59,600', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'put-call-parity': {
    hook: 'At the forward, both are the same.',
    draw: ({q, chain}) => [t(320, 38, 'C − P = PV(F − K)', {b: 1, z: 21, w: 600, m: 1}), chain([['F = K', 'info', 0, {z: 21}], ['PV(0) = 0', 'gray', 0, {z: 21}], ['C = P', 'good', 1, {z: 21}]], {y: 105, h: 80})],
  },
  'far-vol-low': {
    hook: 'Far is calm, so it is cheap.',
    draw: (p) => p.rows([['near', '40%', 'info'], ['far', '20%: cheap', 'good']], {m: 0}),
  },
};

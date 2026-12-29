import {t} from '../kit.js';

export default {
  'good-delivery': {
    hook: 'London says 995.',
    draw: ({q, chain}) => [chain([['London Good Delivery', 'info', 0, {z: 21}], ['995 of 1000', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'unallocated-gold': {
    hook: 'No bar with your name.',
    draw: (p) => p.rows([['allocated', 'your own bars', 'info'], ['unallocated', 'only a claim on the bank', 'good']], {m: 0}),
  },
  'carat-22': {
    hook: '22 of 24.',
    draw: ({q, chain}) => [chain([['22 / 24', 'info', 0, {z: 21}], ['× 1000', 'gray', 0, {z: 21}], ['917', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'auction-round': {
    hook: 'Too many buyers: go up.',
    draw: ({q, chain}) => [chain([['92,000 − 79,500', 'info', 0, {z: 21}], ['12,500 > 10,000', 'warn', 1, {z: 21}], ['raise the price', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'gold-chain': {
    hook: 'Rock, doré, bar, ring.',
    draw: ({steps}) => steps(['mine', 'doré', 'bar', 'jewellery']),
  },
  'gold-stocks': {
    hook: 'A cup of water in a lake.',
    draw: (p) => p.rows([['new each year', 'a cup', 'info'], ['already there', 'a lake', 'good']], {m: 0}),
  },
  'miner-forward': {
    hook: 'The bank sells gold today.',
    draw: ({q, chain}) => [chain([['miner sells\nforward', 'info', 0, {z: 21}], ['bank borrows\ngold', 'good', 1, {z: 21}], ['sells it today', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'real-rates-gold': {
    hook: 'Real rates down, gold up.',
    draw: (p) => p.rows([['real rate', 'goes down', 'good'], ['gold', 'goes up', 'good']], {m: 0}),
  },
  'real-yield': {
    hook: 'Rate minus inflation.',
    draw: ({q, chain}) => [chain([['2%', 'info', 0, {z: 21}], ['− 3.5%', 'gray', 0, {z: 21}], ['−1.5%', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'gold-producers': {
    hook: 'China, Russia, Australia, South Africa.',
    draw: ({steps}) => steps(['China', 'Russia', 'Australia', 'South Africa']),
  },
  'gold-forward': {
    hook: 'Cash minus lease, half a year.',
    draw: ({q, chain}) => [chain([['2,000', 'info', 0, {z: 21}], ['× (4% − 0.5%)\n× 180/360', 'gray', 0, {z: 21}], ['2,035', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'lease-rate': {
    hook: 'Cash minus GOFO.',
    draw: ({q, chain}) => [chain([['5.0%', 'info', 0, {z: 21}], ['− 4.3%', 'gray', 0, {z: 21}], ['0.7%', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'borrow-gold': {
    hook: 'Borrow gold, give back gold.',
    draw: (p) => p.rows([['price risk', 'none', 'good'], ['cost', 'lease rate: low', 'good']], {m: 0}),
  },
  'negative-gofo': {
    hook: 'Gold is dearer to borrow than cash.',
    draw: ({q, chain}) => [t(320, 38, 'swap = cash − lease', {b: 1, z: 21, w: 600, m: 1}), chain([['lease > cash', 'good', 1, {z: 21}], ['below zero', 'info', 0, {z: 21}]], {y: 105, h: 80})],
  },
  'bank-hedge-steps': {
    hook: 'Agree, sell, lease, save, settle.',
    draw: ({steps}) => steps(['buy forward', 'sell spot', 'lease gold', 'deposit cash', 'settle all']),
  },
  'break-cost': {
    hook: 'The gap, today.',
    draw: ({q, chain}) => [chain([['900 − 1,400', 'info', 0, {z: 21}], ['/ 1.04', 'gray', 0, {z: 21}], ['−480.77', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'spot-deferred': {
    hook: 'No end date: keep rolling.',
    draw: (p) => p.rows([['fixed forward', 'one end date', 'info'], ['spot deferred', 'no end date', 'good', 'b']], {m: 0}),
  },
  'barrier-swap': {
    hook: 'Cheaper now, no shield later.',
    draw: (p) => p.rows([['below 1,400', 'pays 1,200', 'info'], ['touches 1,400', 'no hedge at all', 'good']], {m: 0}),
  },
  'down-and-in': {
    hook: 'It sleeps until the line.',
    draw: (p) => p.rows([['vanilla put', 'always alive', 'info'], ['down-and-in', 'alive only if\ntouched: cheaper', 'good']], {m: 0}),
  },
  'two-asset-barrier': {
    hook: 'Both fall together: it pays.',
    draw: ({rows}) => [t(320, 32, 'copper put, starts when gold is low', {b: 1, z: 19, w: 600}), rows([['gold low, copper low', 'ρ = +1: dearest', 'good'], ['gold low, copper high', 'ρ = −1: worth little', 'info']], {heads: ['', ''], m: 0})],
  },
  'put-premiums': {
    hook: 'Average, out, in, plain.',
    draw: ({steps}) => steps(['Asian', 'up-and-out', 'down-and-in', 'vanilla']),
  },
  'custody-rank': {
    hook: 'Your bar, a claim, only margin.',
    draw: ({steps}) => steps(['allocated', 'unallocated', 'deferred margin']),
  },
  'covered-call-prices': {
    hook: 'Down, now, strike, cap.',
    draw: ({steps}) => steps(['breakeven', 'spot', 'strike', 'cap']),
  },
  'loco-london': {
    hook: 'Gold in London, in two days.',
    draw: (p) => p.rows([['where?', 'London', 'good'], ['when?', 'T + 2', 'good']], {m: 0}),
  },
  'gold-auction-admin': {
    hook: 'Not the banks: an outsider, ICE.',
    draw: ({q, chain}) => [chain([['LBMA Gold Price', 'info', 0, {z: 21}], ['ICE, independent', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'central-banks-2010': {
    hook: '2010: from sell to buy.',
    draw: (p) => p.rows([['before', 'net sellers', 'info'], ['after 2010', 'net buyers', 'good']], {m: 0}),
  },
  'gold-swap-rate': {
    hook: 'The gap, for a year.',
    draw: ({q, chain}) => [chain([['36 / 1,800 = 2%', 'info', 0, {z: 21}], ['× 360 / 182', 'gray', 0, {z: 21}], ['3.96%', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'location-swap': {
    hook: 'Pay the gap for each ounce.',
    draw: ({q, chain}) => [chain([['1,941.50\n− 1,940', 'info', 0, {z: 21}], ['× 40,000', 'gray', 0, {z: 21}], ['60,000', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'gold-swap-bid': {
    hook: 'Gold goes in, dollars come out.',
    draw: (p) => p.rows([['dealer gives', 'gold', 'good'], ['dealer gets', 'US dollars', 'good']], {m: 0}),
  },
};

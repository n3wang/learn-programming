import {t, box} from '../kit.js';

export default {
  'etn-credit': {
    hook: 'N is a Note: a bank promise.',
    draw: (p) => p.rows([['ETC', 'gold in a vault', 'info'], ['ETN', 'a bank promise', 'good', 'b']], {m: 0}),
  },
  'portfolio-vol': {
    hook: 'Two together, less than 20.',
    draw: ({q, chain}) => [chain([['20%, 20%, ρ = 0', 'info', 0, {z: 21}], ['20 / √2', 'gray', 0, {z: 21}], ['14.1%', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'late-cycle': {
    hook: 'Full steam: goods up, shares down.',
    draw: ({rows}) => [t(320, 32, 'the economy is at the limit', {b: 1, z: 19, w: 600}), rows([['commodities', 'go up', 'good'], ['shares', 'go down', 'good']], {heads: ['', ''], m: 0})],
  },
  'real-return': {
    hook: 'Prices ran faster than you.',
    draw: ({q, chain}) => [chain([['1.04 / 1.06', 'info', 0, {z: 21}], ['− 1', 'gray', 0, {z: 21}], ['−1.9%', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'investor-horizon': {
    hook: 'Fast fund, bank, pension.',
    draw: ({steps}) => steps(['hedge funds', 'private bank', 'pension funds']),
  },
  'gsci-energy': {
    hook: 'Big in the world, big in the index.',
    draw: ({q, chain}) => [chain([['world production\nvalue', 'info', 0, {z: 21}], ['energy is\nthe most', 'good', 1, {z: 21}], ['most of\nthe GSCI', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'total-return': {
    hook: 'Total: with the interest too.',
    draw: (p) => p.rows([['spot', 'price', 'info', ''], ['excess', 'price + roll', 'info', ''], ['total', 'price + roll + interest', 'good', 'l']], {m: 0}),
  },
  'roll-yield-gold': {
    hook: 'What you got minus what gold did.',
    draw: ({q, chain}) => [chain([['57', 'info', 0, {z: 21}], ['− 60', 'gray', 0, {z: 21}], ['−3', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'roll-no-profit': {
    hook: 'Swap one coin for a coin of the same worth.',
    draw: ({rows, q}) => [rows([['sell the old', 'at its price', 'good'], ['buy the new', 'at its price', 'good']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'gain: 0', 'good', {z: 20}))],
  },
  'basis-minus-roll': {
    hook: 'Add them with the signs.',
    draw: ({q, chain}) => [chain([['+0.80', 'info', 0, {z: 21}], ['− 2.30', 'gray', 0, {z: 21}], ['−1.50', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'trs-index': {
    hook: '2% of 50 million.',
    draw: ({q, chain}) => [chain([['1,020 / 1,000\n− 1 = 2%', 'info', 0, {z: 21}], ['× 50 m', 'gray', 0, {z: 21}], ['1,000,000', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'etc-fee': {
    hook: 'A little gold less each day.',
    draw: ({rows, q}) => [rows([['day 1', '0.1000 oz', 'info'], ['day 365', '0.0996 oz', 'good']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'that is the fee', 'good', {z: 20}))],
  },
  'leveraged-etf': {
    hook: 'Two times three, less a crumb.',
    draw: ({q, chain}) => [chain([['40', 'info', 0, {z: 21}], ['× (1 + 6%\n− 0.01%)', 'gray', 0, {z: 21}], ['42.396', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'leveraged-decay': {
    hook: 'Down 20, up 20: not back home.',
    draw: ({q, chain}) => [chain([['100', 'info', 0, {z: 21}], ['− 20% = 80', 'gray', 0, {z: 21}], ['+ 20%', 'gray', 0, {z: 21}], ['96', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'issuer-risk': {
    hook: 'Metal, promise with cover, bare promise.',
    draw: ({steps}) => steps(['metal in a vault', 'ETF with cover', 'ETN, no cover']),
  },
  'zcb-cost': {
    hook: 'What grows to 100,000?',
    draw: ({q, chain}) => [chain([['100,000', 'info', 0, {z: 21}], ['/ 1.04⁵', 'gray', 0, {z: 21}], ['82,193', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'participation-eighty': {
    hook: 'Money for 80% of the call.',
    draw: ({q, chain}) => [chain([['20,000', 'info', 0, {z: 21}], ['/ 25,000', 'gray', 0, {z: 21}], ['80%', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'higher-rates-note': {
    hook: 'Cheap bond, more left for the call.',
    draw: ({q, chain}) => [chain([['rates up', 'info', 0, {z: 21}], ['bond cheaper', 'good', 1, {z: 21}], ['more for\nthe option', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'reverse-convertible': {
    hook: 'You keep the coupon, not the fall.',
    draw: ({q, chain}) => [chain([['70%', 'info', 0, {z: 21}], ['+ 8%', 'gray', 0, {z: 21}], ['78%', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'outperformance': {
    hook: 'Three times the gap.',
    draw: ({q, chain}) => [chain([['1.10 − 1.05', 'info', 0, {z: 21}], ['+ 100% + 3 × 5%', 'gray', 0, {z: 21}], ['115%', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'note-protection': {
    hook: 'Safe, half safe, not safe.',
    draw: ({steps}) => steps(['protected note', 'reverse\nconvertible', 'ETN']),
  },
  'index-generations': {
    hook: 'Sit, tune, choose.',
    draw: ({steps}) => steps(['passive beta', 'enhanced beta', 'active alpha']),
  },
  'etc-creation': {
    hook: 'Cash, gold, vault, paper, market.',
    draw: ({steps}) => steps(['AP pays', 'buy gold', 'to the vault', 'new papers', 'AP sells them']),
  },
  'futures-not-goods': {
    hook: 'You do not want a cow at home.',
    draw: (p) => p.rows([['real goods', 'store, ship, insure', 'bad'], ['futures', 'only paper', 'good']], {m: 0}),
  },
  'contango-lag': {
    hook: 'Buy high, slide down, again.',
    draw: (p) => p.rows([['spot', '100 → 110', 'info'], ['rolled futures', '100 → 105', 'good']], {m: 0}),
  },
  'trs-notional': {
    hook: 'It must grow like the real thing.',
    draw: ({q, chain}) => [chain([['index + 2%', 'info', 0, {z: 21}], ['notional + 2%', 'good', 1, {z: 21}], ['like holding it', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'basket-long-corr': {
    hook: 'All up together: the basket jumps.',
    draw: (p) => p.rows([['move apart', 'small basket move', 'info'], ['move together', 'big move: good for you', 'good']], {m: 0}),
  },
  'etn-vs-etc': {
    hook: 'Gold in the vault, or a promise.',
    draw: (p) => p.rows([['ETC', 'gold is there', 'info'], ['ETN', 'the bank may fail', 'good']], {m: 0}),
  },
  'long-dated-cheap': {
    hook: 'Far away is calm.',
    draw: (p) => p.rows([['1 month', 'volatility 40%', 'info'], ['5 years', 'volatility 20%', 'good']], {m: 0}),
  },
};

import {box} from '../kit.js';

export default {
  'coking-coal': {
    hook: 'Coke for iron.',
    draw: (p) => p.rows([['thermal coal', 'power plant', 'info'], ['metallurgical coal', 'coke oven', 'good']], {m: 0}),
  },
  'lignite-local': {
    hook: 'Wet and weak: burn it at home.',
    draw: ({rows, q}) => [rows([['energy', 'low', 'good'], ['water', 'high', 'good']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'too dear to ship', 'good', {z: 20}))],
  },
  'rp-forty': {
    hook: 'What you have by what you use.',
    draw: ({q, chain}) => [chain([['1,000 Mt', 'info', 0, {z: 21}], ['/ 25 a year', 'gray', 0, {z: 21}], ['40 years', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'gas-coal-switch': {
    hook: 'Gas is dear? Burn coal.',
    draw: ({q, chain}) => [chain([['gas up', 'info', 0, {z: 21}], ['plants switch', 'good', 1, {z: 21}], ['more coal', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'coal-ranks': {
    hook: 'Old and hard burns best.',
    draw: ({steps}) => steps(['anthracite', 'bituminous', 'sub-bituminous', 'lignite']),
  },
  'producer-swap-loss': {
    hook: 'Got 60, gave 65.',
    draw: ({q, chain}) => [chain([['60 − 65', 'info', 0, {z: 21}], ['× 5,000 t', 'gray', 0, {z: 21}], ['−25,000', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'newc-pacific': {
    hook: 'Newcastle, Australia: the Pacific.',
    draw: (p) => p.rows([['Europe', 'API2', 'info'], ['Pacific', 'NEWC', 'good']], {m: 0}),
  },
  'covered-call-coal': {
    hook: '55 is the roof, plus 2.',
    draw: ({q, chain}) => [chain([['price 70', 'info', 0, {z: 21}], ['sold at 55', 'gray', 0, {z: 21}], ['+ 2', 'gray', 0, {z: 21}], ['57', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'receiver-swaption': {
    hook: 'A floor, and an open sky.',
    draw: (p) => p.rows([['swap', 'floor, but no upside', 'info'], ['swaption', 'floor and upside', 'good']], {m: 0}),
  },
  'volatility-rank': {
    hook: 'Coal is calm, gas is wild.',
    draw: ({steps}) => steps(['NEWC', 'API2', 'crude oil', 'US gas']),
  },
  'iron-62': {
    hook: 'Sixty-two is the rule.',
    draw: ({q, chain}) => [chain([['benchmark iron ore', 'info', 0, {z: 21}], ['62% Fe', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'cfr-risk': {
    hook: 'Seller pays the ship, you carry the risk.',
    draw: (p) => p.rows([['seller pays', 'the freight', 'info'], ['risk moves to you', 'when it is on the ship', 'good']], {m: 0}),
  },
  'time-charter-day': {
    hook: 'Rent a ship like a car: per day.',
    draw: (p) => p.rows([['voyage', 'USD per tonne', 'info'], ['time charter', 'USD per day', 'good']], {m: 0}),
  },
  'capesize-canals': {
    hook: 'Too big: go round the Cape.',
    draw: (p) => p.rows([['Panamax', 'fits the canal', 'info'], ['Capesize', 'goes round', 'good', 'b']], {m: 0}),
  },
  'bulk-ship-sizes': {
    hook: 'Handy, Supra, Pana, Cape, Vale.',
    draw: ({steps}) => steps(['Handysize', 'Supramax', 'Panamax', 'Capesize', 'Valemax']),
  },
  'route-multiplier': {
    hook: 'Points by dollars.',
    draw: ({q, chain}) => [chain([['250 points', 'info', 0, {z: 21}], ['/ 20,000', 'gray', 0, {z: 21}], ['0.0125', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'index-ten': {
    hook: 'Dollars times multiplier.',
    draw: ({q, chain}) => [chain([['+ 500', 'info', 0, {z: 21}], ['× 0.02', 'gray', 0, {z: 21}], ['+ 10', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'worldscale-150': {
    hook: '150% of the flat rate.',
    draw: ({q, chain}) => [chain([['12.00', 'info', 0, {z: 21}], ['× 150%', 'gray', 0, {z: 21}], ['18.00', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'owner-ffa': {
    hook: 'Fear low prices? Sell now.',
    draw: (p) => p.rows([['fears', 'a low rate', 'good'], ['so', 'sells, gets a fixed rate', 'good']], {m: 0}),
  },
  'target-payout-loss': {
    hook: '1000 below, 30 days, times two.',
    draw: ({q, chain}) => [chain([['10,000\n− 9,000', 'info', 0, {z: 21}], ['× 30 days', 'gray', 0, {z: 21}], ['× 2', 'gray', 0, {z: 21}], ['pays\n60,000', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'baltic-steps': {
    hook: 'Ask, average, multiply, add.',
    draw: ({steps}) => steps(['brokers send rates', 'average', '× multiplier', 'add up']),
  },
  'steel-steps': {
    hook: 'Mine, ship, coke, iron, steel.',
    draw: ({steps}) => steps(['mine ore, coal', 'ship', 'coke oven', 'blast furnace', 'steel']),
  },
  'charter-per-tonne': {
    hook: 'Days, hire, fuel, tonnes.',
    draw: ({steps}) => steps(['days', '× hire', '+ fuel, port', '/ tonnes']),
  },
  'tanker-sizes': {
    hook: 'Product, Afra, Suez, very, ultra.',
    draw: ({steps}) => steps(['product', 'Aframax', 'Suezmax', 'VLCC', 'ULCC']),
  },
  'bulk-steel': {
    hook: 'Coal + ore + ship = steel.',
    draw: ({q, chain}) => [chain([['coal, iron ore', 'info', 0, {z: 21}], ['ships', 'gray', 0, {z: 21}], ['steel', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'api-two': {
    hook: 'Many published prices, one average.',
    draw: (p) => p.rows([['A', 'All', 'good'], ['P', 'Publications', 'good'], ['I', 'Index', 'good']], {m: 0}),
  },
  'coal-illiquid': {
    hook: 'Few papers for a big pile.',
    draw: (p) => p.rows([['real coal', '486 bn', 'info'], ['derivatives', '100 bn: few trades', 'good']], {m: 0}),
  },
  'gar-higher': {
    hook: 'Gross is greater.',
    draw: (p) => p.rows([['NAR', 'without the heat\nof the steam', 'info', ''], ['GAR', 'all of the heat: higher', 'good', 'l']], {m: 0}),
  },
  'vc-ffa-pays': {
    hook: 'Fixed 11, market 10.40.',
    draw: ({q, chain}) => [chain([['10.40 − 11.00', 'info', 0, {z: 21}], ['× 10,000 t', 'gray', 0, {z: 21}], ['pays 6,000', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'better-strike': {
    hook: 'Nothing is free: you gave two things.',
    draw: ({q, chain}) => [chain([['better price', 'info', 0, {z: 21}], ['sold 2 puts', 'bad', 1, {z: 21}], ['limited gain', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
};

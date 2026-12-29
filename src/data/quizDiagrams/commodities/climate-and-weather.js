import {box} from '../kit.js';

export default {
  'weather-climate': {
    hook: 'Weather: today\'s shirt. Climate: your closet.',
    draw: (p) => p.rows([['weather', 'days, here', 'good'], ['climate', 'many years', 'good']], {m: 0}),
  },
  'nitrous-gwp': {
    hook: 'Tonnes times GWP.',
    draw: ({q, chain}) => [chain([['5 t', 'info', 0, {z: 21}], ['× 298', 'gray', 0, {z: 21}], ['1,490 t', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'permafrost-loop': {
    hook: 'Warm makes more warm.',
    draw: ({q, chain}) => [chain([['warm', 'info', 0, {z: 21}], ['ice melts', 'bad', 1, {z: 21}], ['methane\nout', 'bad', 1, {z: 21}], ['more warm', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'energy-largest': {
    hook: 'Most of it comes from energy.',
    draw: (p) => p.rows([['farms, forests', 'less', 'info', ''], ['industry', 'less', 'info', ''], ['energy', 'the most', 'good', 'l']], {m: 0}),
  },
  'gwp-rank': {
    hook: 'CO₂ is 1, SF₆ is a giant.',
    draw: ({steps}) => steps(['CO₂', 'methane', 'N₂O', 'SF₆']),
  },
  'cdm-cer': {
    hook: 'Clean project, clean credit.',
    draw: (p) => p.rows([['JI', 'ERU', 'info'], ['CDM', 'CER', 'good', 'b']], {m: 0}),
  },
  'ji-transfer': {
    hook: 'From my pocket to yours.',
    draw: ({q, chain}) => [chain([['country A, cap', 'info', 0, {z: 21}], ['moves units', 'good', 1, {z: 21}], ['country B, cap', 'info', 0, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'the total is the same', 'good', {z: 21}))],
  },
  'gas-to-eua': {
    hook: 'Dear gas, more coal, more permits.',
    draw: ({q, chain}) => [chain([['gas up', 'info', 0, {z: 21}], ['more coal', 'good', 1, {z: 21}], ['more CO₂', 'good', 1, {z: 21}], ['EUA up', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'fuel-switch': {
    hook: 'Price gap by CO₂ gap.',
    draw: ({rows, q}) => [rows([['48 − 30', '18', 'good'], ['0.91 − 0.37', '0.54', 'good']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, '18 / 0.54 = 33.33', 'good', {z: 20}))],
  },
  'climate-years': {
    hook: '1988, 1992, 1997, 2015.',
    draw: ({steps}) => steps(['IPCC', 'Rio', 'Kyoto', 'Paris']),
  },
  'abate-sell': {
    hook: 'Clean for 22, sell for 30.',
    draw: ({rows, q}) => [rows([['clean it', 'costs 22', 'good'], ['permit', 'worth 30', 'info']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'clean, and sell the rest', 'good', {z: 20}))],
  },
  'short-eua': {
    hook: 'Pay the fine, and still owe.',
    draw: ({q, chain}) => [chain([['120 − 100 =\n20 thousand', 'info', 0, {z: 21}], ['fine: × €100', 'bad', 1, {z: 21}], ['and still owes\n20 thousand', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'euaa-aircraft': {
    hook: 'The extra A is for aircraft.',
    draw: (p) => p.rows([['EUA', 'everybody', 'info'], ['EUAA', 'only airlines', 'good']], {m: 0}),
  },
  'stability-reserve': {
    hook: 'Too much water? Close the tap.',
    draw: ({q, chain}) => [chain([['more than 833 m', 'info', 0, {z: 21}], ['fewer in the auctions', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'eua-year': {
    hook: 'Emit, get, check, give.',
    draw: ({steps}) => steps(['emit all year', 'Feb: free ones', 'March: check', 'April: give back']),
  },
  'eua-forward': {
    hook: 'Spot plus the interest.',
    draw: ({q, chain}) => [chain([['80', 'info', 0, {z: 21}], ['× (1 + 3%\n× 365/360)', 'gray', 0, {z: 21}], ['82.43', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'eua-arbitrage': {
    hook: 'Too dear later? Sell later, buy now.',
    draw: (p) => p.rows([['today', 'buy, with a loan', 'good'], ['later', 'sell', 'good']], {m: 0}),
  },
  'repo-proceeds': {
    hook: 'Take the interest off.',
    draw: ({q, chain}) => [chain([['10,000,000', 'info', 0, {z: 21}], ['/ 1.04056', 'gray', 0, {z: 21}], ['9,610,000', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'swap-fixed-loss': {
    hook: 'Paid 14, got 12.50.',
    draw: ({q, chain}) => [chain([['12.50 − 14', 'info', 0, {z: 21}], ['× 25,000', 'gray', 0, {z: 21}], ['−37,500', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'repo-steps': {
    hook: 'Price, discount, sell, buy back.',
    draw: ({steps}) => steps(['price the buy-back', 'discount it', 'sell, get cash', 'buy back']),
  },
  'ets-phases': {
    hook: 'Try, Kyoto, one cap, faster.',
    draw: ({steps}) => steps(['trial', 'Kyoto, planes', 'one EU cap', 'faster cut']),
  },
  'hdd-days': {
    hook: 'Colder day, more heating.',
    draw: ({steps}) => steps(['40 °F', '50 °F', '60 °F', '70 °F']),
  },
  'gas-chain': {
    hook: 'Gas, coal, CO₂, permits, power.',
    draw: ({steps}) => steps(['gas dearer', 'switch to coal', 'more CO₂', 'EUA up', 'power up']),
  },
  'one-eua': {
    hook: 'One paper, one tonne.',
    draw: ({q, chain}) => [chain([['1 EUA', 'info', 0, {z: 21}], ['1 t CO₂e', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'cap-fixed': {
    hook: 'The cap is fixed, the price moves.',
    draw: (p) => p.rows([['quantity', 'set by the regulator', 'good'], ['price', 'set by the market', 'info']], {m: 0}),
  },
  'carbon-coal': {
    hook: 'Carbon up, coal down.',
    draw: ({q, chain}) => [chain([['permits dear', 'info', 0, {z: 21}], ['less coal used', 'bad', 1, {z: 21}], ['coal cheaper', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'ice-cream-hedge': {
    hook: 'Cool summer: few cooling days.',
    draw: ({rows, q}) => [rows([['fears', 'a low CDD', 'good'], ['pays when low', 'a put', 'good']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'CDD put', 'good', {z: 20}))],
  },
  'heating-hedge': {
    hook: 'Mild winter: few heating days.',
    draw: ({rows, q}) => [rows([['fears', 'a low HDD', 'good'], ['pays when low', 'a put', 'good']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'HDD put', 'good', {z: 20}))],
  },
  'weather-insurance': {
    hook: 'A thermometer, or a claim form.',
    draw: (p) => p.rows([['insurance', 'show your loss', 'info'], ['weather derivative', 'only the index counts', 'good']], {m: 0}),
  },
};

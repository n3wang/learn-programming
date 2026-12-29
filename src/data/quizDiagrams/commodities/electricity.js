import {box} from '../kit.js';

export default {
  'bulbs-kwh': {
    hook: 'Watts, times hours, by 1000.',
    draw: ({q, chain}) => [chain([['20 × 50 W', 'info', 0, {z: 21}], ['× 3 h', 'gray', 0, {z: 21}], ['3 kWh', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'ccgt-output': {
    hook: 'Not half comes out.',
    draw: ({q, chain}) => [chain([['1,000 MWh gas', 'info', 0, {z: 21}], ['× 48%', 'gray', 0, {z: 21}], ['480 MWh', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'pool-clearing': {
    hook: 'The last one you need sets the price.',
    draw: ({q, cells}) => [cells(['50', '58', '66', '90'], {y: 55, h: 64, hit: [2], idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, '500 MW needs three of 200', 'good', {z: 21}))],
  },
  'ocgt-peaks': {
    hook: 'Open cycle: quick on, quick off.',
    draw: (p) => p.rows([['nuclear', 'days to start', 'info'], ['OCGT', 'minutes', 'good', 'b']], {m: 0}),
  },
  'power-chain': {
    hook: 'Make, far, near, bill, you.',
    draw: ({steps}) => steps(['generation', 'transmission', 'distribution', 'supply', 'end user']),
  },
  'reserve-margin': {
    hook: 'The extra by the capacity.',
    draw: ({q, chain}) => [chain([['60 − 52 = 8', 'info', 0, {z: 21}], ['/ 60', 'gray', 0, {z: 21}], ['13.3%', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'negative-power': {
    hook: 'Too much wind, and plants that cannot stop.',
    draw: ({q, chain}) => [chain([['low demand', 'info', 0, {z: 21}], ['much wind', 'gray', 0, {z: 21}], ['plants\ncannot stop', 'warn', 1, {z: 21}], ['price < 0', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'spark-spread': {
    hook: 'Power minus gas by efficiency.',
    draw: ({q, chain}) => [chain([['60', 'info', 0, {z: 21}], ['− 25 / 0.5', 'gray', 0, {z: 21}], ['10', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'clean-spark': {
    hook: 'Take off the carbon too.',
    draw: ({q, chain}) => [chain([['10', 'info', 0, {z: 21}], ['− 80 × 0.42', 'gray', 0, {z: 21}], ['−23.6', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'market-heat-rate': {
    hook: 'Power by gas.',
    draw: ({q, chain}) => [chain([['50', 'info', 0, {z: 21}], ['/ 4', 'gray', 0, {z: 21}], ['12.5', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'efficiency-rank': {
    hook: 'Gas twice, atom, coal.',
    draw: ({steps}) => steps(['combined-cycle\ngas', 'nuclear', 'coal']),
  },
  'winter-peak-mwh': {
    hook: 'Power times all the hours.',
    draw: ({q, chain}) => [chain([['15 MW', 'info', 0, {z: 21}], ['× 12 × 5 × 26', 'gray', 0, {z: 21}], ['23,400', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'contract-value': {
    hook: 'Energy times price.',
    draw: ({q, chain}) => [chain([['23,400', 'info', 0, {z: 21}], ['× 50', 'gray', 0, {z: 21}], ['1,170,000', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'merit-order-gas': {
    hook: 'The last one you call sets it.',
    draw: ({q, chain}) => [chain([['demand 700 MW', 'info', 0, {z: 21}], ['nuclear, wind …', 'gray', 0, {z: 21}], ['gas: 110', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'no-cash-carry': {
    hook: 'You cannot put lightning in a box.',
    draw: ({rows, q}) => [rows([['gold', 'buy, keep, deliver', 'info'], ['power', 'cannot be kept', 'bad']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'no cash-and-carry', 'good', {z: 20}))],
  },
  'ftr-pays': {
    hook: 'The gap times the MWh.',
    draw: ({q, chain}) => [chain([['31 − 22', 'info', 0, {z: 21}], ['× 50', 'gray', 0, {z: 21}], ['$450', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'baseload-swap': {
    hook: '4 up, 20 MW, all day, 30 days.',
    draw: ({q, chain}) => [chain([['52 − 48', 'info', 0, {z: 21}], ['× 20 × 24 × 30', 'gray', 0, {z: 21}], ['+57,600', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'cfd-strike': {
    hook: 'Above the strike, you give it back.',
    draw: ({q, chain}) => [chain([['79.23', 'info', 0, {z: 21}], ['− 92.00', 'gray', 0, {z: 21}], ['−12.77', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'heat-rate-call': {
    hook: 'Power, minus gas at 7.5, minus 2.',
    draw: ({q, chain}) => [chain([['36', 'info', 0, {z: 21}], ['− 7.5 × 4', 'gray', 0, {z: 21}], ['− 2', 'gray', 0, {z: 21}], ['4.00', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'france-germany': {
    hook: 'Gap, minus the road, times MWh.',
    draw: ({q, chain}) => [chain([['53 − 48 − 2.50', 'info', 0, {z: 21}], ['× 50 × 24', 'gray', 0, {z: 21}], ['3,000', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'daily-strip': {
    hook: 'Thirty small tickets, not one.',
    draw: (p) => p.rows([['monthly', '1 chance', 'info'], ['daily', 'a chance each day', 'good']], {m: 0}),
  },
  'put-swaption-rank': {
    hook: 'Higher price, more money.',
    draw: ({steps}) => steps(['price 60 → 65', 'price 50 → 55', 'price 45 → 45', 'price 30 → 15']),
  },
  'merit-order-rank': {
    hook: 'Cheap first, diesel last.',
    draw: ({steps}) => steps(['nuclear', 'renewable', 'gas', 'coal', 'diesel']),
  },
  'gb-trading': {
    hook: 'Months, day, hours, stop, fix.',
    draw: ({steps}) => steps(['forward hedges', 'day-ahead', 'intraday', 'gate closure', 'balancing']),
  },
  'mw-mwh': {
    hook: 'Speed, or distance.',
    draw: (p) => p.rows([['MW', 'power: how fast', 'good'], ['MWh', 'energy: how much', 'good']], {m: 0}),
  },
  'pool-one-price': {
    hook: 'One price for all.',
    draw: (p) => p.rows([['asked 50', 'gets 66', 'good'], ['asked 58', 'gets 66', 'good'], ['asked 66', 'gets 66', 'good']], {m: 0}),
  },
  'marginal-plant': {
    hook: 'The last plant sets the price.',
    draw: ({q, chain}) => [chain([['cheap ones\nfirst', 'info', 0, {z: 21}], ['…', 'gray', 0, {z: 21}], ['last one needed:\nits cost', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'clean-dark': {
    hook: 'Coal by efficiency, and the carbon.',
    draw: ({rows, q}) => [rows([['10 / 0.36', '27.78', 'good'], ['50 × 0.85', '42.50', 'good']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, '60 − both = −10.28', 'good', {z: 20}))],
  },
  'congestion-revenue': {
    hook: 'In minus out.',
    draw: ({q, chain}) => [chain([['2,000', 'info', 0, {z: 21}], ['− 1,600', 'gray', 0, {z: 21}], ['400', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'heat-call-plant': {
    hook: 'Like a gas plant: run only if it pays.',
    draw: ({rows, q}) => [rows([['power > gas cost', 'run, earn', 'good'], ['power < gas cost', 'off, zero', 'info']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'a call on the spark spread', 'good', {z: 20}))],
  },
};

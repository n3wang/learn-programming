import {box} from '../kit.js';

export default {
  'crude-type': {
    hook: 'Heavy is low API, sour is high sulfur.',
    draw: (p) => p.rows([['API 22', 'heavy / medium', 'good'], ['sulfur 1.8%', 'sour', 'good']], {m: 0}),
  },
  'refinery-gain': {
    hook: 'Same weight, more room: like popcorn.',
    draw: (p) => p.rows([['weight', 'the same', 'info'], ['space', '42 → 45 gallons', 'good']], {m: 0}),
  },
  'gasoline-revenue': {
    hook: 'Price by factor, times 40%.',
    draw: ({q, chain}) => [chain([['600', 'info', 0, {z: 21}], ['/ 8.35', 'gray', 0, {z: 21}], ['× 40%', 'gray', 0, {z: 21}], ['28.74', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'crack-321': {
    hook: 'Two gas, one oil, minus three crude, by three.',
    draw: ({rows, q}) => [rows([['2 × 2.20 × 42', '184.80', 'good'], ['1 × 2.40 × 42', '100.80', 'good'], ['3 × 70', '− 210', 'info']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, '75.60 / 3 = 25.20', 'good', {z: 20}))],
  },
  'distillation-cuts': {
    hook: 'Light goes up first.',
    draw: ({steps}) => steps(['LPG', 'gasoline', 'kerosene', 'gas oil', 'residue']),
  },
  'rp-fifty': {
    hook: 'What you have by what you use.',
    draw: ({q, chain}) => [chain([['300 bn', 'info', 0, {z: 21}], ['/ 6 bn a year', 'gray', 0, {z: 21}], ['50 years', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'curve-front': {
    hook: 'The near end feels the tanks.',
    draw: (p) => p.rows([['0–18 months', 'feels the stocks', 'good', 'l'], ['many years', 'hardly moves', 'info', '']], {m: 0}),
  },
  'wti-cushing': {
    hook: 'No sea at Cushing.',
    draw: (p) => p.rows([['Brent', 'by the sea: ships', 'info'], ['WTI', 'on land: tanks and pipes', 'good']], {m: 0}),
  },
  'pricing-days': {
    hook: 'A fifth each day.',
    draw: ({q, chain}) => [chain([['750,000', 'info', 0, {z: 21}], ['/ 5 days', 'gray', 0, {z: 21}], ['150,000', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'crude-value': {
    hook: 'Light and sweet wins.',
    draw: ({steps}) => steps(['light sweet', 'medium sweet', 'medium sour', 'heavy sour']),
  },
  'cfd-dated': {
    hook: 'Forward plus the CFD.',
    draw: ({q, chain}) => [chain([['82.40', 'info', 0, {z: 21}], ['− 0.85', 'gray', 0, {z: 21}], ['81.55', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'cfd-profit': {
    hook: 'Up 35 cents, times 100,000.',
    draw: ({q, chain}) => [chain([['0.95 − 0.60', 'info', 0, {z: 21}], ['× 100,000', 'gray', 0, {z: 21}], ['+35,000', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'efp-cost': {
    hook: 'Your futures price plus the extra.',
    draw: ({q, chain}) => [chain([['70.00', 'info', 0, {z: 21}], ['+ 0.25', 'gray', 0, {z: 21}], ['70.25', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'nymex-roll': {
    hook: 'Two parts of the first gap, one of the second.',
    draw: ({rows, q}) => [rows([['(70.00 − 70.45) × 2/3', '−0.30', 'good'], ['(70.00 − 70.75) × 1/3', '−0.25', 'good']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, '−0.55', 'good', {z: 20}))],
  },
  'wti-negative': {
    hook: 'Full tanks: pay to throw it away.',
    draw: (p) => p.rows([['Brent', 'ships can take it', 'info'], ['WTI', 'tanks are full:\npay to get out', 'good']], {m: 0}),
  },
  'basis-sale': {
    hook: 'Futures plus basis.',
    draw: ({q, chain}) => [chain([['75.20', 'info', 0, {z: 21}], ['− 1.10', 'gray', 0, {z: 21}], ['74.10', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'beta-contracts': {
    hook: 'Barrels, times beta, by 1000.',
    draw: ({q, chain}) => [chain([['2,000\n× 7.45', 'info', 0, {z: 21}], ['× 0.9', 'gray', 0, {z: 21}], ['/ 1,000', 'gray', 0, {z: 21}], ['13', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'margin-swap': {
    hook: 'Fixed 9, market 7.50.',
    draw: ({q, chain}) => [chain([['9.00 − 7.50', 'info', 0, {z: 21}], ['× 200,000', 'gray', 0, {z: 21}], ['+300,000', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'calendar-put': {
    hook: '15 below the strike: the writer pays.',
    draw: ({rows, q}) => [rows([['Jan − Jun', '−25', 'info'], ['strike', '−10', 'info']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'writer pays 15', 'bad', {z: 20}))],
  },
  'gasoil-plus-diff': {
    hook: 'Gas oil plus the jet gap.',
    draw: ({q, chain}) => [chain([['600', 'info', 0, {z: 21}], ['+ 40', 'gray', 0, {z: 21}], ['640', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'airline-layers': {
    hook: 'Far: crude. Near: jet.',
    draw: ({steps}) => steps(['crude: 3–4 years', 'gas oil: 2 years', 'jet swap: 1 year', 'local jet: 6 months']),
  },
  'brent-instruments': {
    hook: 'Dated, CFD, forward, futures.',
    draw: ({steps}) => steps(['Dated Brent', 'CFD', 'forward', 'futures']),
  },
  'negative-steps': {
    hook: 'No demand, full tanks, stuck, pay.',
    draw: ({steps}) => steps(['demand falls', 'tanks are full', 'longs are stuck', 'they pay to sell']),
  },
  'crude-demand': {
    hook: 'Nobody drinks crude, only refineries.',
    draw: ({q, chain}) => [chain([['crude', 'info', 0, {z: 21}], ['refinery', 'good', 1, {z: 21}], ['you', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'simple-refinery': {
    hook: 'A simple pot needs easy food.',
    draw: (p) => p.rows([['light sweet', 'easy', 'good', 'l'], ['heavy sour', 'needs a complex plant', 'bad', '']], {m: 0}),
  },
  'bfoet': {
    hook: 'Be Fast Or Else Toast.',
    draw: (p) => p.rows([['B, F, O', 'Brent, Forties, Oseberg', 'good'], ['E, T', 'Ekofisk, Troll', 'good']], {m: 0}),
  },
  'efp-swap': {
    hook: 'Oil for paper.',
    draw: ({q, chain}) => [chain([['real oil', 'info', 0, {z: 21}], ['EFP: swap,\n+ a gap', 'good', 1, {z: 21}], ['futures', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'gasoil-crack': {
    hook: 'Product minus crude.',
    draw: ({q, chain}) => [chain([['95', 'info', 0, {z: 21}], ['− 80', 'gray', 0, {z: 21}], ['15', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'proxy-crude': {
    hook: 'No jet market? Take the big cousin.',
    draw: (p) => p.rows([['jet futures', 'hardly any trade', 'bad'], ['crude futures', 'a lot, but basis risk', 'good']], {m: 0}),
  },
};

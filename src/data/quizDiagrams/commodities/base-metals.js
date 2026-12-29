import {t, box} from '../kit.js';

export default {
  'copper-forty': {
    hook: 'Always forty years, always new.',
    draw: ({q, chain}) => [chain([['price up,\nbetter tools', 'info', 0, {z: 21}], ['more rock pays', 'good', 1, {z: 21}], ['more reserves', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'copper-grades': {
    hook: 'Each step is purer.',
    draw: (p) => p.rows([['concentrate', '20–40%', 'good'], ['matte', '50–70%', 'good'], ['blister', '98.5–99.5%', 'good'], ['cathode', '99.99%', 'good']], {m: 0}),
  },
  'bauxite-four': {
    hook: 'Four of rock, two of powder, one of metal.',
    draw: ({q, chain}) => [chain([['20,000 t\nbauxite', 'good', 1, {z: 21}], ['10,000 t\nalumina', 'gray', 0, {z: 21}], ['5,000 t\naluminium', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'smelter-power': {
    hook: 'Aluminium is frozen electricity.',
    draw: ({q, chain}) => [chain([['alumina', 'info', 0, {z: 21}], ['a lot of power', 'good', 1, {z: 21}], ['aluminium', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'copper-chain': {
    hook: 'Mine, concentrate, smelt, refine, shape.',
    draw: ({steps}) => steps(['mine', 'concentrate', 'smelt', 'refine', 'rod, tube, sheet']),
  },
  'copper-lot': {
    hook: 'LME copper: 25 on a truck.',
    draw: ({q, chain}) => [chain([['1 lot', 'info', 0, {z: 21}], ['25 t', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'lme-profit': {
    hook: 'LME pays at the end, not each day.',
    draw: (p) => p.rows([['usual futures', 'cash every day', 'info'], ['LME forward', 'when it closes\nor matures', 'good']], {m: 0}),
  },
  'seller-chooses': {
    hook: 'Who gives the metal, picks the metal.',
    draw: (p) => p.rows([['seller', 'picks place and brand', 'good', 'l'], ['buyer', 'takes what comes', 'info', '']], {m: 0}),
  },
  'payable-copper': {
    hook: '8000, times 28%, times 96.5%.',
    draw: ({q, chain}) => [chain([['8,000', 'info', 0, {z: 21}], ['× 0.28', 'gray', 0, {z: 21}], ['× 0.965', 'gray', 0, {z: 21}], ['2,161.60', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'prompt-dates': {
    hook: 'Days, weeks, months.',
    draw: ({steps}) => steps(['each day', 'each Wednesday', 'third Wednesday']),
  },
  'copper-backwardation': {
    hook: 'Small store: metal now is dear.',
    draw: (p) => p.rows([['gold', 'huge store', 'info'], ['copper', 'small store, now is dear', 'good']], {m: 0}),
  },
  'dollar-copper': {
    hook: 'Weak dollar, high copper.',
    draw: (p) => p.rows([['dollar', 'goes down', 'good'], ['copper in USD', 'goes up', 'good']], {m: 0}),
  },
  'sell-forward': {
    hook: '9120 is better than 9050.',
    draw: (p) => p.rows([['sell forward now', '9,120', 'good'], ['wait', '9,050', 'bad']], {m: 0}),
  },
  'all-in-aluminium': {
    hook: 'Base, plus place, plus shape.',
    draw: ({q, chain}) => [chain([['2,400', 'info', 0, {z: 21}], ['+ 350', 'gray', 0, {z: 21}], ['+ 120', 'gray', 0, {z: 21}], ['2,870', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'metal-cycle': {
    hook: 'Good, turn, bad, better.',
    draw: ({steps}) => steps(['prosperity', 'transition', 'recession', 'recovery']),
  },
  'hedge-pays-fifty': {
    hook: 'Fixed 2500, market 2450.',
    draw: ({q, chain}) => [chain([['2,450', 'info', 0, {z: 21}], ['− 2,500', 'gray', 0, {z: 21}], ['pays 50', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'lend-prompt': {
    hook: 'Lend: give now, get back later.',
    draw: ({rows, q}) => [rows([['near', 'sell', 'good'], ['far', 'buy', 'good']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'lend', 'good', {z: 20}))],
  },
  'collar-floor': {
    hook: 'Below the floor, you still pay the floor.',
    draw: ({q, chain}) => [t(320, 38, 'floor 2,410, cap 2,600', {b: 1, z: 21, w: 600}), chain([['price 2,200', 'info', 0, {z: 21}], ['pays 2,410', 'good', 1, {z: 21}]], {y: 105, h: 80})],
  },
  'three-way-cost': {
    hook: 'The roof has a hole at 2550.',
    draw: ({q, chain}) => [t(320, 38, 'calls: + 2,450, − 2,550', {b: 1, z: 21, w: 600}), chain([['2,800', 'info', 0, {z: 21}], ['− 100 help', 'gray', 0, {z: 21}], ['2,700', 'good', 1, {z: 21}]], {y: 105, h: 80})],
  },
  'basket-cheaper': {
    hook: 'One up, one down: the basket is calm.',
    draw: ({q, chain}) => [chain([['prices differ', 'info', 0, {z: 21}], ['basket\nmoves less', 'good', 1, {z: 21}], ['cheaper', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'hedge-caps': {
    hook: 'Forward, collar, call, no cap.',
    draw: ({steps}) => steps(['forward: 2,500', 'collar: 2,600', 'call: 2,660', 'sold put: no cap']),
  },
  'basket-correlation': {
    hook: 'More together, more dear.',
    draw: ({steps}) => steps(['ρ = −1', 'ρ = 0', 'ρ = +0.5', 'ρ = +1']),
  },
  'aluminium-build': {
    hook: 'Metal, place, shape, money.',
    draw: ({steps}) => steps(['LME price', 'regional premium', 'shape premium', 'FX']),
  },
  'lme-stage': {
    hook: 'The clean metal has the price.',
    draw: ({q, chain}) => [chain([['ore', 'info', 0, {z: 21}], ['concentrate', 'gray', 0, {z: 21}], ['refined\nmetal: LME', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'tapo-average': {
    hook: 'A is for average.',
    draw: ({q, chain}) => [chain([['TAPO', 'info', 0, {z: 21}], ['month average\nof LME prices', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'metal-warrant': {
    hook: 'Metal in, paper out.',
    draw: ({q, chain}) => [chain([['metal', 'info', 0, {z: 21}], ['LME warehouse', 'good', 1, {z: 21}], ['warrant: it\nis yours', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'arc-scrap': {
    hook: 'Electric arc eats old cars.',
    draw: (p) => p.rows([['blast furnace', 'iron ore + coke', 'info', ''], ['electric arc', 'scrap', 'good', 'l']], {m: 0}),
  },
  'knockout-2932': {
    hook: 'Touch the line and the shield is gone.',
    draw: ({q, chain}) => [chain([['hedge at\n2,450', 'info', 0, {z: 21}], ['touch\n2,932', 'gray', 0, {z: 21}], ['hedge\nis gone', 'bad', 1, {z: 21}], ['pays 3,000', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'compo-swap': {
    hook: 'The rate is fixed: 1.20, not 1.25.',
    draw: (p) => p.rows([['6,000 / 1.25', 'spot rate: not used', 'bad'], ['6,000 / 1.20', '5,000', 'good']], {m: 0}),
  },
};

import {t, box} from '../kit.js';

export default {
  'ending-stocks': {
    hook: 'What was there, plus in, minus out.',
    draw: ({q, chain}) => [chain([['50 + 400 + 10', 'info', 0, {z: 21}], ['− 420', 'gray', 0, {z: 21}], ['40', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'stocks-to-use': {
    hook: 'Little in the barn, big jumps.',
    draw: ({q, chain}) => [chain([['40 / 420', 'info', 0, {z: 21}], ['9.5%', 'good', 1, {z: 21}], ['tight, wild\nprices', 'warn', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'palm-equator': {
    hook: 'Oil palms love the hot belt.',
    draw: (p) => p.rows([['near the Equator, 10°', 'grows', 'good'], ['far away', 'does not grow', 'bad']], {m: 0}),
  },
  'crush-margin': {
    hook: 'Meal plus oil minus beans.',
    draw: ({rows, q}) => [rows([['meal 350 × 0.022', '7.70', 'good'], ['oil 0.35 × 11', '3.85', 'good'], ['beans', '− 10.00', 'info']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, '1.55', 'good', {z: 20}))],
  },
  'wheat-chain': {
    hook: 'Farm, trader, mill, bread, shop.',
    draw: ({steps}) => steps(['farmer', 'merchant', 'flour mill', 'bakery', 'shop']),
  },
  'instant-robusta': {
    hook: 'Robusta: strong, cheap, instant.',
    draw: (p) => p.rows([['arabica', 'fine coffee', 'info', ''], ['robusta', 'instant coffee', 'good', 'l']], {m: 0}),
  },
  'coffee-bags': {
    hook: 'Bags times 60, by 1000.',
    draw: ({q, chain}) => [chain([['150 m bags', 'info', 0, {z: 21}], ['× 60 kg', 'gray', 0, {z: 21}], ['9.0 m tonnes', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'cocoa-grindings': {
    hook: 'Count the beans that go in the mill.',
    draw: ({q, chain}) => [chain([['beans', 'info', 0, {z: 21}], ['grindings', 'good', 1, {z: 21}], ['chocolate', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'cane-ethanol': {
    hook: 'One in: eight out, or two out.',
    draw: (p) => p.rows([['cane', '8.3', 'good'], ['corn', '1.8', 'info']], {m: 0, heads: ['1 unit of energy in','out']}),
  },
  'cocoa-steps': {
    hook: 'Ferment, dry, roast, grind, press.',
    draw: ({steps}) => steps(['ferment', 'dry', 'roast, crack', 'grind', 'press']),
  },
  'crude-soybeans': {
    hook: 'Oil up, corn takes the field, soy up.',
    draw: ({q, chain}) => [chain([['crude up', 'info', 0, {z: 21}], ['more corn\nfor fuel', 'good', 1, {z: 21}], ['less soy\nland', 'good', 1, {z: 21}], ['soy up', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'el-nino-palm': {
    hook: 'El Niño: Asia is dry.',
    draw: ({q, chain}) => [chain([['El Niño', 'info', 0, {z: 21}], ['Asia is dry', 'warn', 1, {z: 21}], ['less palm oil', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'beef-grain': {
    hook: 'A cow eats more than a pig.',
    draw: ({rows, q}) => [t(320, 32, 'grain for 1 t of meat', {b: 1, z: 19, w: 600}), rows([['beef', '8 t', 'good'], ['pork', '3 t', 'good']], {heads: ['', ''], low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, '5 more', 'good', {z: 20}))],
  },
  'arabica-spike': {
    hook: 'Fine is dear? Mix in the cheap.',
    draw: ({q, chain}) => [chain([['arabica dear', 'info', 0, {z: 21}], ['more robusta in the mix', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'el-nino-steps': {
    hook: 'Wind, water, rain, yield, price.',
    draw: ({steps}) => steps(['winds get weak', 'warm water\ngoes east', 'Asia is dry', 'less palm oil', 'price up']),
  },
  'managed-net': {
    hook: 'Long minus short.',
    draw: ({q, chain}) => [chain([['62,852', 'info', 0, {z: 21}], ['− 42,709', 'gray', 0, {z: 21}], ['long 20,143', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'producers-short': {
    hook: 'I have corn. I fear a low price.',
    draw: (p) => p.rows([['they have', 'the crop', 'good'], ['so they sell', 'futures', 'good']], {m: 0}),
  },
  'cocoa-lots': {
    hook: 'Lots times ten.',
    draw: ({q, chain}) => [chain([['24,010 lots', 'info', 0, {z: 21}], ['× 10 t', 'gray', 0, {z: 21}], ['240,100 t', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'delta-buying': {
    hook: 'The hedge itself pushes the price.',
    draw: ({q, chain}) => [chain([['bank sold\ncalls', 'info', 0, {z: 21}], ['buys\nfutures', 'good', 1, {z: 21}], ['price up', 'bad', 1, {z: 21}], ['buys more', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'corn-tick': {
    hook: '5000 bushels, a quarter cent.',
    draw: ({q, chain}) => [chain([['5,000 bu', 'info', 0, {z: 21}], ['× 0.0025', 'gray', 0, {z: 21}], ['$12.50', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'ethanol-steps': {
    hook: 'Grind, mash, ferment, distil, dry.',
    draw: ({steps}) => steps(['grind', 'water, enzymes', 'yeast', 'distil', 'take out water']),
  },
  'coffee-roasts': {
    hook: 'Light, City, Italian, French.',
    draw: ({steps}) => steps(['Light', 'City', 'Italian', 'French']),
  },
  'ethanol-energy': {
    hook: 'Cane first, by far.',
    draw: ({steps}) => steps(['sugarcane', 'sugar beet', 'corn']),
  },
  'grain-fast': {
    hook: 'Plant next spring, or dig ten years.',
    draw: (p) => p.rows([['corn', 'next season', 'good'], ['copper mine', 'many years', 'info']], {m: 0}),
  },
  'carry-over': {
    hook: 'What is left for next year.',
    draw: ({q, chain}) => [chain([['supply', 'info', 0, {z: 21}], ['− use', 'good', 1, {z: 21}], ['carry-over', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'coffee-price': {
    hook: 'The "C" price, plus a bit for taste.',
    draw: ({q, chain}) => [chain([['ICE "C"', 'info', 0, {z: 21}], ['+', 'gray', 0, {z: 21}], ['quality premium', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'spread-correlation': {
    hook: 'Both move together: no gap.',
    draw: (p) => p.rows([['move apart', 'big gap, dear option', 'info'], ['move together', 'small gap, cheap option', 'good']], {m: 0}),
  },
  'tarn-leverage': {
    hook: 'Below the strike, the loss counts double.',
    draw: ({rows}) => [t(320, 32, 'strike 2.00, price 1.70', {b: 1, z: 19, w: 600}), rows([['gap 0.30 × 2', '0.60', 'good'], ['1.70 + 0.60', '2.30', 'good']], {heads: ['', ''], m: 0})],
  },
  'cocoa-squeeze': {
    hook: 'Must buy, and nobody sells.',
    draw: ({q, chain}) => [chain([['short futures', 'info', 0, {z: 21}], ['must roll:\nbuy back', 'warn', 1, {z: 21}], ['few sellers', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
};

import {box} from '../kit.js';

export default {
  'ddp-import': {
    hook: 'The seller does it all.',
    draw: (p) => p.rows([['EXW', 'buyer does all', 'info', ''], ['DAP', 'buyer pays duty', 'info', ''], ['DDP', 'seller pays duty', 'good', 'l']], {m: 0}),
  },
  'hs-six': {
    hook: 'Six for the world, the rest at home.',
    draw: ({q, cells}) => [cells(['8', '5', '1', '7', '1', '3', '00', '00'], {y: 55, h: 64, hide: [0, 1, 2, 3, 4, 5], idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, '6 digits are the same everywhere', 'good', {z: 21}))],
  },
  'duty-shortfall': {
    hook: '4 points more.',
    draw: ({q, chain}) => [chain([['12% − 8%', 'info', 0, {z: 21}], ['× 250,000', 'gray', 0, {z: 21}], ['10,000', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'classify-steps': {
    hook: 'Facts, headings, rules, digits, ask.',
    draw: ({steps}) => steps(['facts', 'headings', 'the rules', 'national digits', 'binding ruling']),
  },
  'cif-duty': {
    hook: 'Add all, then 5%.',
    draw: ({q, chain}) => [chain([['80 + 6 + 1 =\n87 thousand', 'info', 0, {z: 21}], ['× 5%', 'gray', 0, {z: 21}], ['4,350', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'rvc': {
    hook: 'What is yours, by the price.',
    draw: ({q, chain}) => [chain([['200 − 90 = 110', 'info', 0, {z: 21}], ['/ 200', 'gray', 0, {z: 21}], ['55%: ok', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'carnet-goods': {
    hook: 'Goes out, comes home.',
    draw: (p) => p.rows([['to sell', 'no carnet', 'bad'], ['tools, trade fair', 'comes back: carnet', 'good']], {m: 0}),
  },
  'carnet-steps': {
    hook: 'Get, out, in, out, home.',
    draw: ({steps}) => steps(['chamber', 'leave home', 'enter there', 'leave there', 'home, give\nit back']),
  },
  'clearance-steps': {
    hook: 'Code, papers, file, check, pay, keep.',
    draw: ({steps}) => steps(['code, origin', 'papers', 'declaration', 'customs checks', 'pay, release', 'keep the papers']),
  },
  'customs-value-rank': {
    hook: '113.5, 108.5, 105, 100.',
    draw: ({steps}) => steps(['CIF + assist', 'CIF', 'FOB + assist', 'FOB']),
  },
  'four-parts': {
    hook: 'What, how much, from where, pay.',
    draw: (p) => p.rows([['what is it?', 'classification', 'good'], ['how much?', 'valuation', 'good'], ['from where?', 'origin', 'good'], ['pay', 'declaration', 'good']], {m: 0}),
  },
  'exw-export': {
    hook: 'A foreigner cannot file here.',
    draw: ({q, chain}) => [chain([['EXW: buyer\nclears export', 'info', 0, {z: 21}], ['must live here', 'gray', 0, {z: 21}], ['the buyer\ndoes not', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'wco': {
    hook: 'World Customs: the HS code.',
    draw: (p) => p.rows([['WTO', 'trade rules', 'info'], ['World Customs Organization', 'HS codes', 'good', 'b']], {m: 0}),
  },
  'transaction-value': {
    hook: 'The price you really paid.',
    draw: ({q, chain}) => [chain([['customs value', 'info', 0, {z: 21}], ['price paid', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'us-fob': {
    hook: 'The US leaves the ship out.',
    draw: (p) => p.rows([['EU', 'CIF: with freight', 'info', ''], ['United States', 'FOB: no freight', 'good', 'l']], {m: 0}),
  },
  'deferred-duty': {
    hook: 'A third of a year of interest.',
    draw: ({q, chain}) => [chain([['60,000 × 9%', 'info', 0, {z: 21}], ['× 4 / 12', 'gray', 0, {z: 21}], ['1,800', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'chambers-chain': {
    hook: 'Chamber to chamber, hand in hand.',
    draw: ({q, chain}) => [chain([['foreign customs', 'info', 0, {z: 21}], ['chambers of\ncommerce', 'good', 1, {z: 21}], ['ICC runs\nthe chain', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
};

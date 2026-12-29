import {box} from '../kit.js';

export default {
  'most-granular': {
    hook: 'Who fills the shop each day?',
    draw: (p) => p.rows([['finance', 'the year, all', 'info'], ['logistics', 'each shop', 'good', 'b']], {m: 0}),
  },
  'bottom-up-low': {
    hook: 'You see the old die, not the new born.',
    draw: (p) => p.rows([['old items', 'go down', 'good'], ['new items', 'not on the list yet', 'warn']], {m: 0}),
  },
  'clearance-clean': {
    hook: 'A one-time sale is not demand.',
    draw: ({q, cells}) => [cells(['100', '95', '900', '90'], {y: 55, h: 64, hide: [2], idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'take it out of the history', 'good', {z: 21}))],
  },
  'role-horizon': {
    hook: 'Truck, plant, ads, money.',
    draw: ({steps}) => steps(['logistics', 'plant', 'marketing', 'finance']),
  },
  'odd-fruits': {
    hook: 'Not more apples: odd fruits.',
    draw: (p) => p.rows([['apples, pears', 'the guess was good', 'info'], ['odd fruits', 'the extra came from here', 'good']], {m: 0}),
  },
  'one-mindset': {
    hook: 'Many views, one truth.',
    draw: (p) => p.rows([['data', 'the same', 'good', 'b'], ['assumptions', 'the same', 'good', 'b'], ['events', 'the same', 'good', 'b']], {m: 0}),
  },
  'tolerance-gap': {
    hook: '600 of 8000 is more than 5%.',
    draw: ({q, chain}) => [chain([['8,600 − 8,000', 'info', 0, {z: 21}], ['/ 8,000', 'gray', 0, {z: 21}], ['7.5%: too much', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'mindset-steps': {
    hook: 'Data, events, level, show, align.',
    draw: ({steps}) => steps(['one data source', 'share events', 'own level', 'show all', 'gaps: align']),
  },
  'one-number-fit': {
    hook: 'Small, middle, large.',
    draw: ({steps}) => steps(['small, one place', 'middle, S&OP', 'large, many needs']),
  },
  'fruit-rank': {
    hook: 'Bottom-up was nearer.',
    draw: ({steps}) => steps(['bottom-up: 500', 'scaled: 1,000']),
  },
  'one-number': {
    hook: 'One forecast, cut in many ways.',
    draw: ({q, chain}) => [chain([['one forecast', 'info', 0, {z: 21}], ['by month, by\nshop, in money', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'not-a-challenge': {
    hook: 'No police here.',
    draw: (p) => p.rows([['level, horizon', 'a challenge', 'info', ''], ['different needs', 'a challenge', 'info', ''], ['the law', 'not a challenge', 'good', 'l']], {m: 0}),
  },
  'spot-sales': {
    hook: 'Somebody will win, but who?',
    draw: (p) => p.rows([['the family', '"some will come": yes', 'good'], ['the SKU', 'which one? nobody knows', 'bad']], {m: 0}),
  },
  'scale-apples': {
    hook: 'Up 5%.',
    draw: ({q, chain}) => [chain([['3,000', 'info', 0, {z: 21}], ['× 6,300 / 6,000', 'gray', 0, {z: 21}], ['3,150', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'point-adds': {
    hook: 'Means add, ranges do not.',
    draw: (p) => p.rows([['mean + mean', 'mean', 'good', 'l'], ['90% + 90%', 'not 90%', 'bad', '']], {m: 0}),
  },
  'different-extracts': {
    hook: 'Two maps, one town: no.',
    draw: ({rows, q}) => [rows([['team 1', 'its own data', 'info'], ['team 2', 'other data', 'info']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'not ok: use the same', 'bad', {z: 20}))],
  },
};

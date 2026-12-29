import {t, box} from '../kit.js';

export default {
  'eoq-fixed-cost': {
    hook: 'Bigger truck, fewer trips.',
    draw: (p) => p.rows([['100', '12 orders', 'info'], ['400', '3 orders', 'good']], {m: 0, heads: ['Q','orders for 1200 a year']}),
  },
  'holding-cost-three': {
    hook: 'One for the shelf, two for the money.',
    draw: ({rows, q}) => [rows([['shelf', '1', 'info'], ['10% of 20', '2', 'info']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'h = 3', 'good', {z: 20}))],
  },
  'eoq-190': {
    hook: 'Two K D by h, then the root.',
    draw: ({q}) => [t(320, 38, 'D = 1200, K = 45, h = 3', {b: 1, z: 21, w: 600}), q(40, 60, 560, 75, box(40, 60, 560, 75, '√(2 × 45 × 1200 / 3)', 'good', {m: 1, z: 23})), q(40, 149, 560, 75, box(40, 149, 560, 75, 'about 190', 'good', {z: 23}))],
  },
  'price-tiers': {
    hook: 'The price changes, so count the shopping too.',
    draw: (p) => p.rows([['one price', 'leave the\npurchase cost out', 'info'], ['price by quantity', 'put it in', 'good']], {m: 0}),
  },
  'eoq-steps': {
    hook: 'Units, root, boxes, choose.',
    draw: ({steps}) => steps(['same units for all', 'Q* from the formula', 'boxes, minimum', 'choose, watch']),
  },
};

import {t, box} from '../kit.js';

export default {
  'continuous-risk-l': {
    hook: 'You look all the time: only the trip counts.',
    draw: (p) => p.rows([['looks always, (s, Q)', 'L', 'good'], ['looks every R', 'R + L', 'info']], {m: 0}),
  },
  'target-250': {
    hook: 'Five days, plus the pillow.',
    draw: ({q, chain}) => [chain([['40 × (4\n+ 1)', 'info', 0, {z: 21}], ['= 200', 'gray', 0, {z: 21}], ['+ 50', 'gray', 0, {z: 21}], ['250', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'cycle-components': {
    hook: 'Half a day, a day, four days.',
    draw: ({rows}) => [t(320, 32, '40 a day, R = 1, L = 4', {b: 1, z: 19, w: 600}), rows([['average cycle', '20', 'good'], ['maximum cycle', '40', 'good'], ['on the way', '160', 'good']], {heads: ['', ''], m: 0})],
  },
  'reorder-point-204': {
    hook: 'Four days, plus the pillow.',
    draw: ({rows, q}) => [t(320, 32, '40 a day, L = 4, σ = 13.6', {b: 1, z: 19, w: 600}), rows([['40 × 4', '160', 'good'], ['1.645 × 13.6 × 2', '44.7', 'good']], {heads: ['', ''], low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, '204.7', 'good', {z: 20}))],
  },
  'undershoot': {
    hook: 'You look late, it is already below.',
    draw: ({q, chain}) => [chain([['s = 50', 'info', 0, {z: 21}], ['between\ntwo looks', 'gray', 0, {z: 21}], ['now 38', 'bad', 1, {z: 21}], ['12 too low,\nby chance', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'lost-not-negative': {
    hook: 'Empty is zero, not minus.',
    draw: (p) => p.rows([['backorder', '2 − 5 = −3', 'info'], ['lost sales', '2 − 5 → 0', 'good']], {m: 0}),
  },
  'simulate-policy-steps': {
    hook: 'Set, make, run, order, count.',
    draw: ({steps}) => steps(['set the rules', 'make the demand', 'each period:\nget, sell', 'at review: order', 'drop the\nstart, count']),
  },
};

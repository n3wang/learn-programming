import {box} from '../kit.js';

export default {
  'bullwhip': {
    hook: 'A small hand move, a big crack.',
    draw: (p) => p.rows([['shopper', '± 5%', 'info'], ['shop', '± 15%', 'good'], ['factory', '± 40%', 'good']], {m: 0, heads: ['','orders move']}),
  },
  'order-120': {
    hook: 'The goal falls too, so the order falls a lot.',
    draw: ({rows, q}) => [rows([['old goal: 3 × 200', '600', 'info'], ['new goal: 3 × 180', '540: 60 too many', 'good']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, '180 − 60 = 120', 'good', {z: 20}))],
  },
  'shortage-gaming': {
    hook: 'Fear of empty: ask for double.',
    draw: ({q, chain}) => [chain([['need 10', 'info', 0, {z: 21}], ['fear', 'gray', 0, {z: 21}], ['ask 20', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'distortion-rank': {
    hook: 'Shopper, shop, order, truck.',
    draw: ({steps}) => steps(['shopper demand', 'shop sales', 'shop orders', 'maker deliveries']),
  },
  'vmi-owner': {
    hook: 'You fill it, I own it.',
    draw: (p) => p.rows([['supplier', 'plans the stock', 'info'], ['customer', 'owns the stock', 'good']], {m: 0}),
  },
  'collaboration-stage': {
    hook: 'Not only talk: plan together.',
    draw: (p) => p.rows([['stage 3: share', 'data', 'info'], ['stage 4: collaborate', 'one common plan', 'good']], {m: 0}),
  },
  'central-team': {
    hook: 'One parent shares the cake.',
    draw: ({q, chain}) => [chain([['one central\nteam', 'info', 0, {z: 21}], ['fair shares', 'good', 1, {z: 21}], ['nobody asks\ndouble', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'sharing-stages': {
    hook: 'Nothing, buy, share, together.',
    draw: ({steps}) => steps(['none', 'buy data', 'share data', 'collaborate']),
  },
  'manufacturer-steps': {
    hook: 'See, share out, price, data, plan.',
    draw: ({steps}) => steps(['see all own stock', 'one stock policy', 'small orders', 'customer data', 'VMI, CPFR']),
  },
  'supplier-control': {
    hook: 'Order, data, plan, own.',
    draw: ({steps}) => steps(['orders only', 'shares data', 'VMI', 'consignment']),
  },
  'forecast-end': {
    hook: 'Listen to the shopper.',
    draw: ({q, chain}) => [chain([['factory', 'info', 0, {z: 21}], ['shop', 'gray', 0, {z: 21}], ['shopper:\nforecast this', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'order-batching': {
    hook: 'One big box, late.',
    draw: (p) => p.rows([['10 each day', 'smooth', 'info'], ['70 once a week', 'big, late, jumpy', 'good']], {m: 0}),
  },
  'low-price-daily': {
    hook: 'No sale day, no wave.',
    draw: (p) => p.rows([['promotions', 'up, down, up, down', 'bad'], ['same low price', 'calm', 'good']], {m: 0}),
  },
  'lead-time-spiral': {
    hook: 'Longer wait, bigger order, longer wait.',
    draw: ({q, chain}) => [chain([['4 → 6 weeks', 'info', 0, {z: 21}], ['order more', 'warn', 1, {z: 21}], ['the wait grows', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'order-hundred': {
    hook: 'Need, plus fill the new goal.',
    draw: ({rows, q}) => [rows([['old goal: 4 × 50', '200', 'info'], ['new goal: 4 × 60', '240: 40 missing', 'good']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, '60 + 40 = 100', 'good', {z: 20}))],
  },
  'share-requirements': {
    hook: 'Tell them what you will buy.',
    draw: (p) => p.rows([['what I will sell', 'not yet', 'info'], ['− my stock, my policy', 'what I will order', 'good']], {m: 0}),
  },
};

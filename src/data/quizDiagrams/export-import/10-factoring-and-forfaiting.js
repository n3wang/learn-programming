import {t, box} from '../kit.js';

export default {
  'recourse-factoring': {
    hook: 'Recourse: they come back to you.',
    draw: ({q, chain}) => [chain([['buyer is\nbankrupt', 'info', 0, {z: 21}], ['factor asks\nthe exporter', 'bad', 1, {z: 21}], ['pays it back', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'invoice-discounting': {
    hook: 'A secret loan.',
    draw: (p) => p.rows([['factoring', 'the buyers know', 'info'], ['invoice discounting', 'nobody knows', 'good', 'b']], {m: 0}),
  },
  'factoring-balance': {
    hook: 'The rest, minus fee, minus interest.',
    draw: ({rows, q}) => [rows([['15% of 50,000', '7,500', 'good'], ['fee 1%', '− 500', 'good'], ['42,500 × 8% × 60/360', '− 567', 'good']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, '6,433', 'good', {z: 20}))],
  },
  'two-factor-steps': {
    hook: 'Sign, limit, ship, advance, collect, rest.',
    draw: ({steps}) => steps(['sign', 'credit limit', 'ship, invoice', '85% now', 'collect', 'the rest']),
  },
  'forfait-no-recourse': {
    hook: 'Sold is sold.',
    draw: ({q, chain}) => [chain([['bank fails', 'info', 0, {z: 21}], ['exporter keeps the money', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'bank-aval': {
    hook: 'A bank\'s name on the paper.',
    draw: ({q, chain}) => [chain([['bill', 'info', 0, {z: 21}], ['+ bank promise', 'good', 1, {z: 21}], ['easy to sell', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'forfait-proceeds': {
    hook: '93 days of interest off.',
    draw: ({rows}) => [t(320, 32, '500,000 × 8% × 93 / 360', {b: 1, z: 19, w: 600}), rows([['interest', '10,333', 'good'], ['you get', '489,667', 'good']], {heads: ['', ''], m: 0})],
  },
  'forfaiting-steps': {
    hook: 'Promise, sign, ship, aval, sell, collect.',
    draw: ({steps}) => steps(['forfaiter\npromises', 'sale contract', 'ship', 'bank avalises', 'sell the paper', 'collect']),
  },
  'risk-transfer-rank': {
    hook: 'Loan, recourse, 90%, 100%, sold.',
    draw: ({steps}) => steps(['overdraft', 'recourse\nfactoring', 'insurance 90%', 'non-recourse', 'forfaiting']),
  },
  'laundering-checks': {
    hook: 'Who, where, why, papers, decide.',
    draw: ({steps}) => steps(['who is it?', 'which country?', 'is the deal real?', 'check the papers', 'decide']),
  },
  'many-invoices': {
    hook: 'Many small, or one big.',
    draw: (p) => p.rows([['one big bill, 3 years', 'forfaiting', 'info'], ['300 small ones', 'factoring', 'good']], {m: 0}),
  },
  'factoring-advance': {
    hook: 'Most now, the rest later.',
    draw: (p) => p.rows([['now', '70–85%', 'good'], ['later', 'the rest', 'good']], {m: 0}),
  },
  'import-factor': {
    hook: 'The one near the buyer pays.',
    draw: (p) => p.rows([['export factor', 'near the seller', 'info'], ['import factor', 'promised: pays 100%', 'good', 'b']], {m: 0}),
  },
  'insurance-cheaper': {
    hook: 'You can do the work? Pay only the cover.',
    draw: (p) => p.rows([['factoring', 'work + cover: dearer', 'info'], ['insurance', 'only cover: cheaper', 'good']], {m: 0}),
  },
  'forfaiting-fact': {
    hook: 'One big, some years, no way back.',
    draw: (p) => p.rows([['how many?', 'one', 'good'], ['how long?', 'some years', 'good'], ['come back?', 'no', 'good']], {m: 0}),
  },
  'days-of-grace': {
    hook: 'They always pay a bit late.',
    draw: ({q, chain}) => [chain([['due date', 'info', 0, {z: 21}], ['+ some days', 'good', 1, {z: 21}], ['money comes', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'face-value': {
    hook: 'Divide, do not multiply.',
    draw: ({q, chain}) => [chain([['200,000', 'info', 0, {z: 21}], ['/ (1 − 10%\n× 180/360)', 'gray', 0, {z: 21}], ['210,526', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'secondary-check': {
    hook: 'Who will pay in the end?',
    draw: (p) => p.rows([['the seller of the paper', 'one check', 'info'], ['the bank that guarantees', 'check it too', 'good']], {m: 0}),
  },
};

import {box} from '../kit.js';

export default {
  'duties-for-buyer': {
    hook: '"Pay 20 more?" "No, thank you."',
    draw: ({q, chain}) => [chain([['door: pay duty!', 'info', 0, {z: 21}], ['buyer says no', 'bad', 1, {z: 21}], ['parcel\ncomes back', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'landed-cost': {
    hook: 'Duty first, then VAT on all.',
    draw: ({rows, q}) => [rows([['200 + 30 + 2', '232', 'info'], ['duty 10%', '23.20', 'good'], ['VAT 20% of 255.20', '51.04', 'good']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, '306.24', 'good', {z: 20}))],
  },
  'chargeback': {
    hook: 'The bank pulls the money back.',
    draw: ({q, chain}) => [chain([['buyer complains', 'info', 0, {z: 21}], ['bank takes\nit back', 'bad', 1, {z: 21}], ['shop must\nshow proof', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'ddp-checkout': {
    hook: 'Code, rate, count, show, ship.',
    draw: ({steps}) => steps(['HS code, origin', 'duty, tax rules', 'count', 'show the\nfull price', 'ship, declare']),
  },
  'electronic-convention': {
    hook: 'An email is as good as paper.',
    draw: (p) => p.rows([['e-message', 'counts by law', 'good'], ['sent? received?', 'there are rules', 'good']], {m: 0}),
  },
  'mletr': {
    hook: 'E-paper you can hand over.',
    draw: (p) => p.rows([['e-mail law', 'e-contracts', 'info'], ['MLETR law', 'e-bill of lading', 'good', 'b']], {m: 0}),
  },
  'gdpr-shop': {
    hook: 'French buyer: GDPR comes with them.',
    draw: (p) => p.rows([['data of', 'French people', 'info'], ['rules', 'GDPR', 'good'], ['moved to the US', 'needs a legal way', 'good']], {m: 0}),
  },
  'online-contract-steps': {
    hook: 'Law, terms, who, confirm, keep.',
    draw: ({steps}) => steps(['which law?', 'show terms, click', 'check the person', 'confirm', 'keep it']),
  },
  'launch-steps': {
    hook: 'Rules, code, duty, pay, live, watch.',
    draw: ({steps}) => steps(['rules', 'HS code, origin', 'DDP or not', 'payment, fraud', 'go live', 'watch']),
  },
  'signature-rank': {
    hook: 'Name, click, platform, certificate.',
    draw: ({steps}) => steps(['typed name', 'click', 'e-sign platform', 'certificate']),
  },
  'landed-hard': {
    hook: 'Each land, each thing, each price.',
    draw: (p) => p.rows([['land', 'other duty', 'good'], ['product code', 'other duty', 'good'], ['value', 'other duty', 'good']], {m: 0}),
  },
  'ddp-duties': {
    hook: 'D-D-P: duty paid.',
    draw: (p) => p.rows([['DAP', 'buyer pays duty', 'info'], ['DDP', 'seller pays duty', 'good', 'b']], {m: 0}),
  },
  'ioss-2021': {
    hook: 'July 2021: no free parcels.',
    draw: (p) => p.rows([['before', 'under €22: no VAT', 'info'], ['now', 'VAT on all:\nIOSS up to €150', 'good']], {m: 0}),
  },
  'chargeback-cost': {
    hook: '16 cases: all fees, half the money.',
    draw: ({rows, q}) => [rows([['16 × 15 fee', '240', 'good'], ['8 lost × 50', '400', 'good']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, '640', 'good', {z: 20}))],
  },
  'digital-signature': {
    hook: 'Digital is the one with math.',
    draw: (p) => p.rows([['electronic', 'any: a name, a click', 'info'], ['digital', 'crypto: who,\nand not changed', 'good']], {m: 0}),
  },
  'binding-rules': {
    hook: 'One family, one rule for data.',
    draw: ({q, chain}) => [chain([['firm in the EU', 'info', 0, {z: 21}], ['BCR: allowed', 'good', 1, {z: 21}], ['its firm\noutside', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'moratorium': {
    hook: 'No duty on a download.',
    draw: (p) => p.rows([['a book in a box', 'duty', 'info'], ['an e-book', 'no duty', 'good']], {m: 0}),
  },
};

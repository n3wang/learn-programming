export default {
  'which-offer': {
    hook: 'The first firm paper is the offer.',
    draw: ({q, chain}) => [chain([['pro forma: offer', 'good', 1, {z: 21}], ['PO: yes', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'one-off-sale': {
    hook: 'One ship, one sale.',
    draw: (p) => p.rows([['5 years of supply', 'another contract', 'info'], ['one load of\nchairs, to resell', 'fits', 'good']], {m: 0}),
  },
  'icc-conditions': {
    hook: 'Your paper, their rules.',
    draw: ({q, chain}) => [chain([['your pro forma', 'info', 0, {z: 21}], ['+', 'gray', 0, {z: 21}], ['ICC conditions,\nor a line\nthat names them', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'pro-forma-steps': {
    hook: 'Ask, offer, yes, bank, credit.',
    draw: ({steps}) => steps(['request', 'pro forma', 'PO: yes', 'buyer asks bank', 'L/C is open']),
  },
  'wrong-entity': {
    hook: 'The sister is not the same firm.',
    draw: (p) => p.rows([['you checked', 'S.p.A.', 'info'], ['you signed with', 'S.r.l.: not checked', 'good']], {m: 0}),
  },
  'independent-inspector': {
    hook: 'Not the seller, not the buyer.',
    draw: (p) => p.rows([['seller or buyer', 'one side', 'bad'], ['outside agency', 'both can trust it', 'good', 'b']], {m: 0}),
  },
  'extended-title': {
    hook: 'Long clause, weak in some lands.',
    draw: (p) => p.rows([['the goods', 'mostly ok', 'info'], ['new goods, resale money', 'depends on the land', 'good']], {m: 0}),
  },
  'reclaim-steps': {
    hook: 'Clause, register, deliver, no money, take back.',
    draw: ({steps}) => steps(['clause', 'register', 'deliver', 'buyer cannot pay', 'take back']),
  },
  'po-offer-steps': {
    hook: 'Show, ask, price, order, yes.',
    draw: ({steps}) => steps(['show it', 'RFQ', 'price', 'PO: offer', 'confirm: yes']),
  },
  'icc-export-steps': {
    hook: 'Check, agree, papers, credit, ship.',
    draw: ({steps}) => steps(['check the buyer', 'goods,\nprice, term', 'credit, documents', 'check the credit', 'ship, present']),
  },
  'pro-forma-yes': {
    hook: 'The yes makes the contract.',
    draw: ({q, chain}) => [chain([['pro forma', 'info', 0, {z: 21}], ['buyer says yes', 'good', 1, {z: 21}], ['contract', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'bank-pro-forma': {
    hook: 'The bank sees the bill of tomorrow.',
    draw: ({q, chain}) => [chain([['pro forma', 'info', 0, {z: 21}], ['firm offer', 'good', 1, {z: 21}], ['looks like the\nlast invoice', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'spot-for-years': {
    hook: 'Five years, one price?',
    draw: (p) => p.rows([['one sale', 'one price, one date', 'info'], ['five years', 'no new price, no\nplan of dates', 'bad']], {m: 0}),
  },
  'no-incoterm': {
    hook: 'Nothing said: at the factory door.',
    draw: ({q, chain}) => [chain([['no Incoterm in\nthe ICC model', 'info', 0, {z: 21}], ['EXW', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'fish-meal': {
    hook: 'A number, and a name who checks.',
    draw: (p) => p.rows([['"good fish meal"', 'what is good?', 'bad'], ['70.75% protein, by\na named inspector', 'clear', 'good']], {m: 0}),
  },
  'too-many-details': {
    hook: 'More words, more mistakes.',
    draw: ({q, chain}) => [chain([['long text', 'info', 0, {z: 21}], ['one word\ndiffers', 'warn', 1, {z: 21}], ['bank says no', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'retention-title': {
    hook: 'Not paid? Still mine.',
    draw: (p) => p.rows([['before you pay', 'mine', 'good'], ['after you pay', 'yours', 'info']], {m: 0}),
  },
  'price-reduction': {
    hook: '15 of 100, no more.',
    draw: ({q, chain}) => [chain([['400,000', 'info', 0, {z: 21}], ['× 15%', 'gray', 0, {z: 21}], ['60,000', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'default-credit': {
    hook: 'Nothing said: at sight, one ship, UCP.',
    draw: (p) => p.rows([['when paid?', 'at sight', 'good'], ['parts, other ship?', 'no', 'good'], ['rules', 'UCP', 'good']], {m: 0}),
  },
  'too-high-penalty': {
    hook: 'A fair guess, not a whip.',
    draw: (p) => p.rows([['0.5% a week', 'a fair guess', 'info'], ['20% a week', 'a penalty: may be void', 'bad']], {m: 0}),
  },
};

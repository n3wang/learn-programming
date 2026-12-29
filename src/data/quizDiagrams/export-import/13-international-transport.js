import {box} from '../kit.js';

export default {
  'airway-not-marine': {
    hook: 'A plane has no deck.',
    draw: ({q, chain}) => [chain([['credit:\nmarine B/L', 'info', 0, {z: 21}], ['goes by air', 'bad', 0, {z: 21}], ['bank says no:\nchange it first', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'hague-visby': {
    hook: 'Take the bigger one.',
    draw: (p) => p.rows([['5 × 666.67', '3,333 SDR', 'info'], ['4,000 kg × 2', '8,000 SDR', 'good']], {m: 0}),
  },
  'charter-clause': {
    hook: 'The clause came with the paper.',
    draw: ({q, chain}) => [chain([['B/L points\nto charter', 'info', 0, {z: 21}], ['arbitration\ninside', 'warn', 1, {z: 21}], ['court says:\nnot here', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'charter-control': {
    hook: 'A trip, some time, the whole ship.',
    draw: ({steps}) => steps(['voyage', 'time', 'bareboat']),
  },
  'forwarder-principal': {
    hook: 'I promised, so I pay.',
    draw: (p) => p.rows([['agent', 'only found the trucker', 'info'], ['principal', 'pays for the\ntrucker\'s damage', 'good']], {m: 0}),
  },
  'sea-waybill': {
    hook: 'No paper to wait for.',
    draw: (p) => p.rows([['order B/L', 'ship is faster\nthan the post', 'bad'], ['sea waybill', 'no paper needed', 'good', 'b']], {m: 0}),
  },
  'bank-order-bl': {
    hook: 'The paper is the key to the goods.',
    draw: ({q, chain}) => [chain([['holds the B/L', 'info', 0, {z: 21}], ['controls\nthe goods', 'good', 1, {z: 21}], ['can sell them', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'sea-steps': {
    hook: 'Book, deliver, B/L, papers, swap, collect.',
    draw: ({steps}) => steps(['book', 'to the terminal', 'clean B/L', 'papers for\npayment', 'delivery order', 'collect']),
  },
  'ocean-limits': {
    hook: '2, 2.5, 3.',
    draw: ({steps}) => steps(['Hague-Visby', 'Hamburg', 'Rotterdam']),
  },
  'container-steps': {
    hook: 'Agree, plan, fill, hand over, go.',
    draw: ({steps}) => steps(['agree FCA', 'plan the box', 'fill, seal', 'carrier takes it', 'sea, document']),
  },
  'cargo-insurance': {
    hook: 'The ship pays a crumb.',
    draw: (p) => p.rows([['carrier', 'a small part,\nmany excuses', 'good'], ['insurance', 'the full value', 'info']], {m: 0}),
  },
  'inland-fca': {
    hook: 'FOB is for the ship\'s deck.',
    draw: (p) => p.rows([['ship', 'FOB', 'info'], ['inland terminal', 'FCA', 'good', 'b']], {m: 0}),
  },
  'chargeable-weight': {
    hook: 'Big and light pays for its size.',
    draw: (p) => p.rows([['real', '300 kg', 'info'], ['2.4 × 167', '401 kg', 'good']], {m: 0}),
  },
  'baf-caf': {
    hook: 'B for bunker, C for currency.',
    draw: (p) => p.rows([['BAF', 'fuel', 'good'], ['CAF', 'currency', 'good']], {m: 0}),
  },
  'liner-terms': {
    hook: 'One for the ship, one for the sale.',
    draw: (p) => p.rows([['Incoterms', 'seller and buyer', 'info'], ['liner terms', 'shipper and carrier', 'good']], {m: 0}),
  },
  'cip-cover': {
    hook: 'CIP: all risks. CIF: small cover.',
    draw: (p) => p.rows([['CIF', 'Clause C', 'info'], ['CIP', 'Clause A, 110%', 'good']], {m: 0}),
  },
  'split-insurance': {
    hook: 'Two covers, one hole.',
    draw: ({q, chain}) => [chain([['cover 1', 'info', 0, {z: 21}], ['gap: where\ndid it break?', 'bad', 1, {z: 21}], ['cover 2', 'info', 0, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'more money too', 'bad', {z: 21}))],
  },
  'letter-indemnity': {
    hook: 'No paper yet? Give a promise.',
    draw: ({q, chain}) => [chain([['B/L is late', 'info', 0, {z: 21}], ['letter of\nindemnity', 'good', 1, {z: 21}], ['goods', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'cif-premium': {
    hook: '110%, times 0.7%.',
    draw: ({q, chain}) => [chain([['50,000 × 110%', 'info', 0, {z: 21}], ['× 0.7%', 'gray', 0, {z: 21}], ['385', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
};

export default {
  'payment-control': {
    hook: 'Who has the money has the power.',
    draw: (p) => p.rows([['who has the money', 'is strong', 'good'], ['to sue far away', 'slow, dear', 'bad']], {m: 0}),
  },
  'unsecured-exposure': {
    hook: '70% has no cover.',
    draw: ({q, chain}) => [chain([['200,000', 'info', 0, {z: 21}], ['× 70%', 'gray', 0, {z: 21}], ['140,000', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'standby-security': {
    hook: 'The spare wheel.',
    draw: (p) => p.rows([['all is well', 'not used', 'info'], ['buyer does not pay', 'used', 'good']], {m: 0}),
  },
  'payment-safety': {
    hook: 'Cash, credit, D/P, D/A, trust.',
    draw: ({steps}) => steps(['in advance', 'confirmed credit', 'D/P', 'D/A', 'open account']),
  },
  'da-collection': {
    hook: 'Sign now, pay later, take the paper.',
    draw: ({q, chain}) => [chain([['buyer', 'info', 0, {z: 21}], ['accepts a draft', 'good', 1, {z: 21}], ['gets the B/L', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'collection-cheap': {
    hook: 'The bank is only the postman.',
    draw: (p) => p.rows([['credit', 'the bank promises to pay', 'info'], ['collection', 'only carries papers', 'good']], {m: 0}),
  },
  'price-drop': {
    hook: 'Cheaper next door? They run away.',
    draw: ({q, chain}) => [chain([['contract: 100', 'info', 0, {z: 21}], ['market: 60', 'gray', 0, {z: 21}], ['buyer wants out', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'confirmed-steps': {
    hook: 'Deal, ask, open, confirm, ship, pay, collect.',
    draw: ({steps}) => steps(['contract', 'buyer asks bank', 'credit is open', 'bank 2 confirms', 'ship, papers', 'bank pays', 'buyer collects']),
  },
  'dp-steps': {
    hook: 'Ship, papers, send, show, pay, money home.',
    draw: ({steps}) => steps(['ship, B/L', 'papers to bank', 'to their bank', 'show the buyer', 'pay, get B/L', 'money comes back']),
  },
  'hedge-steps': {
    hook: 'Mine, how much, quote, book, deliver.',
    draw: ({steps}) => steps(['try own currency', 'how much, when?', 'ask for quotes', 'book at signing', 'deliver']),
  },
  'importer-best': {
    hook: 'Goods first, money later.',
    draw: (p) => p.rows([['in advance', 'worst', 'bad', ''], ['credit', 'middle', 'info', ''], ['open account', 'best', 'good', 'l']], {m: 0}),
  },
  'unfair-call': {
    hook: 'The spare key in a bad hand.',
    draw: ({q, chain}) => [chain([['standby', 'info', 0, {z: 21}], ['seller calls it\nwith no reason', 'bad', 1, {z: 21}], ['bank pays', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'dp-before-goods': {
    hook: 'P is for pay.',
    draw: (p) => p.rows([['D/A', 'a promise, then\nthe papers', 'info'], ['D/P', 'money, then the papers', 'good', 'b']], {m: 0}),
  },
  'early-check': {
    hook: 'The bank finds the hole in time.',
    draw: ({q, chain}) => [chain([['bank checks', 'info', 0, {z: 21}], ['finds the error', 'good', 1, {z: 21}], ['you repair it', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'forward-proceeds': {
    hook: 'Times the rate, less half a percent.',
    draw: ({q, chain}) => [chain([['500,000', 'info', 0, {z: 21}], ['× 1.08', 'gray', 0, {z: 21}], ['× 0.995', 'gray', 0, {z: 21}], ['537,300', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'economic-risk': {
    hook: 'The long wind stays.',
    draw: (p) => p.rows([['this sale', 'gone: own currency', 'info'], ['the next ten years', 'still there:\neconomic risk', 'good']], {m: 0}),
  },
  'claused-bl': {
    hook: 'A crushed box, a dirty B/L.',
    draw: ({q, chain}) => [chain([['"3 cartons\ncrushed"', 'info', 0, {z: 21}], ['not clean', 'bad', 1, {z: 21}], ['bank may say no', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'order-bl': {
    hook: 'Who holds the paper holds the goods.',
    draw: (p) => p.rows([['waybill', 'only a note', 'info'], ['order B/L', 'holds the goods:\ncan sell them', 'good']], {m: 0}),
  },
  'trade-acceptance': {
    hook: 'The trader signs: trade.',
    draw: (p) => p.rows([['a bank signs', 'banker\'s acceptance', 'info'], ['the buyer signs', 'trade acceptance', 'good']], {m: 0}),
  },
};

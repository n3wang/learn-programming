export default {
  'refiner-margin': {
    hook: 'The gap is my bread.',
    draw: ({q, chain}) => [chain([['gasoline', 'info', 0, {z: 21}], ['− crude', 'gray', 0, {z: 21}], ['margin:\nthe risk', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'benchmark-why': {
    hook: 'Each one is a bit different, so point at one.',
    draw: ({q, chain}) => [chain([['many grades', 'info', 0, {z: 21}], ['one benchmark', 'good', 1, {z: 21}], ['+ or − a bit', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'price-agency': {
    hook: 'Ask, look, judge, publish.',
    draw: ({q, chain}) => [chain([['deals, bids', 'info', 0, {z: 21}], ['method,\njudgement', 'good', 1, {z: 21}], ['published price', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'real-money': {
    hook: 'Real money: buys and holds, no loan.',
    draw: (p) => p.rows([['hedge fund', 'often with\nborrowed money', 'info'], ['pension fund', 'real money', 'good']], {m: 0}),
  },
  'crude-chain': {
    hook: 'Pump, move, cook, drive.',
    draw: ({steps}) => steps(['extract', 'transport, store', 'refine', 'use']),
  },
  'iron-ore-traded': {
    hook: 'Spot, price every day, then swaps.',
    draw: ({q, chain}) => [chain([['yearly\ncontracts', 'info', 0, {z: 21}], ['spot\nmarket', 'good', 1, {z: 21}], ['daily\nprices', 'good', 1, {z: 21}], ['derivatives', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'grade-discount': {
    hook: 'Less iron, less money.',
    draw: ({q, chain}) => [chain([['100', 'info', 0, {z: 21}], ['− 6', 'gray', 0, {z: 21}], ['94', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'forward-gold-gain': {
    hook: 'Sold at 1400, worth 1380.',
    draw: ({q, chain}) => [chain([['1,400 − 1,380', 'info', 0, {z: 21}], ['× 200 oz', 'gray', 0, {z: 21}], ['+4,000', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'variation-margin': {
    hook: '12 up, 100 oz, 2 lots.',
    draw: ({q, chain}) => [chain([['1,512 − 1,500', 'info', 0, {z: 21}], ['× 100 × 2', 'gray', 0, {z: 21}], ['+2,400', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'standard-rank': {
    hook: 'From the shelf to made for you.',
    draw: ({steps}) => steps(['future', 'cleared swap', 'OTC forward', 'own contract']),
  },
  'receive-fixed': {
    hook: 'Fear a low price? Get a fixed one.',
    draw: (p) => p.rows([['gets', 'fixed', 'good'], ['pays', 'floating', 'good']], {m: 0}),
  },
  'swap-receipt': {
    hook: 'Paid 60, got 64.',
    draw: ({q, chain}) => [chain([['64 − 60', 'info', 0, {z: 21}], ['× 5,000', 'gray', 0, {z: 21}], ['+20,000', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'average-swap': {
    hook: 'Real contracts use the average, so do I.',
    draw: (p) => p.rows([['the real contract', 'month average', 'info'], ['the hedge', 'month average: it fits', 'good']], {m: 0}),
  },
  'put-profit': {
    hook: 'Strike minus price minus premium.',
    draw: ({q, chain}) => [chain([['1,500 − 1,440', 'info', 0, {z: 21}], ['− 25', 'gray', 0, {z: 21}], ['+35', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'call-otm': {
    hook: 'Not there yet.',
    draw: ({q, chain}) => [chain([['spot 1,425', 'info', 0, {z: 21}], ['below 1,450', 'gray', 0, {z: 21}], ['out of\nthe money', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'hedge-premiums': {
    hook: 'Free, average, at, in.',
    draw: ({steps}) => steps(['forward: 0', 'average call', 'ATM call', 'ITM call']),
  },
  'digital-call': {
    hook: 'Yes or no. Never more.',
    draw: (p) => p.rows([['below 1,500', '0', 'info'], ['1,501 or 1,620', '5,000', 'good']], {m: 0}),
  },
  'up-and-out': {
    hook: 'Goes up, falls out.',
    draw: ({q, chain}) => [chain([['1,425', 'info', 0, {z: 21}], ['up to 1,435', 'good', 1, {z: 21}], ['out', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'spread-call': {
    hook: 'The gap minus the strike.',
    draw: ({q, chain}) => [chain([['82 − 70', 'info', 0, {z: 21}], ['− 8', 'gray', 0, {z: 21}], ['4', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'average-cheaper': {
    hook: 'An average jumps less.',
    draw: (p) => p.rows([['one last price', 'jumps a lot', 'info'], ['the average', 'calm, so cheaper', 'good']], {m: 0}),
  },
  'negative-correlation': {
    hook: 'Two run apart: a big gap.',
    draw: (p) => p.rows([['together', 'small gap', 'info'], ['apart', 'big gap: dear', 'good']], {m: 0}),
  },
  'average-ranks': {
    hook: 'Higher average, more money.',
    draw: ({steps}) => steps(['average 115', 'average 105', 'average 100', 'average 90']),
  },
  'becoming-traded': {
    hook: 'Fixed, spot, price, swap, futures.',
    draw: ({steps}) => steps(['fixed contracts', 'spot deals', 'published prices', 'swaps', 'futures']),
  },
  'max-loss': {
    hook: 'No end, down to zero, only 20.',
    draw: ({steps}) => steps(['sold call', 'long future', 'bought call']),
  },
  'freight-commodity': {
    hook: 'A trip is not a thing, but it is traded.',
    draw: (p) => p.rows([['copper, corn', 'a raw good', 'info'], ['freight', 'a service', 'good', 'b']], {m: 0}),
  },
  'forward-future': {
    hook: 'Suit made for you, or from the shop.',
    draw: (p) => p.rows([['forward', 'for two, OTC', 'info'], ['future', 'standard,\nexchange, margin', 'good']], {m: 0}),
  },
  'seven-ticks': {
    hook: '7, times 0.10, times 100 oz.',
    draw: ({q, chain}) => [chain([['7 ticks', 'info', 0, {z: 21}], ['× $10', 'gray', 0, {z: 21}], ['$70', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'closed-early': {
    hook: 'Hardly anyone takes the gold home.',
    draw: (p) => p.rows([['closed before the end', '95%', 'good'], ['delivered', '5%', 'info']], {m: 0}),
  },
  'bermudan': {
    hook: 'Bermuda is between Europe and America.',
    draw: (p) => p.rows([['European', 'one day', 'info'], ['Bermudan', 'some days', 'good', 'b'], ['American', 'any day', 'info']], {m: 0}),
  },
  'call-breakeven': {
    hook: 'Strike plus premium.',
    draw: ({q, chain}) => [chain([['1,350', 'info', 0, {z: 21}], ['+ 30', 'gray', 0, {z: 21}], ['1,380', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'bank-bears-risk': {
    hook: 'The hot potato moves on.',
    draw: ({q, chain}) => [chain([['company', 'info', 0, {z: 21}], ['the bank has it', 'good', 1, {z: 21}], ['hedges it away', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
};

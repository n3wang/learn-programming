export default {
  'double-bond': {
    hook: 'Two hands: one lets go and takes a friend.',
    draw: ({q, chain}) => [chain([['C = C', 'info', 0, {z: 21}], ['one bond opens', 'good', 1, {z: 21}], ['– C – C –\nC – C –', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'polyethylene-mass': {
    hook: '28 each, 1500 times.',
    draw: ({q, chain}) => [chain([['C₂H₄ = 28', 'info', 0, {z: 21}], ['× 1,500', 'gray', 0, {z: 21}], ['42,000', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'naphtha-broad': {
    hook: 'Heavy feed, many products.',
    draw: (p) => p.rows([['ethane', 'nearly only ethylene', 'info', ''], ['naphtha', 'many products', 'good', 'l']], {m: 0}),
  },
  'thermoset-epoxy': {
    hook: 'Set once, set for ever.',
    draw: (p) => p.rows([['PE, PVC: melt again', 'thermoplastic', 'info'], ['epoxy', 'never melts again', 'good', 'b']], {m: 0}),
  },
  'plastics-chain': {
    hook: 'Gas, ethane, ethylene, pellets, bottle.',
    draw: ({steps}) => steps(['gas', 'ethane', 'ethylene', 'pellets', 'bottle']),
  },
  'converter-hedge': {
    hook: 'I buy plastic: I fear it goes up.',
    draw: (p) => p.rows([['fears', 'a high price', 'good'], ['so', 'buys forward', 'good']], {m: 0}),
  },
  'lme-plastics': {
    hook: 'A party with no guests.',
    draw: ({q, chain}) => [chain([['LME plastics', 'info', 0, {z: 21}], ['few trades', 'bad', 1, {z: 21}], ['no benchmark', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'benchmark-criteria': {
    hook: 'One boss cannot be the judge.',
    draw: (p) => p.rows([['many deals', 'good', 'info', ''], ['clear method', 'good', 'info', ''], ['one big producer sets it', 'not a benchmark', 'good', 'l']], {m: 0}),
  },
  'crude-polymer': {
    hook: 'Oil up, plastic up.',
    draw: ({q, chain}) => [chain([['crude + 30%', 'info', 0, {z: 21}], ['feedstock up', 'good', 1, {z: 21}], ['polymer up', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'recycling-steps': {
    hook: 'Collect, sort, wash, shred, melt.',
    draw: ({steps}) => steps(['collect', 'sort', 'wash', 'shred', 'melt']),
  },
  'forward-net-cost': {
    hook: 'The gain takes you back to 1150.',
    draw: ({q, chain}) => [chain([['pays 1,230', 'info', 0, {z: 21}], ['− 80 gain', 'gray', 0, {z: 21}], ['1,150', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'plastic-swap': {
    hook: 'Paid 1250, got 1210.',
    draw: ({q, chain}) => [chain([['1,210 − 1,250', 'info', 0, {z: 21}], ['× 800', 'gray', 0, {z: 21}], ['−32,000', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'proxy-hedge': {
    hook: 'Not the same, but it moves the same.',
    draw: (p) => p.rows([['polymer', 'hardly any trade', 'bad'], ['crude', 'trades a lot,\nmoves alike', 'good']], {m: 0}),
  },
  'thin-options': {
    hook: 'The writer has no umbrella.',
    draw: ({q, chain}) => [chain([['sells an option', 'info', 0, {z: 21}], ['nothing to\nhedge with', 'bad', 1, {z: 21}], ['does not sell', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'pp-basis-risk': {
    hook: 'Nearer is safer.',
    draw: ({steps}) => steps(['PP forward', 'propylene swap', 'naphtha swap', 'crude futures']),
  },
  'resin-codes': {
    hook: 'PET, High, V, Low.',
    draw: ({steps}) => steps(['PET', 'HDPE', 'PVC', 'LDPE']),
  },
  'exchange-roles': {
    hook: 'Price, hedge, goods.',
    draw: ({steps}) => steps(['reference price', 'hedging', 'supply, inventory']),
  },
  'polyethylene-name': {
    hook: 'Poly means many.',
    draw: ({q, chain}) => [chain([['poly = many', 'info', 0, {z: 21}], ['ethylene', 'good', 1, {z: 21}], ['in a long chain', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'vinyl-chloride': {
    hook: 'Add chlorine: C is for chloride.',
    draw: ({q, chain}) => [chain([['ethylene', 'info', 0, {z: 21}], ['H → Cl', 'gray', 0, {z: 21}], ['vinyl\nchloride', 'gray', 0, {z: 21}], ['PVC', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'blow-moulding': {
    hook: 'Blow it like a balloon.',
    draw: (p) => p.rows([['film', 'extrusion', 'info'], ['caps', 'injection', 'info'], ['bottles', 'blow moulding', 'good']], {m: 0}),
  },
  'distributor-margin': {
    hook: 'Sold minus bought.',
    draw: ({q, chain}) => [chain([['1,450 − 1,360', 'info', 0, {z: 21}], ['× 300', 'gray', 0, {z: 21}], ['27,000', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'agency-index': {
    hook: 'No exchange? Ask the price reporters.',
    draw: (p) => p.rows([['copper', 'LME price', 'info'], ['plastics', 'agency index', 'good']], {m: 0}),
  },
  'plastic-input': {
    hook: 'Plastic is oil in a new coat.',
    draw: ({q, chain}) => [chain([['oil, gas', 'good', 1, {z: 21}], ['feedstock', 'gray', 0, {z: 21}], ['plastic', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
};

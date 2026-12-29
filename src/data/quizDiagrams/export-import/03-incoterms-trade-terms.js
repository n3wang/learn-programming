export default {
  'incoterms-allocate': {
    hook: 'Who pays, who risks, who clears.',
    draw: (p) => p.rows([['cost', 'who pays?', 'good'], ['risk', 'from where?', 'good'], ['customs', 'who does it?', 'good']], {m: 0}),
  },
  'sea-only': {
    hook: 'F-A-S, F-O-B, C-F-R, C-I-F: on the water.',
    draw: (p) => p.rows([['any transport', 'EXW, FCA, CPT,\nCIP, DAP, DDP', 'info'], ['only ships', 'FAS, FOB, CFR, CIF', 'good']], {m: 0}),
  },
  'cif-lost': {
    hook: 'Paid by the seller, but the risk is yours.',
    draw: ({q, chain}) => [chain([['on the\nship', 'info', 0, {z: 21}], ['risk:\nbuyer', 'warn', 1, {z: 21}], ['lost\nat sea', 'info', 0, {z: 21}], ['ask the\ninsurer', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'container-fca': {
    hook: 'A box at the gate: FCA.',
    draw: (p) => p.rows([['on board the ship', 'FOB', 'info'], ['at the terminal gate', 'FCA', 'good']], {m: 0}),
  },
  'cif-minimum': {
    hook: 'C is the small cover.',
    draw: (p) => p.rows([['which cover?', 'Clause C, small', 'good'], ['how much?', 'price + 10%', 'good']], {m: 0}),
  },
};

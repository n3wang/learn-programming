export default {
  'pro-forma': {
    hook: 'Before the sale: how the bill will look.',
    draw: ({q, chain}) => [chain([['pro forma', 'good', 1, {z: 21}], ['deal', 'gray', 0, {z: 21}], ['commercial\ninvoice', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'purchase-order': {
    hook: 'Big buyer: the order comes first.',
    draw: ({q, chain}) => [chain([['big buyer', 'info', 0, {z: 21}], ['PO = offer', 'good', 1, {z: 21}], ['seller says yes', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'cif-insurance': {
    hook: 'The I in CIF: the seller insures.',
    draw: (p) => p.rows([['who?', 'the exporter', 'good'], ['how much?', '110% of the value', 'good']], {m: 0}),
  },
  'confirming-bank': {
    hook: 'One more bank gives its word.',
    draw: (p) => p.rows([['issuing bank', 'promises to pay', 'info'], ['confirming bank', 'promises too', 'good']], {m: 0}),
  },
  'small-errors': {
    hook: 'One wrong letter, no money.',
    draw: ({q, chain}) => [chain([['"Jon" for\n"John"', 'info', 0, {z: 21}], ['discrepancy', 'bad', 1, {z: 21}], ['no payment yet', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
};

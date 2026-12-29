export default {
  'neutral-benchmark': {
    hook: 'The ruler on the table.',
    draw: ({q, chain}) => [chain([['your text', 'info', 0, {z: 21}], ['ICC model:\nmiddle', 'good', 1, {z: 21}], ['my text', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'selective-distribution': {
    hook: 'Only the chosen shops.',
    draw: (p) => p.rows([['anyone can sell', 'discounters too', 'bad'], ['selective distributorship', 'only approved shops', 'good', 'b']], {m: 0}),
  },
  'itc-small': {
    hook: 'ITC: for the small ones.',
    draw: (p) => p.rows([['ICC', 'all firms', 'info'], ['ITC', 'small firms', 'good', 'b']], {m: 0}),
  },
  'expansion-rank': {
    hook: 'Sell, agent, distributor, franchise, own.',
    draw: ({steps}) => steps(['direct sales', 'agent', 'distributor', 'master franchise', 'own firm']),
  },
  'distributor-loss': {
    hook: 'It bought it, so it is its problem.',
    draw: (p) => p.rows([['agent', 'your customer, your loss', 'info'], ['distributor', 'its customer, its loss', 'good']], {m: 0}),
  },
  'furnace-agency': {
    hook: 'The agent brings, you sign.',
    draw: (p) => p.rows([['distributor', 'the customer\nsigns with it', 'info'], ['agency', 'the customer\nsigns with you', 'good', 'b']], {m: 0}),
  },
  'apparent-authority': {
    hook: 'It looked like a yes.',
    draw: ({q, chain}) => [chain([['looks allowed', 'info', 0, {z: 21}], ['customer trusts', 'good', 1, {z: 21}], ['principal\nis bound', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'representative-steps': {
    hook: 'Market, visit, list, check, meet, sign.',
    draw: ({steps}) => steps(['choose the market', 'visit shops', 'list', 'check', 'interview', 'sign']),
  },
  'commission-triggers': {
    hook: 'Order, accept, deliver, pay.',
    draw: ({steps}) => steps(['order', 'accepted', 'delivered', 'paid']),
  },
  'ending-agency': {
    hook: 'Read, tell, pay, stop, settle.',
    draw: ({steps}) => steps(['read the terms', 'written notice', 'pay old orders', 'stop the brand', 'indemnity']),
  },
  'balanced-models': {
    hook: 'Fair on both sides.',
    draw: (p) => p.rows([['other forms', 'good for one side', 'info'], ['ICC model', 'fair for both', 'good']], {m: 0}),
  },
  'distributor-buys': {
    hook: 'Buys it, owns it, sells it.',
    draw: (p) => p.rows([['agent', 'sells for you', 'info'], ['distributor', 'buys and resells', 'good']], {m: 0}),
  },
  'commission-net': {
    hook: 'Take the discount off first.',
    draw: ({q, chain}) => [chain([['50,000 − 2,000', 'info', 0, {z: 21}], ['× 6%', 'gray', 0, {z: 21}], ['2,880', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'agency-notice': {
    hook: 'Five years or more: six months.',
    draw: (p) => p.rows([['under 5 years', '4 months', 'info'], ['6 years', '6 months', 'good']], {m: 0}),
  },
  'freezing-out': {
    hook: 'Shutting the tap on purpose.',
    draw: ({q, chain}) => [chain([['says no to\nall orders', 'info', 0, {z: 21}], ['no reason', 'gray', 0, {z: 21}], ['breach', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'indemnity-year': {
    hook: 'One year to speak.',
    draw: ({q, chain}) => [chain([['end of contract', 'info', 0, {z: 21}], ['write in 1 year', 'good', 1, {z: 21}], ['indemnity', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'master-franchise': {
    hook: 'A local parent looks after the shops.',
    draw: ({q, chain}) => [chain([['you, far away', 'info', 0, {z: 21}], ['local master', 'good', 1, {z: 21}], ['many shops', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'non-circumvention': {
    hook: 'Do not go around me.',
    draw: (p) => p.rows([['you → me → buyer', 'I get paid', 'info'], ['you → buyer, without me', 'not allowed', 'good']], {m: 0}),
  },
};

export default {
  'shade-bid': {
    hook: 'Pay less than it is worth, or why win?',
    draw: (p) => p.rows([['100', '0', 'bad'], ['60', '40', 'good']], {m: 0, heads: ['value is 100, bid','profit if you win']}),
  },
  'more-bidders': {
    hook: 'More people, higher bids.',
    draw: (p) => p.rows([['2', '1/2 of the value', 'info'], ['5', '4/5', 'good'], ['100', 'nearly all', 'good']], {m: 0, heads: ['bidders','bid']}),
  },
  'double-auction-fail': {
    hook: 'A small gain is lost.',
    draw: (p) => p.rows([['buyer − seller ≥ 1/4', 'trade', 'good'], ['between 0 and 1/4', 'no trade', 'bad']], {m: 0}),
  },
};

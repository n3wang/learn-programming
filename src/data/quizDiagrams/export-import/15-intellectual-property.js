export default {
  'territorial': {
    hook: 'Your mark stops at the border.',
    draw: (p) => p.rows([['home: registered', 'protected', 'info'], ['abroad: not registered', 'not protected', 'good']], {m: 0}),
  },
  'paris-six': {
    hook: 'Marks: six months.',
    draw: ({q, chain}) => [chain([['10 Jan 2026', 'info', 0, {z: 21}], ['+ 6 months', 'gray', 0, {z: 21}], ['10 July 2026', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'pct-one': {
    hook: 'One paper now, the lands later.',
    draw: ({q, chain}) => [chain([['1 application', 'info', 0, {z: 21}], ['1 search', 'good', 1, {z: 21}], ['lands: month 30', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'pct-steps': {
    hook: 'File, PCT, report, choose, enter.',
    draw: ({steps}) => steps(['secret,\nfile first', 'PCT in 12 months', 'search report', 'choose lands', 'enter by month 30']),
  },
  'no-registration': {
    hook: 'Write it, and it is yours.',
    draw: (p) => p.rows([['patent', 'must register', 'info', ''], ['trademark', 'must register', 'info', ''], ['copyright', 'nothing to do', 'good', 'l']], {m: 0}),
  },
  'udrp-three': {
    hook: 'Same, no right, bad faith.',
    draw: (p) => p.rows([['the name', 'looks the same', 'good'], ['the owner', 'has no right to it', 'good'], ['the reason', 'bad faith', 'good']], {m: 0}),
  },
  'international-exhaustion': {
    hook: 'Sold once, free everywhere.',
    draw: ({q, chain}) => [chain([['sold by you,\nanywhere', 'info', 0, {z: 21}], ['your right\nis used up', 'good', 1, {z: 21}], ['import: ok', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'counterfeit-steps': {
    hook: 'Register, customs, watch, seize, sue.',
    draw: ({steps}) => steps(['register', 'tell customs', 'watch', 'seize', 'sue']),
  },
  'market-entry-steps': {
    hook: 'List, search, file, sign, launch.',
    draw: ({steps}) => steps(['list your IP', 'search', 'file', 'partners sign', 'launch, watch']),
  },
  'protection-periods': {
    hook: '3, 20, 25, life + 70.',
    draw: ({steps}) => steps(['unregistered design', 'patent', 'registered design', 'copyright']),
  },
  'trips': {
    hook: 'TRIPS has the WTO\'s teeth.',
    draw: (p) => p.rows([['Paris, Berne', 'older treaties', 'info'], ['TRIPS', 'WTO can enforce it', 'good', 'b']], {m: 0}),
  },
  'trademark-forever': {
    hook: 'Pay and use: never ends.',
    draw: ({q, chain}) => [chain([['10 years', 'info', 0, {z: 21}], ['renew, use', 'good', 1, {z: 21}], ['again, for ever', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'central-attack': {
    hook: 'Cut the root, the tree falls.',
    draw: ({q, chain}) => [chain([['home mark falls\nin 5 years', 'info', 0, {z: 21}], ['all the others fall', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'pct-deadline': {
    hook: 'Two years and a half.',
    draw: ({q, chain}) => [chain([['15 May 2026', 'info', 0, {z: 21}], ['+ 30 months', 'gray', 0, {z: 21}], ['15 Nov 2028', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'secret-formula': {
    hook: 'Few people, signed papers.',
    draw: (p) => p.rows([['paper', 'NDA', 'good'], ['who sees it?', 'only who needs it', 'good']], {m: 0}),
  },
  'acta-rejected': {
    hook: 'ACTA: 2012, no.',
    draw: ({q, chain}) => [chain([['ACTA', 'info', 0, {z: 21}], ['EU Parliament:\nno', 'bad', 1, {z: 21}], ['never started', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'parallel-price': {
    hook: 'Buy, bring, earn.',
    draw: ({q, chain}) => [chain([['55', 'info', 0, {z: 21}], ['+ 5', 'gray', 0, {z: 21}], ['+ 8', 'gray', 0, {z: 21}], ['68', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
};

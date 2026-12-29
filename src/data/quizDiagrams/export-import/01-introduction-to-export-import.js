export default {
  'cisg-scope': {
    hook: 'Firm to firm, things you can touch.',
    draw: (p) => p.rows([['who?', 'firm to firm', 'good'], ['what?', 'goods you can touch', 'good'], ['TV for your home', 'not covered', 'info']], {m: 0}),
  },
  'credit-protects': {
    hook: 'Right papers, sure money.',
    draw: ({q, chain}) => [chain([['right papers', 'info', 0, {z: 21}], ['bank pays', 'good', 1, {z: 21}], ['exporter', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'goods-and-documents': {
    hook: 'Two things to give: the box and the papers.',
    draw: (p) => p.rows([['the box', 'as agreed', 'good'], ['the papers', 'as agreed', 'good']], {m: 0}),
  },
  'ucp-icc': {
    hook: 'UCP: made by the ICC.',
    draw: (p) => p.rows([['CISG', 'United Nations', 'info'], ['UCP', 'ICC', 'good']], {m: 0}),
  },
  'wto-governments': {
    hook: 'WTO: states talk to states.',
    draw: (p) => p.rows([['your contract', 'not the WTO', 'info'], ['state and state', 'WTO', 'good']], {m: 0}),
  },
};

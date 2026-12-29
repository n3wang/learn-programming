export default {
  'silent-waiver': {
    hook: 'Say nothing three times: you said yes.',
    draw: ({q, chain}) => [chain([['target\nmissed × 3', 'info', 0, {z: 21}], ['no word', 'gray', 0, {z: 21}], ['right is lost', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'expert-report': {
    hook: 'Not a judge, but the judge listens.',
    draw: (p) => p.rows([['must they follow it?', 'no', 'good'], ['does it help?', 'very much', 'good']], {m: 0}),
  },
  'most-favoured': {
    hook: '"Best price" may be against the rules.',
    draw: ({q, chain}) => [chain([['"nobody gets less"', 'info', 0, {z: 21}], ['check: competition,\nfinance law', 'warn', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'adversarial-rank': {
    hook: 'Clause, letter, table, expert, fight.',
    draw: ({steps}) => steps(['use the clause', 'write an\nobjection', 'talk again', 'ask an expert', 'arbitration']),
  },
  'forum-shopping': {
    hook: 'Looking for the kind judge.',
    draw: ({q, chain}) => [chain([['court A, B, C …', 'info', 0, {z: 21}], ['takes the\nfriendly one', 'bad', 1, {z: 21}], ['forum-shopping', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'unfair-forum': {
    hook: 'Too far for the weak one.',
    draw: ({q, chain}) => [chain([['a far,\nstrange court', 'info', 0, {z: 21}], ['weak side\ncannot go', 'bad', 1, {z: 21}], ['not fair', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'exequatur': {
    hook: 'Take your paper to their judge.',
    draw: ({q, chain}) => [chain([['judgment\nat home', 'info', 0, {z: 21}], ['exequatur there', 'good', 1, {z: 21}], ['their assets', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'lawsuit-steps': {
    hook: 'Assets, court, freeze, win, collect.',
    draw: ({steps}) => steps(['do they have\nassets?', 'which court?', 'freeze', 'judgment', 'exequatur']),
  },
  'protection-steps': {
    hook: 'Vet, write, no waiver, tiers, details.',
    draw: ({steps}) => steps(['vet them', 'clear duties', 'no-waiver', 'talk, mediate,\narbitrate', 'seat, law,\nlanguage']),
  },
  'claim-analysis': {
    hook: 'Contract, court, assets, odds, decide.',
    draw: ({steps}) => steps(['read the clauses', 'court and law', 'where are assets?', 'cost, chance', 'decide']),
  },
  'extra-costs': {
    hook: 'You do not pay the judge.',
    draw: (p) => p.rows([['translation', 'extra cost', 'info', ''], ['travel', 'extra cost', 'info', ''], ['the judge\'s salary', 'not yours', 'good', 'l']], {m: 0}),
  },
  'awards-enforce': {
    hook: 'New York opens many doors.',
    draw: (p) => p.rows([['court judgment', 'needs exequatur', 'info'], ['award', 'New York Convention', 'good']], {m: 0}),
  },
  'loser-forum': {
    hook: 'The loser loves a slow court.',
    draw: ({q, chain}) => [chain([['"I will lose"', 'info', 0, {z: 21}], ['slow court', 'bad', 1, {z: 21}], ['years go by', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'no-clause': {
    hook: 'Still possible, but now you are angry.',
    draw: (p) => p.rows([['can we still agree\non arbitration?', 'yes', 'good'], ['is it easy?', 'no, not now', 'bad']], {m: 0}),
  },
  'awards-final': {
    hook: 'No second round.',
    draw: (p) => p.rows([['court', 'appeal, appeal', 'info'], ['award', 'final, few exceptions', 'good']], {m: 0}),
  },
  'proceeding-value': {
    hook: '80% of 50% is 40%.',
    draw: ({q, chain}) => [chain([['100,000 ×\n0.8 × 0.5', 'info', 0, {z: 21}], ['− 30,000', 'gray', 0, {z: 21}], ['+10,000', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'governing-law-factors': {
    hook: 'Signed where, done where, live where?',
    draw: (p) => p.rows([['signed?', 'where', 'good'], ['done?', 'where', 'good'], ['parties live?', 'where', 'good']], {m: 0}),
  },
  'turbine-arbitrator': {
    hook: 'A turbine needs one who knows turbines.',
    draw: (p) => p.rows([['judge', 'knows the law', 'info'], ['arbitrator', 'you choose one who\nknows turbines', 'good']], {m: 0}),
  },
};

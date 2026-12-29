import {box} from '../kit.js';

export default {
  'tribunal-merits': {
    hook: 'The Court watches, the tribunal decides.',
    draw: (p) => p.rows([['ICC Court', 'watches, checks', 'info', ''], ['tribunal', 'says who is right', 'good', 'l']], {m: 0}),
  },
  'paris-ambiguous': {
    hook: 'Is Paris the name or the place?',
    draw: ({q, chain}) => [chain([['"ICC arbitration\nin Paris"', 'info', 0, {z: 21}], ['is it the seat?', 'warn', 1, {z: 21}], ['a first fight', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'sole-arbitrator': {
    hook: 'Small case, one judge.',
    draw: (p) => p.rows([['300,000, simple', 'one', 'good'], ['50 million, hard', 'three', 'info']], {m: 0}),
  },
  'clause-steps': {
    hook: 'Model, choose, lawyer, check, sign.',
    draw: ({steps}) => steps(['ICC text', 'seat, number, law', 'ask a lawyer', 'check for doubts', 'sign']),
  },
  'refuse-terms': {
    hook: 'One says no: it goes on.',
    draw: ({q, chain}) => [chain([['does not sign', 'info', 0, {z: 21}], ['Court approves', 'good', 1, {z: 21}], ['it goes on', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'advance-costs': {
    hook: 'You want it? Pay both halves.',
    draw: ({rows, q}) => [rows([['your half', '120,000', 'info'], ['their half', '120,000 too', 'good']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, '240,000', 'good', {z: 20}))],
  },
  'emergency-arbitrator': {
    hook: 'No judge yet? Call the emergency one.',
    draw: ({q, chain}) => [chain([['no tribunal yet', 'info', 0, {z: 21}], ['urgent', 'gray', 0, {z: 21}], ['emergency\narbitrator', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'icc-stages': {
    hook: 'Ask, answer, judges, terms, talk, award.',
    draw: ({steps}) => steps(['Request', 'Answer', 'tribunal, advance', 'Terms of\nReference', 'hearings', 'checked award']),
  },
  'binding-rank': {
    hook: 'May, must try, advice, do it, final.',
    draw: ({steps}) => steps(['optional ADR', 'must mediate', 'DRB: advice', 'DAB: obey now', 'award']),
  },
  'mediation-steps': {
    hook: 'Ask, tell, yes, name, talk.',
    draw: ({steps}) => steps(['request', 'ICC tells them', 'they say yes', 'a neutral', 'talk']),
  },
  'institutional': {
    hook: 'Somebody looks after it.',
    draw: (p) => p.rows([['ad hoc', 'you do it all', 'info'], ['ICC', 'runs it, checks\nthe award', 'good']], {m: 0}),
  },
  'cheaper-clause': {
    hook: 'One is cheaper than three.',
    draw: (p) => p.rows([['three arbitrators', '3 fees', 'info'], ['one arbitrator', '1 fee', 'good', 'b']], {m: 0}),
  },
  'scrutiny': {
    hook: 'Checks the paper, not the winner.',
    draw: (p) => p.rows([['form', 'may change it', 'good'], ['who wins', 'only a hint', 'good']], {m: 0}),
  },
  'consent-award': {
    hook: 'A deal with teeth.',
    draw: (p) => p.rows([['simple deal', 'only a contract', 'info'], ['award by consent', 'can be enforced', 'good']], {m: 0}),
  },
  'docdex': {
    hook: 'Documents, experts: DOCDEX.',
    draw: ({q, chain}) => [chain([['bank against\nbank, on papers', 'info', 0, {z: 21}], ['DOCDEX', 'good', 1, {z: 21}], ['fast', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'mediator-outcome': {
    hook: 'Only words, until you sign.',
    draw: (p) => p.rows([['the mediator says', 'not binding', 'info'], ['you sign', 'a contract', 'good']], {m: 0}),
  },
  'dab-comply': {
    hook: 'Do it now, fight later.',
    draw: ({q, chain}) => [chain([['DAB decides', 'info', 0, {z: 21}], ['obey now', 'good', 1, {z: 21}], ['then\narbitration', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'award-month-ten': {
    hook: '2, plus 2, plus 6.',
    draw: ({q, chain}) => [chain([['month 2', 'info', 0, {z: 21}], ['+ 2', 'gray', 0, {z: 21}], ['+ 6', 'gray', 0, {z: 21}], ['month 10', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
};

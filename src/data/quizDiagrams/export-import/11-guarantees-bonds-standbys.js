import {box} from '../kit.js';

export default {
  'guarantee-applicant': {
    hook: 'Who asks the bank is the applicant.',
    draw: (p) => p.rows([['contractor', 'applicant', 'good', 'b'], ['bank', 'guarantor', 'info'], ['ministry', 'beneficiary', 'info']], {m: 0}),
  },
  'advance-guarantee': {
    hook: 'Paid early? Get a promise back.',
    draw: ({q, chain}) => [chain([['pays 20% first', 'info', 0, {z: 21}], ['no goods come', 'gray', 0, {z: 21}], ['advance payment\nguarantee', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'guarantee-fee': {
    hook: '10%, 1.2%, 2 years.',
    draw: ({q, chain}) => [chain([['8 m × 10%', 'info', 0, {z: 21}], ['× 1.2% × 2', 'gray', 0, {z: 21}], ['19,200', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'guarantee-order': {
    hook: 'Bid, advance, perform, retain, maintain.',
    draw: ({steps}) => steps(['bid', 'advance payment', 'performance', 'retention', 'maintenance']),
  },
  'demand-pay': {
    hook: 'Pay first, argue later.',
    draw: (p) => p.rows([['right demand', 'pays', 'good'], ['clear fraud', 'does not pay', 'info']], {m: 0}),
  },
  'surety-percent': {
    hook: 'Must prove it, so it can be big.',
    draw: (p) => p.rows([['on demand', '10%: risk of\nan unfair call', 'info'], ['only if proven', '30–40%: small risk', 'good']], {m: 0}),
  },
  'extend-or-pay': {
    hook: 'More time, or the money.',
    draw: ({q, chain}) => [chain([['"extend or pay"', 'info', 0, {z: 21}], ['no good choice', 'warn', 1, {z: 21}], ['extends', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'applicant-protection': {
    hook: 'Award, engineer, statement, nothing.',
    draw: ({steps}) => steps(['needs an award', 'needs an engineer', 'needs a statement', 'only a demand']),
  },
  'indirect-steps': {
    hook: 'Ask, counter, issue, demand, pay, back.',
    draw: ({steps}) => steps(['applicant asks', 'counter-guarantee', 'local bank issues', 'demand', 'local bank pays', 'gets it back']),
  },
  'tender-steps': {
    hook: 'Read, talk, protect, price, issue.',
    draw: ({steps}) => steps(['read the type', 'negotiate', 'ask for\nmore papers', 'add the fees', 'issue']),
  },
  'standby-commercial': {
    hook: 'One is the wheel, one is the spare.',
    draw: (p) => p.rows([['commercial', 'the normal way to pay', 'info'], ['standby', 'only if they fail', 'good']], {m: 0}),
  },
  'bond-title': {
    hook: 'Do not read the name, read the rule.',
    draw: (p) => p.rows([['the title', '"performance bond"', 'info'], ['when does it pay?', 'this tells you', 'good']], {m: 0}),
  },
  'urdg-statement': {
    hook: 'Say what they broke.',
    draw: ({q, chain}) => [chain([['demand', 'info', 0, {z: 21}], ['+', 'gray', 0, {z: 21}], ['"they broke this":\nyou may write\nit yourself', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'isp98': {
    hook: 'S for standby.',
    draw: (p) => p.rows([['UCP', 'commercial credits', 'info'], ['URDG', 'demand guarantees', 'info'], ['ISP98', 'standbys', 'good', 'b']], {m: 0}),
  },
  'missed-instalment': {
    hook: 'Miss one, lose the rest.',
    draw: ({q, cells}) => [cells(['Jan', 'Feb', 'March: missed', 'none', 'none'], {y: 55, h: 64, hide: [2, 3, 4], idx: false, m: 0, z: 14}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'no more drawings', 'bad', {z: 21}))],
  },
  'indirect-drawback': {
    hook: 'Two banks, two bills, a foreign law.',
    draw: (p) => p.rows([['fees', 'higher', 'good'], ['law', 'theirs: hard to\nstop a bad call', 'good']], {m: 0}),
  },
  'unfair-call-max': {
    hook: 'Only the demand one can bite.',
    draw: (p) => p.rows([['10% on demand', '1.2 m', 'good'], ['30% conditional', 'must be proven: 0', 'info']], {m: 0}),
  },
  'surety-issuers': {
    hook: 'The insurer goes and looks.',
    draw: (p) => p.rows([['bank', 'only reads papers', 'info'], ['insurer', 'can check: was\nit broken?', 'good', 'b']], {m: 0}),
  },
};

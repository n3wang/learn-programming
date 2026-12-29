import {box} from '../kit.js';

export default {
  'irrevocable': {
    hook: 'Nothing said: no way back.',
    draw: ({q, chain}) => [chain([['UCP 600, nothing said', 'info', 0, {z: 21}], ['irrevocable', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'advising-bank': {
    hook: 'Only the messenger.',
    draw: (p) => p.rows([['checks if it is real', 'yes', 'good'], ['must pay', 'no', 'good']], {m: 0}),
  },
  'back-to-back': {
    hook: 'Two credits: you owe the second.',
    draw: (p) => p.rows([['transfer', 'one credit goes on', 'info'], ['back-to-back', 'a new one, and\nyou owe it', 'good', 'b']], {m: 0}),
  },
  'bank-commitment': {
    hook: 'Tells, may, lends, must.',
    draw: ({steps}) => steps(['advising', 'nominated', 'negotiating', 'confirming']),
  },
  'no-document': {
    hook: 'No paper, no rule.',
    draw: ({q, chain}) => [chain([['"first-class\nquality"', 'info', 0, {z: 21}], ['which\npaper? none', 'gray', 0, {z: 21}], ['not looked at', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'about-ten': {
    hook: '"About" is ten up, ten down.',
    draw: (p) => p.rows([['− 10%', '225,000', 'good'], ['+ 10%', '275,000', 'good']], {m: 0}),
  },
  'email-only': {
    hook: 'You two agreed. The bank did not.',
    draw: ({q, chain}) => [chain([['email', 'info', 0, {z: 21}], ['bank does\nnot know', 'gray', 0, {z: 21}], ['late:\ndiscrepancy', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'beneficiary-steps': {
    hook: 'Compare, change, ship, check, early.',
    draw: ({steps}) => steps(['compare', 'ask for changes', 'ship', 'check papers', 'present early']),
  },
  'irrevocable-stages': {
    hook: 'Deal, ask, open, confirm, ship, pay, collect.',
    draw: ({steps}) => steps(['contract', 'buyer asks bank', 'bank opens', 'bank 2 confirms', 'ship, papers', 'check, pay', 'goods']),
  },
  'discrepancy-steps': {
    hook: 'Find, tell, repair, waiver, ask.',
    draw: ({steps}) => steps(['found, in 5 days', 'tell the exporter', 'repair', 'ask for a waiver', 'buyer decides']),
  },
  'documents-only': {
    hook: 'The bank does not open the box.',
    draw: (p) => p.rows([['papers', 'yes', 'good'], ['goods', 'no', 'info']], {m: 0}),
  },
  'defective-goods': {
    hook: 'Good papers: pay. Then go to court.',
    draw: (p) => p.rows([['bank', 'must pay', 'good'], ['buyer', 'uses the sale contract', 'good']], {m: 0}),
  },
  'groundnuts': {
    hook: 'The same nut, other words.',
    draw: ({rows, q}) => [rows([['credit', 'Coromandel groundnuts', 'info'], ['B/L', 'groundnut kernels', 'info']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'bank may refuse', 'good', {z: 20}))],
  },
  'fountan-pen': {
    hook: 'A small slip that hurts nobody.',
    draw: (p) => p.rows([['other goods name', 'discrepancy', 'bad', ''], ['"fountan pen"', 'a typing slip: ok', 'good', 'l']], {m: 0}),
  },
  'confirming-pays': {
    hook: 'Pays, and never asks it back.',
    draw: (p) => p.rows([['advising', 'does not pay', 'info', ''], ['negotiating', 'can ask it back', 'info', ''], ['confirming', 'never asks it back', 'good', 'l']], {m: 0}),
  },
  'twenty-one-days': {
    hook: '21 days after the ship.',
    draw: ({q, chain}) => [chain([['10 June', 'info', 0, {z: 21}], ['+ 21 days', 'gray', 0, {z: 21}], ['1 July', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'waiver-incentive': {
    hook: '500 less, 300 times.',
    draw: ({q, chain}) => [chain([['1,500 − 1,000', 'info', 0, {z: 21}], ['× 300', 'gray', 0, {z: 21}], ['150,000', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'eucp': {
    hook: 'The e only comes if you call it.',
    draw: (p) => p.rows([['"UCP 600"', 'paper rules only', 'good'], ['"UCP 600 + eUCP"', 'e-records too', 'info']], {m: 0}),
  },
  'red-clause': {
    hook: 'Red ink: money before the ship.',
    draw: ({q, chain}) => [chain([['money first', 'info', 0, {z: 21}], ['red clause', 'good', 1, {z: 21}], ['then ship', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
};

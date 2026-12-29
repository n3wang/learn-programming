import {t, box} from '../kit.js';

export default {
  'bill-of-lading': {
    hook: 'The paper is the cargo.',
    draw: (p) => p.rows([['receipt', 'goods are on board', 'info'], ['contract', 'carry them', 'info'], ['document of title', 'who owns them', 'good', 'b']], {m: 0}),
  },
  'trust-receipt': {
    hook: 'Take it, sell it, but it is mine.',
    draw: ({q, chain}) => [chain([['lender gives\nthe goods', 'info', 0, {z: 21}], ['trust receipt', 'good', 1, {z: 21}], ['money goes to\nthe lender', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'pledge-title': {
    hook: 'A pawn shop holds it, you own it.',
    draw: (p) => p.rows([['holds it', 'the lender', 'info'], ['owns it', 'the borrower', 'good']], {m: 0}),
  },
  'restore-eighty': {
    hook: 'The pledge fell, so the loan must fall.',
    draw: ({rows, q}) => [rows([['80% of 5.0 m', '4.0 m', 'info'], ['80% of 4.5 m', '3.6 m', 'good']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'pay 400,000', 'good', {z: 20}))],
  },
  'lc-steps': {
    hook: 'Promise, ship, papers, pay, collect.',
    draw: ({steps}) => steps(['bank gives LC', 'ship, B/L', 'show papers', 'bank pays', 'buyer collects']),
  },
  'dscr': {
    hook: 'Cash by debt.',
    draw: ({q, chain}) => [chain([['30', 'info', 0, {z: 21}], ['/ (15 + 5)', 'gray', 0, {z: 21}], ['1.50', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'forward-lender': {
    hook: 'A sure price, a sure payment.',
    draw: ({q, chain}) => [chain([['sells forward', 'info', 0, {z: 21}], ['cash is sure', 'good', 1, {z: 21}], ['debt is paid', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'repo-owner': {
    hook: 'Repo is a real sale.',
    draw: (p) => p.rows([['pledge', 'the borrower owns', 'info'], ['repo', 'the lender owns', 'good']], {m: 0}),
  },
  'prepay-discount': {
    hook: 'Money now is a bit less.',
    draw: ({q, chain}) => [chain([['6,000', 'info', 0, {z: 21}], ['/ 1.02', 'gray', 0, {z: 21}], ['5,882', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'variable-forward': {
    hook: 'Between floor and cap: the market.',
    draw: ({q, chain}) => [t(320, 38, 'floor 55, cap 67', {b: 1, z: 21, w: 600}), chain([['price 62', 'info', 0, {z: 21}], ['× 10,000 t', 'gray', 0, {z: 21}], ['620,000', 'good', 1, {z: 21}]], {y: 105, h: 80})],
  },
  'asset-cycle': {
    hook: 'Buy, make, finish, sell, cash.',
    draw: ({steps}) => steps(['buy', 'make', 'finished goods', 'sell on credit', 'cash']),
  },
  'wrong-way': {
    hook: 'Both fall on the same day.',
    draw: ({q, chain}) => [chain([['gold falls', 'info', 0, {z: 21}], ['miner is weak', 'bad', 1, {z: 21}], ['pledge is weak', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'carry-loss': {
    hook: 'The rate gave, the currency took.',
    draw: ({rows, q}) => [rows([['CNY: 35 m × 1.05 / 7.35', '5.00 m', 'good'], ['USD: 5 m × 1.01', '5.05 m', 'good']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, '− 50,000', 'bad', {z: 20}))],
  },
  'offtake-saving': {
    hook: 'The gap times the stock.',
    draw: ({q, chain}) => [chain([['9% − 3%', 'info', 0, {z: 21}], ['× 40 m', 'gray', 0, {z: 21}], ['2.4 m a year', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'put-spread-loss': {
    hook: 'The loss stops at 16.',
    draw: ({rows, q}) => [t(320, 32, 'sold a 20 put, bought a 16 put', {b: 1, z: 19, w: 600}), rows([['from 20 to 16', 'pays 4', 'good'], ['below 16', 'covered', 'info']], {heads: ['', ''], low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, '4 × 40,000 = 160,000', 'good', {z: 20}))],
  },
  'range-accrual': {
    hook: 'What part of the days gives 3%?',
    draw: ({q, chain}) => [chain([['3% − 1.5%', 'info', 0, {z: 21}], ['/ 5%', 'gray', 0, {z: 21}], ['30%', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'collar-strikes': {
    hook: 'Lower the cap, higher the floor.',
    draw: ({steps}) => steps(['cap 4.00', 'cap 3.50', 'cap 3.00', 'cap 2.66']),
  },
  'repo-commodity-steps': {
    hook: 'Value, cut, pay, reset, buy back.',
    draw: ({steps}) => steps(['discount', 'haircut', 'cash, title', 'reset', 'buy back']),
  },
  'security-rank': {
    hook: 'Own it, hold it, trust, nothing.',
    draw: ({steps}) => steps(['true sale', 'pledge', 'trust receipt', 'unsecured']),
  },
  'structured-finance': {
    hook: 'A loan with goods or options in it.',
    draw: (p) => p.rows([['plain loan', 'only a promise', 'info'], ['structured', '+ commodities,\nor derivatives', 'good']], {m: 0}),
  },
  'lc-documents': {
    hook: 'The bank reads papers, not boxes.',
    draw: (p) => p.rows([['the papers', 'right: it pays', 'good'], ['the goods', 'the bank does not look', 'info']], {m: 0}),
  },
  'repo-reset': {
    hook: 'Every two weeks: set it even again.',
    draw: ({q, chain}) => [chain([['price moves', 'info', 0, {z: 21}], ['cash ≠ goods', 'warn', 1, {z: 21}], ['reset', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'prepaid-collar': {
    hook: 'Cash now, with a floor and a cap.',
    draw: ({rows, q}) => [rows([['prepayment', 'cash today', 'info'], ['floor', 'bought put', 'good'], ['cap', 'sold call', 'good']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'zero-cost collar', 'good', {z: 20}))],
  },
  'offtake-appeal': {
    hook: 'Let the cheap money hold the oil.',
    draw: (p) => p.rows([['refinery money', '9%', 'info'], ['the partner\'s money', '3%', 'good']], {m: 0}),
  },
  'digital-dear': {
    hook: 'High copper, high interest.',
    draw: (p) => p.rows([['copper below the trigger', 'cheap loan', 'info'], ['copper at or above', 'dear loan', 'good']], {m: 0}),
  },
};

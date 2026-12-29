import {t, box} from '../kit.js';

export default {
  'deadlock-order': {
    hook: 'Each holds one key and wants the other.',
    draw: ({steps}) => steps(['T1 locks L1', 'T2 locks L2', 'T1 wants L2: blocks', 'T2 wants L1: blocks']),
  },
  'lu-study': {
    hook: 'Most bugs do not freeze. They break.',
    draw: ({rows}) => [t(320, 32, '105 real concurrency bugs', {b: 1, z: 19, w: 600}), rows([['deadlock', '31', 'info'], ['not deadlock', '74: atomicity, order', 'good']], {heads: ['', ''], m: 0})],
  },
  'atomicity-check-use': {
    hook: 'Check and use must be one bite.',
    draw: ({q, term}) => [term(20, 59, 370, 132, ['if (p != NULL)', '    {r|// other thread: p = NULL}', '    use(*p);'], {z: 20}), q(410, 75, 210, 100, box(410, 75, 210, 100, 'atomicity violation:\ncheck and\nuse were split', 'bad', {z: 21}))],
  },
  'order-violation': {
    hook: 'B came before A was ready.',
    draw: ({q, chain}) => [chain([['child reads\nmThread', 'info', 0, {z: 21}], ['still empty', 'bad', 1, {z: 21}], ['init assigns it', 'gray', 0, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'order violation: use came before init', 'bad', {z: 21}))],
  },
  'coffman-four': {
    hook: 'Four legs hold the deadlock table.',
    draw: (p) => p.rows([['mutual exclusion', 'yes', 'good'], ['hold and wait', 'yes', 'good'], ['no preemption', 'yes', 'good'], ['circular wait', 'yes', 'good'], ['spurious wakeup', 'not one of them', 'bad']], {m: 0}),
  },
  'lock-by-address': {
    hook: 'Everyone takes the low number first.',
    draw: ({rows, q}) => [rows([['any order', 'T1: A, B but T2: B, A', 'bad'], ['sorted by address', 'both: A, then B', 'good']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'no circular wait', 'good', {z: 20}))],
  },
  'trylock-livelock': {
    hook: 'Two polite people in a corridor.',
    draw: ({q, chain}) => [chain([['lock L1', 'info', 0, {z: 21}], ['try L2:\nfails', 'gray', 0, {z: 21}], ['unlock,\nretry', 'info', 0, {z: 21}], ['both do\nit again', 'warn', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'livelock: busy, but no progress', 'warn', {z: 21}))],
  },
};

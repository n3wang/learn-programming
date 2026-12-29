import {box} from '../kit.js';

export default {
  'local-leader': {
    hook: 'A boss in every city.',
    draw: (p) => p.rows([['one leader', 'write goes\nover the ocean', 'bad'], ['a leader here', 'write is done\nhere, sent later', 'good']], {m: 0}),
  },
  'offline-calendar': {
    hook: 'Your phone is its own boss.',
    draw: ({rows, q}) => [rows([['phone, no internet', 'takes the write', 'good'], ['later online', 'syncs with the others', 'good']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'each device is a leader', 'good', {z: 20}))],
  },
  'conflict-late': {
    hook: 'Both said yes. Then they met.',
    draw: ({q, chain}) => [chain([['A: ok, B: ok', 'info', 0, {z: 21}], ['they sync', 'gray', 0, {z: 21}], ['conflict found,\ntoo late to ask', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'winner-loses-data': {
    hook: 'One wins, one is thrown away.',
    draw: (p) => p.rows([['title = B', 'wins', 'good'], ['title = C', 'was "saved", now gone', 'bad']], {m: 0}),
  },
  'cart-union': {
    hook: 'The thing you removed comes back.',
    draw: (p) => p.rows([['cart 1', 'milk, eggs', 'info'], ['cart 2: eggs removed', 'milk', 'info'], ['1 + 2', 'milk, eggs again', 'bad']], {m: 0}),
  },
  'all-to-all': {
    hook: 'Many roads, or one.',
    draw: (p) => p.rows([['circle: one node dies', 'the chain is cut', 'bad'], ['all to all', 'go another way', 'good']], {m: 0}),
  },
  'overtaking': {
    hook: 'The update comes before the insert.',
    draw: ({q, chain}) => [chain([['insert at\nleader 1', 'info', 0, {z: 21}], ['slow line', 'gray', 0, {z: 21}], ['leader 2', 'info', 0, {z: 21}]], {y: 39, h: 80}), chain([['update at\nleader 3', 'info', 0, {z: 21}], ['fast line:\ncomes first', 'bad', 1, {z: 21}], ['leader 2', 'info', 0, {z: 21}]], {y: 135, h: 80})],
  },
};

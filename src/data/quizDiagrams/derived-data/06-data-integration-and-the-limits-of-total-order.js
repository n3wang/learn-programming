import {box} from '../kit.js';

export default {
  'many-tools': {
    hook: 'No knife cuts everything.',
    draw: (p) => p.rows([['orders, payments', 'database', 'good'], ['find words', 'search index', 'good'], ['reports', 'warehouse', 'good']], {m: 0}),
  },
  'two-write-paths': {
    hook: 'Two doors, two orders.',
    draw: ({rows, q}) => [rows([['database', 'X = 1, then X = 2', 'info'], ['index', 'X = 2, then X = 1', 'bad']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'nobody decides the order', 'bad', {z: 20}))],
  },
  'locks-vs-log': {
    hook: 'Hold the door, or number the letters.',
    draw: (p) => p.rows([['distributed transaction', 'locks, atomic commit', 'good'], ['log', 'order, retry\nthat is safe', 'good']], {m: 0}),
  },
  'partition-no-total': {
    hook: 'Two queues, no common first.',
    draw: ({rows, q}) => [rows([['partition 1', 'a, c, e', 'info'], ['partition 2', 'b, d', 'info']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'c before b? Nobody knows', 'good', {z: 20}))],
  },
  'total-order-consensus': {
    hook: 'One order means: all agree.',
    draw: ({q, chain}) => [chain([['total\norder', 'info', 0, {z: 21}], ['=\nconsensus', 'good', 1, {z: 21}], ['one leader\ndoes all', 'good', 1, {z: 21}], ['hard to\nscale', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'unfriend-message': {
    hook: 'The bad news travels faster.',
    draw: ({steps}) => steps(['she unfriends him', 'she writes to friends', 'message arrives first', 'he gets the notice']),
  },
};

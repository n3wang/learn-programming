import {t, box} from '../kit.js';

export default {
  'disk-vs-memory': {
    hook: 'Memory is a second, disk is a day.',
    draw: ({rows, q}) => [rows([['memory', '100 ns', 'info'], ['disk seek', '10 ms', 'info']], {low: 172, m: 0}), q(20, 184, 290, 50, box(20, 184, 290, 50, '10,000,000 / 100', 'good', {m: 1, z: 20})), q(330, 184, 290, 50, box(330, 184, 290, 50, '100,000 times', 'good', {z: 20}))],
  },
  'compress-first': {
    hook: 'Pack it small, then send it.',
    draw: (p) => p.rows([['compress', 'microseconds', 'good'], ['send over the ocean', 'milliseconds', 'bad']], {m: 0}),
  },
  'three-round-trips': {
    hook: 'Three times over the ocean.',
    draw: ({q, chain}) => [chain([['150 ms', 'info', 0, {z: 21}], ['150 ms', 'info', 0, {z: 21}], ['150 ms', 'info', 0, {z: 21}], ['450 ms', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'downtime-budget': {
    hook: 'Four minutes a month, three are gone.',
    draw: ({rows, q}) => [rows([['99.99% of 30 days', '4.3 min', 'good'], ['used', '3 min', 'info']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, '1.3 min left', 'good', {z: 20}))],
  },
  'chained-availability': {
    hook: 'Every link makes it weaker.',
    draw: ({q, chain}) => [chain([['99.99%', 'info', 0, {z: 21}], ['99.9%', 'info', 0, {z: 21}], ['99.9%', 'info', 0, {z: 21}], ['99.79%', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'average-qps': {
    hook: 'Users times reads, by a day.',
    draw: ({q}) => [t(320, 38, '20 million users, 50 reads each', {b: 1, z: 21, w: 600}), q(40, 60, 560, 75, box(40, 60, 560, 75, '1,000,000,000 / 100,000', 'good', {m: 1, z: 23})), q(40, 149, 560, 75, box(40, 149, 560, 75, '10,000 per second', 'good', {z: 23}))],
  },
  'server-headroom': {
    hook: 'Never plan for just enough.',
    draw: (p) => p.rows([['7,000 / 1,000', '7 servers', 'info'], ['one breaks, or we grow', '9 or 10', 'good']], {m: 0}),
  },
  'cache-twenty-percent': {
    hook: 'The top fifth.',
    draw: ({q, chain}) => [chain([['100\nmillion', 'info', 0, {z: 21}], ['20% = 20\nmillion', 'good', 1, {z: 21}], ['× 1 KB', 'gray', 0, {z: 21}], ['20 GB', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'storage-steps': {
    hook: 'Guess, users, posts, a day, all days.',
    draw: ({steps}) => steps(['write what\nyou assume', 'daily users', 'media posts a day', '× size = per day', '× days = total']),
  },
};

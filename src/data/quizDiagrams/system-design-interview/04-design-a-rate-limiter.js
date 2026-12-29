import {t, box} from '../kit.js';

export default {
  'client-limiter': {
    hook: 'Do not let the guest count the beer.',
    draw: (p) => p.rows([['in the client', 'easy to cheat', 'bad'], ['on the server', 'we decide', 'good']], {m: 0}),
  },
  'gateway-limiter': {
    hook: 'The guard is there already.',
    draw: (p) => p.rows([['build your own', 'two people, much work', 'bad'], ['gateway has it', 'switch it on', 'good']], {m: 0}),
  },
  'token-bucket': {
    hook: 'Save coins, spend them all at once.',
    draw: (p) => p.rows([['burst', 'ok, while there\nare tokens', 'good'], ['long time', 'only the refill rate', 'good']], {m: 0}),
  },
  'fixed-window-edge': {
    hook: 'End of one, start of the next.',
    draw: ({rows, q}) => [rows([['9:30 to 10:00', '100', 'info'], ['10:00 to 10:30', '100', 'info']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, '200 in one hour', 'bad', {z: 20}))],
  },
  'leaking-bucket': {
    hook: 'Drip, drip, drip.',
    draw: ({q, chain}) => [chain([['many at once', 'info', 0, {z: 21}], ['queue', 'gray', 0, {z: 21}], ['exactly 50\nper second', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'sliding-log-memory': {
    hook: 'A list of all, or two numbers.',
    draw: (p) => p.rows([['log', 'one time for\neach request', 'bad'], ['counter', 'just 2 numbers', 'good']], {m: 0}),
  },
  'redis-counters': {
    hook: 'Count in your head, not in the archive.',
    draw: (p) => p.rows([['SQL on disk', 'slow for each request', 'bad'], ['Redis', 'in memory,\ndeletes by itself', 'good']], {m: 0}),
  },
  'http-429': {
    hook: '"Too many. Come back in 30 seconds."',
    draw: ({rows}) => [t(320, 32, 'too many requests', {b: 1, z: 19, w: 600}), rows([['status', '429', 'good'], ['header', 'Retry-After: 30', 'good']], {heads: ['', ''], m: 0})],
  },
  'counter-race': {
    hook: 'Both saw nine.',
    draw: ({rows, q}) => [rows([['thread 1', 'reads 9, writes 10', 'info'], ['thread 2', 'reads 9, writes 10', 'bad']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'count in one step: INCR', 'good', {z: 20}))],
  },
  'sticky-limiter': {
    hook: 'Do not tie the guest to one table.',
    draw: (p) => p.rows([['sticky', 'server dies,\nits clients too', 'bad'], ['shared Redis', 'any server is fine', 'good']], {m: 0}),
  },
  'limiter-flow': {
    hook: 'Come, rules, count, decide.',
    draw: ({steps}) => steps(['request comes', 'load the rules', 'counters from Redis', 'pass it, or 429']),
  },
};

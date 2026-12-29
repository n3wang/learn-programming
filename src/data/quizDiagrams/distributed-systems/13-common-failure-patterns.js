import {t, box} from '../kit.js';

export default {
  'retry-storm': {
    hook: 'Push the door harder: it breaks.',
    draw: ({q, chain}) => [chain([['X', 'info', 0, {z: 21}], ['2X', 'bad', 1, {z: 21}], ['4X', 'bad', 1, {z: 21}], ['8X', 'bad', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'each failure comes back as new load', 'bad', {z: 21}))],
  },
  'jitter': {
    hook: 'Do not all come back at once.',
    draw: (p) => p.rows([['all wait 2 s', 'all come at 2 s', 'bad'], ['wait 1 to 3 s', 'they come one by one', 'good']], {m: 0}),
  },
  'zero-errors': {
    hook: 'No calls, no errors.',
    draw: ({rows, q}) => [rows([['normal', '1000 calls, 5 errors', 'info'], ['today', '0 calls, 0 errors', 'bad']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'watch the traffic too', 'good', {z: 20}))],
  },
  'ignored-401': {
    hook: '"Not my problem" was my problem.',
    draw: (p) => p.rows([['normal', '3% are 401', 'info'], ['after the release', '60% are 401', 'bad']], {m: 0}),
  },
  'three-models': {
    hook: 'Three coats, change one.',
    draw: ({q, chain}) => [t(320, 38, 'each can change alone', {b: 1, z: 21, w: 600}), chain([['API form', 'good', 1, {z: 21}], ['inside form', 'good', 1, {z: 21}], ['storage form', 'good', 1, {z: 21}]], {y: 105, h: 80})],
  },
  'optional-cache': {
    hook: 'Nice to have, then must have.',
    draw: (p) => p.rows([['at the start', '10% from the cache', 'info'], ['today', '95%: without\nit, all falls', 'bad']], {m: 0}),
  },
  'wrong-404': {
    hook: '"I cannot see him" is not "he is gone".',
    draw: ({q, chain}) => [chain([['user DB\ndown', 'info', 0, {z: 21}], ['404', 'bad', 1, {z: 21}], ['"user\ndeleted"', 'bad', 1, {z: 21}], ['all data\ndeleted', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'regression-traffic': {
    hook: 'Only noon in New York.',
    draw: (p) => p.rows([['recorded', 'English, daytime', 'info'], ['missing', 'Thai, Arabic, midnight', 'bad']], {m: 0}),
  },
  'backlog': {
    hook: 'The rain stops, the water stays.',
    draw: ({q, chain}) => [chain([['10 min stop', 'info', 0, {z: 21}], ['long queue', 'bad', 1, {z: 21}], ['hours to empty', 'bad', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'old work that nobody waits for', 'bad', {z: 21}))],
  },
  'second-system': {
    hook: 'The new house is never ready.',
    draw: (p) => p.rows([['old system', 'gets new features\neach week', 'info'], ['new system', 'runs behind,\nnever really used', 'bad']], {m: 0}),
  },
};

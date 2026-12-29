export default {
  'linked-list-order': {
    hook: 'First to come is not first in line.',
    draw: (p) => p.rows([['one thread', 'done first =\nfirst in the list', 'info'], ['many threads', 'that is not true', 'bad']], {m: 0}),
  },
  'order-matters': {
    hook: 'Must it be in order?',
    draw: (p) => p.rows([['no', 'just add at the end', 'good'], ['yes', 'more work, more locks', 'warn']], {m: 0}),
  },
  'transaction': {
    hook: 'All or nothing.',
    draw: (p) => p.rows([['all steps work', 'done', 'good'], ['one step fails', 'as if nothing happened', 'good']], {m: 0}),
  },
  'private-repository': {
    hook: 'Everyone fills their own basket.',
    draw: ({q, chain}) => [chain([['each\nthread', 'info', 0, {z: 21}], ['own list', 'good', 1, {z: 21}], ['one thread\njoins them', 'good', 1, {z: 21}], ['result', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'self-deadlock': {
    hook: 'I wait for myself.',
    draw: ({q, chain}) => [chain([['B() locks', 'info', 0, {z: 21}], ['calls A()', 'gray', 0, {z: 21}], ['A() wants\nthe\nsame lock', 'bad', 1, {z: 21}], ['waits\nfor ever', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'thread-safe-all': {
    hook: 'A lock on every spoon.',
    draw: (p) => p.rows([['everything has a lock', 'slow, false safety', 'bad'], ['lock what is shared', 'fast, clear', 'good']], {m: 0}),
  },
};

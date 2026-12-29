export default {
  'spin-self-deadlock': {
    hook: 'Knocking on the door you locked.',
    draw: ({q, chain}) => [chain([['A() has\nthe lock', 'info', 0, {z: 21}], ['calls B()', 'gray', 0, {z: 21}], ['B() spins\nfor ever', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'reentrant-lock': {
    hook: 'It is me again: come in.',
    draw: ({q, chain}) => [chain([['owner:\nme, 1', 'info', 0, {z: 21}], ['me\nagain: 2', 'good', 1, {z: 21}], ['leave: 1', 'good', 1, {z: 21}], ['leave:\n0, free', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'readers-writer': {
    hook: 'Many may read, one may paint.',
    draw: (p) => p.rows([['readers', 'many at once', 'good'], ['writer', 'alone', 'good']], {m: 0}),
  },
};

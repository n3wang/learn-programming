export default {
  'char-plus-one': {
    hook: 'Letters are numbers in a row: a + 1 = b.',
    draw: ({q, chain}) => [chain([['\'a\' = 97', 'info', 0, {m: 1, z: 21}], ['+ 1', 'gray', 0, {m: 1, z: 21}], ['98 = \'b\'', 'good', 1, {m: 1, z: 21}]], {y: 87, h: 80})],
  },
  'upper-already': {
    hook: 'Already tall? Nothing to do.',
    draw: (p) => p.rows([['\'a\'', '\'A\'', 'gray', ''], ['\'A\'', '\'A\' (no change)', 'good'], ['\'7\'', '\'7\' (no change)', 'good']], {heads: ['ch', 'Character.toUpperCase(ch)'], rm: 1, z: 22}),
  },
};

export default {
  'string-equals': {
    hook: '== asks "same object?", equals asks "same letters?"',
    draw: (p) => p.rows([['a == b', 'same object?\nmaybe, maybe not', 'warn'], ['a.equals(b)', 'same characters:\nalways correct', 'good']], {z: 21}),
  },
  'compare-to': {
    hook: 'Earlier in the dictionary = minus.',
    draw: (p) => p.rows([['"apple" vs "banana"', 'negative: a before b', 'good'], ['"cat" vs "cat"', '0', 'gray'], ['"dog" vs "cat"', 'positive', 'gray']]),
  },
};

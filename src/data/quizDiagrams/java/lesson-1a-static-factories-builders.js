export default {
  'boolean-valueof': {
    hook: 'valueOf may hand you the same one again.',
    draw: (p) => p.rows([['new Boolean(true) ×2', 'two objects', 'gray'], ['Boolean.valueOf(true) ×2', 'may be one object', 'good']], {z: 20, lw: 320}),
  },
  'parameter-order': {
    hook: 'Two doors that look the same: write names on them.',
    draw: (p) => p.rows([['new T(int, String)\nnew T(String, int)', 'easy to mix up', 'bad'], ['T.fromId(…)\nT.fromName(…)', 'clear', 'good', 'b']], {z: 20}),
  },
  'utility-private-constructor': {
    hook: 'Lock the door and put an alarm behind it.',
    draw: (p) => p.rows([['no constructor written', 'Java adds a public one', 'bad'], ['private Util() { throw … }', 'nobody gets in', 'good', 'b']], {z: 20, lw: 320}),
  },
  'abstract-not-enough': {
    hook: 'abstract blocks the parent, not the child.',
    draw: (p) => p.rows([['new Util()', 'blocked', 'info'], ['class Sub extends Util {}\nnew Sub()', 'works', 'bad']], {z: 20}),
  },
  'dependency-injection': {
    hook: 'Bring your own dictionary.',
    draw: (p) => p.rows([['static Lexicon en', 'one dictionary for all', 'bad'], ['new SpellChecker(lexicon)', 'any dictionary, and tests', 'good', 'b']], {z: 19}),
  },
};

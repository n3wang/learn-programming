import {box} from '../kit.js';

export default {
  'null-cheeses': {
    hook: 'An empty plate is fine. No plate breaks things.',
    draw: (p) => p.rows([['return null', 'if (cheeses != null) …\neverywhere', 'bad'], ['return List.of()', 'for-each just works', 'good', 'b']], {z: 20}),
  },
  'toarray-zero': {
    hook: 'Give it an empty box, it finds its own size.',
    draw: (p) => p.rows([['new Cheese[list.size()]', 'often slower', 'bad'], ['new Cheese[0]', 'fast enough, or faster', 'good', 'b']], {z: 20}),
  },
  'missing-javadoc': {
    hook: 'A signature without words is a map without names.',
    draw: (p) => p.rows([['int get(int i)', 'the signature, that is all', 'info', ''], ['the user asks', 'from 0? out of range?', 'bad']], {m: 0, z: 21}),
  },
  'throws-tag': {
    hook: '@throws … if …',
    draw: ({q, term}) => [term(20, 48, 600, 88, ['@throws IndexOutOfBoundsException', '        {?|if the index is out of range}'], {z: 20}), q(20, 172, 600, 60, box(20, 172, 600, 60, 'the condition: what you must avoid', 'good', {z: 21}))],
  },
};

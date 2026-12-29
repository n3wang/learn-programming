import {box} from '../kit.js';

export default {
  'generics-invariant': {
    hook: 'A box of cats is not a box of animals.',
    draw: (p) => p.rows([['String is an Object', 'yes', 'info', ''], ['List<String> is a\nList<Object>', 'no', 'bad']], {z: 21}),
  },
  'wildcard-vs-raw': {
    hook: '? = "I do not know, so I will not touch".',
    draw: (p) => p.rows([['Set s (raw)', 's.add(anything) works', 'bad', ''], ['Set<?> s', 'add is a compile error', 'good']], {z: 20}),
  },
  'suppress-narrow': {
    hook: 'A small plaster, and write why.',
    draw: ({q, term}) => [term(20, 48, 600, 88, ['{?|@SuppressWarnings("unchecked")} {d|// only Strings}', 'List<String> names = (List<String>) old;'], {z: 20}), q(20, 172, 600, 60, box(20, 172, 600, 60, 'on this one line, with a reason', 'good', {z: 21}))],
  },
  'diamond': {
    hook: 'The diamond reads the left side.',
    draw: (p) => p.rows([['Set<Lark> s = new HashSet();', 'warning: raw type', 'bad'], ['Set<Lark> s = new HashSet<>();', '<Lark> is inferred', 'good']], {lw: 370, z: 18}),
  },
  'arraystore': {
    hook: 'The array remembers what it was made for.',
    draw: ({q, chain}) => [chain([['Object[] o =\nnew Long[1]', 'info', 0, {m: 1, z: 21}], ['o[0] = "hi"', 'gray', 0, {m: 1, z: 21}], ['ArrayStore\nException', 'bad', 1, {m: 1, z: 21}]], {y: 87, h: 80})],
  },
  'chooser-list': {
    hook: 'Lists and generics are friends. Arrays are not.',
    draw: (p) => p.rows([['(T[]) choices.toArray()', 'unchecked warning', 'warn'], ['List<T> list', 'no warning', 'good', 'b']], {z: 20}),
  },
};

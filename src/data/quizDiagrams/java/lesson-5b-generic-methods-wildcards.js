import {t, box, arrow} from '../kit.js';

export default {
  'pushall-extends': {
    hook: 'You take from it: extends.',
    draw: ({q}) => [box(20, 75, 170, 100, 'Integers', 'info', {z: 22}), arrow(195, 125, 440, 125), box(450, 75, 170, 100, 'Stack\n<Number>', 'gray', {m: 1, z: 22}), t(320, 160, 'pushAll', {m: 1, z: 18}), q(170, 12, 300, 54, box(170, 12, 300, 54, 'Iterable<? extends E>', 'good', {m: 1, z: 20}))],
  },
  'popall-super': {
    hook: 'You put into it: super.',
    draw: ({q}) => [box(20, 75, 170, 100, 'Stack\n<Number>', 'gray', {m: 1, z: 22}), arrow(195, 125, 440, 125), box(450, 75, 170, 100, 'Objects', 'info', {z: 22}), t(320, 160, 'popAll', {m: 1, z: 18}), q(170, 12, 300, 54, box(170, 12, 300, 54, 'Collection<? super E>', 'good', {m: 1, z: 20}))],
  },
  'leak-varargs': {
    hook: 'Do not give the secret array away.',
    draw: ({q, term}) => [term(20, 31, 600, 122, ['static <T> T[] toArray(T... args) {', '  return args;', '}'], {z: 20}), q(20, 172, 600, 60, box(20, 172, 600, 60, 'it is really an Object[]: ClassCastException', 'bad', {z: 21}))],
  },
  'safevarargs': {
    hook: 'Just looking? Then it is safe.',
    draw: (p) => p.rows([['read the lists, copy out', '@SafeVarargs is right', 'good'], ['store or return the array', 'not safe', 'bad']], {m: 0, z: 20}),
  },
};

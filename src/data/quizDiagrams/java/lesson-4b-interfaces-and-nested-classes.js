import {box} from '../kit.js';

export default {
  'default-removeif': {
    hook: 'A new default moved in, without the lock.',
    draw: ({q, chain}) => [chain([['synchronized\nwrapper', 'info', 0, {z: 21}], ['gets removeIf()\nfor free', 'gray', 0, {z: 21}], ['it does not\ntake the lock', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'default-methods-when': {
    hook: 'Put the helpers in when you build it, not years later.',
    draw: (p) => p.rows([['when the interface is new', 'tested together', 'good', 'b'], ['years later', 'may break old classes', 'bad']], {m: 0, z: 21}),
  },
  'entry-static': {
    hook: 'Each entry drags the whole map along.',
    draw: (p) => p.rows([['class Entry', '+ hidden link to the map', 'bad'], ['static class Entry', 'key, value, next', 'good', 'b']], {z: 22}),
  },
  'iterator-inner': {
    hook: 'An iterator needs its collection: here inner is right.',
    draw: ({q, chain}) => [chain([['MyIterator', 'info', 0, {z: 21}], ['needs\nMySet.this', 'good', 1, {z: 21}], ['nonstatic\nis right', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'two-classes-one-file': {
    hook: 'Two files, one name: who comes first wins.',
    draw: (p) => p.rows([['javac Main.java Dessert.java', 'one answer', 'warn'], ['javac Dessert.java Main.java', 'another answer, or an error', 'bad']], {z: 17, lw: 330}),
  },
  'helper-classes': {
    hook: 'Put the helpers inside.',
    draw: ({q, term}) => [term(20, 41, 370, 168, ['class Test {', '  {?|private static class Utensil} { }', '  {?|private static class Dessert} { }', '}'], {z: 20}), q(410, 75, 210, 100, box(410, 75, 210, 100, 'one top-level\nclass per file', 'good', {z: 21}))],
  },
};

import {t, box, arrow} from '../kit.js';

export default {
  'static-factory-cost': {
    hook: 'A factory with a locked door has no children.',
    draw: (p) => p.rows([['has a name', 'advantage', 'gray'], ['may reuse an instance', 'advantage', 'gray'], ['may return a subtype', 'advantage', 'gray'], ['subclassing', 'hard: no public constructor', 'bad']], {m: 0, z: 18}),
  },
  'builder': {
    hook: 'Many options? Order like a sandwich: with this, with that, build.',
    draw: (p) => p.rows([['new Food(240, 8, 0, 0, 35 …)', 'which number is what?', 'bad'], ['setters', 'half-built for a while', 'bad'], ['.sodium(35).carbs(27).build()', 'Builder: readable, safe', 'good', 'b']], {lw: 330, z: 17}),
  },
  'enum-singleton': {
    hook: 'The enum guards the door by itself.',
    draw: (p) => p.rows([['private constructor', 'reflection and\nserialization can get in', 'warn'], ['enum { INSTANCE }', 'one, guaranteed', 'good']], {z: 19}),
  },
  'noninstantiable': {
    hook: 'Lock the constructor and throw away the key.',
    draw: (p) => p.rows([['abstract class Util', 'a subclass can be created', 'bad'], ['private Util() {\n  throw new AssertionError(); }', 'nobody can', 'good', 'b']], {lw: 340, z: 18}),
  },
  'inject-resource': {
    hook: 'Do not cook your own dictionary, let them bring one.',
    draw: ({q}) => [box(20, 30, 230, 70, 'SpellChecker makes\nits own dictionary', 'gray', {z: 18}), t(135, 125, 'stuck with one', {z: 17}), q(280, 25, 340, 200, box(290, 40, 130, 46, 'English', 'info', {z: 19}), box(290, 102, 130, 46, 'Spanish', 'info', {z: 19}), box(290, 164, 130, 46, 'fake, for tests', 'info', {z: 17}), arrow(425, 63, 472, 110), arrow(425, 125, 472, 125), arrow(425, 187, 472, 140), box(480, 85, 135, 80, 'constructor\n(Lexicon d)', 'good', {z: 19}))],
  },
  'autobox-loop': {
    hook: 'Long with a big L: a new box for every number.',
    draw: ({q, chain}) => [t(320, 38, 'Long sum = 0L;   sum += i;', {b: 1, z: 21, w: 600, m: 1}), chain([['unbox', 'info', 0, {z: 21}], ['add', 'info', 0, {z: 21}], ['new Long object', 'bad', 1, {z: 21}]], {y: 70, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'in every round: slow. Use long', 'bad', {z: 21}))],
  },
  'stack-leak': {
    hook: 'You left the room, but your coat still holds the seat.',
    draw: ({q, cells}) => [cells(['A', 'B', 'C'], {y: 55, h: 64}), q(20, 172, 290, 60, box(20, 172, 290, 60, 'popped, but the array\nstill points to C', 'bad', {z: 21})), q(330, 172, 290, 60, box(330, 172, 290, 60, 'elements[size] = null', 'good', {m: 1, z: 21}))],
  },
  'cleaner-no-promise': {
    hook: 'The cleaner may come tomorrow, or never.',
    draw: (p) => p.rows([['finalizer, cleaner', 'no idea when, or if', 'bad'], ['try-with-resources', 'now', 'good', 'b']], {m: 0, z: 22}),
  },
  'try-with-resources-suppressed': {
    hook: 'The first shout is kept, the second is written below it.',
    draw: ({q, chain}) => [chain([['body throws A', 'bad', 0, {z: 21}], ['close() throws B', 'warn', 0, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'you see A, with B as "suppressed"', 'good', {z: 21}))],
  },
  'equals-contract': {
    hook: 'Equal twins are still two people.',
    draw: (p) => p.rows([['reflexive, symmetric, transitive', 'in the contract', 'gray'], ['x.equals(null) is false', 'in the contract', 'gray'], ['equal means x == y', 'not in the contract', 'bad']], {lw: 350, m: 0, z: 19}),
  },
  'colorpoint': {
    hook: 'Do not BE a Point, HAVE a Point.',
    draw: (p) => p.rows([['ColorPoint extends Point', 'equals breaks:\none side says yes, one no', 'bad'], ['ColorPoint { Point p; Color c; }', 'composition: works', 'good', 'b']], {z: 19, lw: 330}),
  },
  'hashcode-missing': {
    hook: 'Twins need the same address, or the postman fails.',
    draw: ({q, chain}) => [chain([['put(a, "x")', 'info', 0, {m: 1, z: 21}], ['bucket 3', 'gray', 0, {z: 21}], ['get(b)', 'info', 0, {m: 1, z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'b equals a, but looks in bucket 11: null', 'bad', {z: 21}))],
  },
  'tostring': {
    hook: 'Give your object a name tag.',
    draw: (p) => p.rows([['without toString', 'PhoneNumber@1b6d3586', 'bad'], ['with toString', '707-867-5309', 'good']], {m: 0, rm: 1, z: 20}),
  },
  'clone-broken': {
    hook: 'Clone is broken. Copy it like a recipe: new Yum(yum).',
    draw: (p) => p.rows([['Cloneable, clone()', 'broken design', 'bad'], ['new Yum(yum)', 'copy constructor', 'good', 'b'], ['array.clone()', 'the one good use', 'warn']], {z: 20}),
  },
  'compare-overflow': {
    hook: 'Minus can jump over the edge.',
    draw: ({q, chain}) => [t(320, 38, '2,000,000,000 − (−2,000,000,000)', {b: 1, z: 21, w: 600, m: 1}), chain([['4 billion', 'info', 0, {z: 21}], ['int is full', 'gray', 0, {z: 21}], ['negative!', 'bad', 1, {z: 21}]], {y: 70, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'Integer.compare(a, b)', 'good', {m: 1, z: 21}))],
  },
};

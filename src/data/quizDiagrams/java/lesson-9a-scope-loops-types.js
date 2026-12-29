import {box, arrow} from '../kit.js';

export default {
  'declare-late': {
    hook: 'Meet the variable where it starts to work.',
    draw: (p) => p.rows([['Result r; … 40 lines … r =', 'what was r again?', 'bad'], ['Result r = compute();', 'declared where it is used', 'good', 'b']], {z: 19, lw: 320}),
  },
  'declare-before-try': {
    hook: 'Needed after the try? Then born before it.',
    draw: ({q, term}) => [term(20, 41, 370, 168, ['{?|Foo f = null;}', 'try { f = make(); }', 'catch (IOException e) { … }', 'f.use();'], {z: 20}), q(410, 75, 210, 100, box(410, 75, 210, 100, 'outside the\ntry block', 'good', {z: 21}))],
  },
  'nested-iterators': {
    hook: 'One suit per round, not one per card.',
    draw: ({q, term}) => [term(20, 59, 370, 132, ['while (i.hasNext())', ' while (j.hasNext())', '  add(i.next(), j.next());'], {z: 20}), q(410, 25, 210, 93, box(410, 25, 210, 93, 'i moves in every\ninner step', 'bad', {z: 21})), q(410, 132, 210, 93, box(410, 132, 210, 93, 'for (Suit s : suits)', 'good', {z: 21}))],
  },
  'iterator-reuse': {
    hook: 'The old i is still hanging around.',
    draw: (p) => p.rows([['while: i still lives', 'wrong i, no error', 'bad'], ['for (Iterator i = …; …)', 'i ends with the loop', 'good', 'b']], {z: 20}),
  },
  'threadlocal-string-key': {
    hook: 'Two people, same name, one locker.',
    draw: ({q}) => [box(20, 30, 180, 70, 'client A\n"user"', 'info', {z: 20}), box(20, 150, 180, 70, 'client B\n"user"', 'info', {z: 20}), arrow(205, 65, 293, 110), arrow(205, 185, 293, 140), q(300, 85, 150, 80, box(300, 85, 150, 80, 'same slot', 'bad', {z: 22})), q(465, 70, 155, 110, box(465, 70, 155, 110, 'use the object\nas the key:\nThreadLocal<T>', 'good', {z: 18}))],
  },
  'string-as-number': {
    hook: 'A number in a costume cannot do math.',
    draw: (p) => p.rows([['int a = 21;  a + a', '42', 'info', ''], ['"42" + "42"', '"4242"', 'bad'], ['Integer.parseInt("42")', '42', 'good', 'b']], {rm: 1, z: 20}),
  },
};

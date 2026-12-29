import {t, box, arrow, RED} from '../kit.js';

export default {
  'iterator-hasnext': {
    hook: 'Ask "is there more?" instead of falling off the end.',
    draw: (p) => p.rows([['without hasNext()', 'next(), next() … crash', 'gray', ''], ['the caller\'s loop', 'stopped by an exception', 'bad'], ['add hasNext()', 'a normal loop', 'good', 'b']], {m: 0, z: 20}),
  },
  'check-then-act': {
    hook: 'You looked, you turned around, it was gone.',
    draw: ({q}) => [box(20, 40, 180, 70, 'canProceed()\ntrue', 'info', {m: 1, z: 20}), arrow(205, 75, 433, 75), q(225, 25, 190, 45, t(320, 55, 'another thread!', {b: 1, z: 20, c: RED})), box(440, 40, 180, 70, 'proceed()', 'gray', {m: 1, z: 20}), q(60, 150, 520, 65, box(60, 150, 520, 65, 'state may have changed: do it in one call', 'bad', {z: 21}))],
  },
  'null-argument': {
    hook: 'null where it is forbidden: NullPointerException, by custom.',
    draw: (p) => p.rows([['wrong value (−1)', 'IllegalArgumentException', 'gray'], ['null', 'NullPointerException', 'good'], ['wrong index', 'IndexOutOfBounds', 'gray']], {z: 19}),
  },
  'retry-checked': {
    hook: 'Can you try again? Then it is checked.',
    draw: ({q, chain}) => [chain([['network fails', 'warn', 0, {z: 21}], ['caller waits,\ntries again', 'info', 0, {z: 21}], ['checked\nexception', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'unsupported-operation': {
    hook: 'This model has no such button.',
    draw: ({q, chain}) => [chain([['List.of(1, 2)', 'info', 0, {m: 1, z: 21}], ['.remove(0)', 'gray', 0, {m: 1, z: 21}], ['UnsupportedOperation\nException', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'illegal-state': {
    hook: 'No number would work? Then the deck is the problem.',
    draw: (p) => p.rows([['dealHand(13) with 5 cards', 'fails', 'bad'], ['dealHand(6) with 5 cards', 'fails too', 'bad'], ['so the problem is', 'the state: IllegalState', 'good']], {z: 18, lw: 330}),
  },
};

import {t, box} from '../kit.js';

export default {
  'implicit-conversion': {
    hook: 'The compiler helps without asking. Say explicit.',
    draw: ({q, chain}) => [chain([['array == 5', 'info', 0, {m: 1, z: 21}], ['Array(5) made\nin secret', 'warn', 1, {z: 21}], ['compiles, wrong', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'postfix-int': {
    hook: 'The dummy int is the mark of "after".',
    draw: (p) => p.rows([['++x', 'operator++()', 'info'], ['x++', 'operator++(int)', 'good']], {z: 24, rm: 1}),
  },
  'prefix-iterators': {
    hook: 'x++ must remember the old one: a copy.',
    draw: (p) => p.rows([['++it', 'just moves', 'good'], ['it++', 'copy, move,\nreturn the copy', 'warn']], {z: 23}),
  },
  'no-overload-and': {
    hook: 'Your own && always asks both.',
    draw: ({rows}) => [t(320, 32, 'if (p && p->x)', {b: 1, z: 19, w: 600, m: 1}), rows([['built in, p is null', 'stops at p', 'info', ''], ['overloaded', 'runs p->x too: crash', 'bad']], {heads: ['', ''], m: 0, z: 21})],
  },
  'new-operator-vs-operator-new': {
    hook: 'operator new buys the land, the new operator builds the house too.',
    draw: (p) => p.rows([['new T', '1. operator new\n2. constructor', 'good'], ['operator new(n)', 'memory only', 'info']], {z: 21}),
  },
  'end-placement': {
    hook: 'You built it in your own yard: take it down yourself.',
    draw: ({q, chain}) => [chain([['new (buf) T', 'info', 0, {m: 1, z: 21}], ['use it', 'gray', 0, {z: 21}], ['p->~T()', 'good', 1, {m: 1, z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'delete p would free memory it never had', 'bad', {z: 21}))],
  },
  'delete-array': {
    hook: '[] in, [] out.',
    draw: (p) => p.rows([['new T', 'delete', 'gray'], ['new T[n]', 'delete[]', 'good'], ['malloc', 'free', 'gray']], {z: 23, rm: 1}),
  },
};

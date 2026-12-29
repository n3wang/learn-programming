import {box} from '../kit.js';

export default {
  'sloppy-increment': {
    hook: 'Small box first, then the big box.',
    draw: ({steps}) => steps(['take the local\nlock, local + 1', 'did local reach S?', 'yes: glock, add to\nglobal, local = 0', 'release the local lock']),
  },
  'one-big-lock': {
    hook: 'Right, but one door.',
    draw: (p) => p.rows([['correct?', 'yes', 'good'], ['fast with many threads?', 'no, all wait at one lock', 'bad']], {m: 0}),
  },
  'threshold-s': {
    hook: 'Big S: fast, but late.',
    draw: (p) => p.rows([['small S', 'exact, slow', 'info'], ['big S', 'fast, get() is behind', 'good']], {m: 0}),
  },
  'malloc-under-lock': {
    hook: 'The rare exit is the one you forget.',
    draw: ({q, term}) => [term(20, 59, 370, 132, ['lock(&L);', 'p = malloc(..);', 'if (!p) { {?|unlock(&L);} return; }'], {z: 20}), q(410, 75, 210, 100, box(410, 75, 210, 100, 'an extra unlock\npath: easy to forget', 'warn', {z: 21}))],
  },
  'two-lock-queue': {
    hook: 'One door in, one door out.',
    draw: ({rows, q}) => [rows([['enqueue', 'tail lock', 'good'], ['dequeue', 'head lock', 'good']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'both at the same time; a dummy node sits between', 'good', {z: 20}))],
  },
  'bucket-locks': {
    hook: 'Many small doors.',
    draw: ({rows, q}) => [rows([['bucket 0', 'own lock', 'good'], ['bucket 1', 'own lock', 'good'], ['bucket 2', 'own lock', 'good']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'scales when the keys spread out', 'good', {z: 20}))],
  },
  'knuth-simple': {
    hook: 'Early optimization is the root of all evil.',
    draw: ({q, chain}) => [chain([['one simple lock', 'good', 1, {z: 21}], ['measure', 'info', 1, {z: 21}], ['only if slow:\nimprove', 'warn', 1, {z: 21}]], {y: 87, h: 80})],
  },
};

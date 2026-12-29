import {t, box} from '../kit.js';

export default {
  'one-copy': {
    hook: 'It looks like one copy.',
    draw: ({q, chain}) => [chain([['3 real copies', 'info', 0, {z: 21}], ['feels like one', 'good', 1, {z: 21}], ['each change\nat one moment', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'alice-bob': {
    hook: 'She told him, and he still sees the old one.',
    draw: ({rows, q}) => [rows([['Alice reads', 'final: 1 : 0', 'info'], ['Bob reads later', 'still playing', 'bad']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'new, then old: not allowed', 'bad', {z: 20}))],
  },
  'no-flip-back': {
    hook: 'Once new, always new.',
    draw: (p) => p.rows([['0, 0, 1, 1', 'fine', 'good'], ['0, 1, 0, 1', 'not allowed', 'bad']], {m: 0}),
  },
  'read-before-ok': {
    hook: 'It is done, only the "ok" is late.',
    draw: ({q, chain}) => [chain([['write x = 1', 'info', 0, {z: 21}], ['done in the DB', 'good', 1, {z: 21}], ['"ok" is on\nthe way', 'gray', 0, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'another client may read 1 now', 'good', {z: 21}))],
  },
  'lock-linearizable': {
    hook: 'All must see the same owner.',
    draw: ({rows, q}) => [rows([['node A: who has it?', 'node 1', 'good'], ['node B: who has it?', 'node 1', 'good']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'else: two leaders', 'good', {z: 20}))],
  },
  'username-lock': {
    hook: 'Taking a name is taking a lock.',
    draw: ({q, chain}) => [chain([['"ana" is free?', 'info', 0, {z: 21}], ['take it,\none step', 'good', 1, {z: 21}], ['the next\none gets no', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'two-channels': {
    hook: 'The order runs faster than the photo.',
    draw: ({rows, q}) => [rows([['photo', 'slow, to the storage', 'warn'], ['"make it small"', 'fast, by the queue', 'bad']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'worker reads the old photo, or none', 'bad', {z: 20}))],
  },
  'multi-leader-not-linear': {
    hook: 'Two bosses, two truths.',
    draw: ({rows, q}) => [rows([['leader 1', 'x = 1', 'info'], ['leader 2, now', 'x = 2', 'bad']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'they talk later: not linearizable', 'good', {z: 20}))],
  },
  'quorum-not-linear': {
    hook: 'The quorum is right, the order is not.',
    draw: ({rows}) => [t(320, 32, 'write x = 1 is still running', {b: 1, z: 19, w: 600}), rows([['A reads copies 1, 2', '1: new', 'info'], ['then B reads 2, 3', '0: old', 'bad']], {heads: ['', ''], m: 0})],
  },
  'cas-needs-consensus': {
    hook: 'Reading is easy. "Only if" is hard.',
    draw: (p) => p.rows([['read, write', 'quorum plus extra work', 'good'], ['compare-and-set', 'needs consensus', 'bad']], {m: 0}),
  },
};

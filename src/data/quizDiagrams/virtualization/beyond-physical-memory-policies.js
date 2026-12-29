import {t, box} from '../kit.js';

export default {
  'clock-steps': {
    hook: 'Used? One more chance.',
    draw: ({steps}) => steps(['look at the use bit', 'it is 1: set it to 0', 'move the hand on', 'it is 0: evict this page']),
  },
  'amat-disk': {
    hook: 'One slow trip kills the average.',
    draw: ({rows}) => [t(320, 32, '100 ns + 0.1 * 10 ms', {b: 1, z: 19, w: 600, m: 1}), rows([['memory part', '0.0001 ms', 'info'], ['disk part', '1 ms', 'bad']], {heads: ['', ''], m: 0})],
  },
  'belady-optimal': {
    hook: 'Throw out what you need last.',
    draw: (p) => p.rows([['page 0: needed next', 'keep', 'good'], ['page 1: soon', 'keep', 'good'], ['page 2: much later', 'evict', 'bad']], {m: 0}),
  },
  'belady-anomaly': {
    hook: 'Bigger, and worse?',
    draw: ({rows}) => [t(320, 32, 'the same page list, FIFO', {b: 1, z: 19, w: 600}), rows([['3 frames', '9 misses', 'info'], ['4 frames', '10 misses', 'bad']], {heads: ['', ''], m: 0})],
  },
  'lru-locality': {
    hook: 'Used now, used again.',
    draw: ({q, chain}) => [chain([['used a\nmoment ago', 'info', 0, {z: 21}], ['likely\nsoon again', 'good', 1, {z: 21}], ['keep it', 'good', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'throw out the one not used for the longest time', 'good', {z: 21}))],
  },
  'clock-use-bit': {
    hook: 'A clock hand and a small flag.',
    draw: (p) => p.rows([['use = 1', 'set to 0, go on', 'good'], ['use = 0', 'evict', 'bad']], {m: 0}),
  },
  'thrashing': {
    hook: 'All moving, no working.',
    draw: ({q, chain}) => [chain([['needs 12 GB', 'info', 0, {z: 21}], ['has 8 GB', 'gray', 0, {z: 21}], ['page in, page\nout, page in', 'bad', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'thrashing', 'bad', {z: 21}))],
  },
};

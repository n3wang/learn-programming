import {box} from '../kit.js';

export default {
  'pike-concurrent': {
    hook: 'At the same time is not enough.',
    draw: (p) => p.rows([['two strangers in two rooms', 'just at the same time', 'info'], ['share data, wait\nfor each other', 'concurrent', 'good']], {m: 0}),
  },
  'shared-vs-message': {
    hook: 'One table, or letters.',
    draw: (p) => p.rows([['shared memory', 'fast, no copy, but risky', 'good'], ['messages', 'copies, slower, safer', 'good']], {m: 0}),
  },
  'engines-share': {
    hook: 'One house: share. Other houses: write.',
    draw: (p) => p.rows([['engine threads', 'same memory', 'good'], ['multiplayer', 'messages over the net', 'good']], {m: 0}),
  },
  'critical-race': {
    hook: 'Who is first? Does it matter?',
    draw: (p) => p.rows([['race condition', 'order can change', 'warn'], ['critical race', 'and the result is wrong', 'bad']], {m: 0}),
  },
  'lost-update': {
    hook: 'Two read zero.',
    draw: ({rows, q}) => [rows([['thread 1', 'reads 0, writes 1', 'info'], ['thread 2', 'reads 0, writes 1', 'bad']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, '1, not 2', 'bad', {z: 20}))],
  },
  'lost-update-cores': {
    hook: 'Two cores can do it too.',
    draw: ({rows, q}) => [rows([['core 1', 'loads 0', 'info'], ['core 2, same time', 'loads 0', 'bad']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'yes, the same bug', 'good', {z: 20}))],
  },
  'overlap-order': {
    hook: 'Which was first? Both, a bit.',
    draw: (p) => p.rows([['one thread', 'A ends, then B starts', 'info'], ['two threads', 'A and B overlap:\nno "first"', 'bad']], {m: 0}),
  },
  'atomic-same-object': {
    hook: 'Only a hand in my pot counts.',
    draw: (p) => p.rows([['X is stopped by Y', 'fine', 'good'], ['X is stopped by X', 'broken', 'bad']], {m: 0}),
  },
  'mutex-serializes': {
    hook: 'One door, one at a time.',
    draw: ({q, chain}) => [chain([['3 threads', 'info', 0, {z: 21}], ['mutex', 'gray', 0, {z: 21}], ['1, then\n2, then 3', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
};

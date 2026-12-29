import {box} from '../kit.js';

export default {
  'batch-throughput': {
    hook: 'Nobody waits, so count the whole pile.',
    draw: (p) => p.rows([['online service', 'how fast is one answer?', 'info'], ['batch job', 'how long for\nall the data?', 'good']], {m: 0}),
  },
  'working-set-memory': {
    hook: 'Does the list of keys fit in your head?',
    draw: (p) => p.rows([['few different URLs', 'hash table in memory', 'good'], ['too many for RAM', 'sort, on disk', 'good']], {m: 0}),
  },
  'uniform-interface': {
    hook: 'All pipes have the same size.',
    draw: ({q, chain}) => [chain([['cat', 'info', 0, {z: 21}], ['bytes,\nlines', 'good', 1, {z: 21}], ['sort', 'info', 0, {z: 21}], ['bytes,\nlines', 'good', 1, {z: 21}], ['uniq', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'compute-near-data': {
    hook: 'Send the worker, not the boxes.',
    draw: (p) => p.rows([['task far from the block', 'copy 128 MB over\nthe network', 'bad'], ['task on the same machine', 'read it from\nthe local disk', 'good']], {m: 0}),
  },
  'shuffle-name': {
    hook: 'These cards are never mixed.',
    draw: (p) => p.rows([['cards', 'random', 'info'], ['MapReduce shuffle', 'split, sort, copy:\nalways the same', 'good']], {m: 0}),
  },
  'wait-for-upstream': {
    hook: 'Half a book is no book.',
    draw: ({q, chain}) => [chain([['job 1:\nall done?', 'info', 0, {z: 21}], ['yes: output\nis valid', 'good', 1, {z: 21}], ['job 2 starts', 'info', 0, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'job 1 failed: its half output is thrown away', 'bad', {z: 21}))],
  },
};

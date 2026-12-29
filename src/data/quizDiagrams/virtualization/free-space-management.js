import {t, box} from '../kit.js';

export default {
  'alloc-free-steps': {
    hook: 'Find, cut, give, look back, glue.',
    draw: ({steps}) => steps(['search the\nfree list', 'split the chunk', 'return the pointer\nafter the header', 'free: read\nthe header', 'join with free\nneighbors']),
  },
  'external-fragmentation': {
    hook: 'Many holes, none big enough.',
    draw: ({q, cells}) => [cells(['free 10', 'used', 'free 10', 'used', 'free 10'], {y: 55, h: 64, idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, '30 free, but a request for 20 fails', 'bad', {z: 21}))],
  },
  'coalesce': {
    hook: 'Glue the neighbors.',
    draw: (p) => p.rows([['before free', '10 | 10 | 10', 'info'], ['after coalescing', '30', 'good']], {m: 0}),
  },
  'header-before': {
    hook: 'The label sits just before.',
    draw: ({q, cells}) => [cells(['size, magic', 'your bytes …'], {y: 55, h: 64, hit: [0], idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'header = ptr - 8', 'good', {m: 1, z: 21}))],
  },
  'n-plus-8': {
    hook: 'Do not forget the label.',
    draw: ({q, chain}) => [chain([['N bytes', 'info', 0, {z: 21}], ['+ 8 header', 'good', 1, {z: 21}], ['N + 8 needed', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'best-fit': {
    hook: 'The smallest box that fits.',
    draw: ({rows}) => [t(320, 32, 'request: 15', {b: 1, z: 19, w: 600}), rows([['free 10', 'too small', 'bad'], ['free 20', 'take it', 'good'], ['free 30', 'too much left', 'gray']], {heads: ['', ''], m: 0})],
  },
  'buddy': {
    hook: 'Your buddy differs in one bit.',
    draw: ({rows, q}) => [t(320, 32, 'blocks of 8', {b: 1, z: 19, w: 600}), rows([['0000 and 1000', 'buddies: join', 'good']], {heads: ['', ''], low: 172, m: 1}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'both free: one block of 16, then look again', 'good', {z: 20}))],
  },
  'compaction-c': {
    hook: 'You cannot move a house when people have the address.',
    draw: ({q, chain}) => [chain([['int *p', 'info', 0, {m: 1, z: 21}], ['block at 100', 'gray', 0, {z: 21}], ['moved to 40', 'bad', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'p still says 100', 'bad', {z: 21}))],
  },
};

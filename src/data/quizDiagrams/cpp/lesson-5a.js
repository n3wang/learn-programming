import {t, box, arrow, GRAY} from '../kit.js';

export default {
  'address-of': {
    hook: '& = where does it live?',
    draw: ({q}) => [box(60, 90, 200, 80, 'a = 42', 'info', {m: 1, z: 25}), t(160, 70, '0x7ffe10', {m: 1, z: 19, c: GRAY}), arrow(400, 130, 268, 130), box(405, 90, 80, 80, '&a', 'gray', {m: 1, z: 25}), q(495, 90, 130, 80, box(495, 90, 130, 80, '0x7ffe10', 'good', {m: 1, z: 20}))],
  },
  'dereference': {
    hook: '* = go there and look.',
    draw: ({q}) => [box(40, 85, 150, 80, 'p', 'info', {m: 1, z: 26}), arrow(195, 125, 333, 125), box(340, 85, 130, 80, '42', 'gray', {m: 1, z: 26}), q(485, 85, 135, 80, box(485, 85, 135, 80, '*p = 42', 'good', {m: 1, z: 22}))],
  },
  'null-dereference': {
    hook: 'Do not visit a house without an address.',
    draw: (p) => p.rows([['p == nullptr', 'asking is fine', 'info'], ['*p when p is nullptr', 'undefined\nbehavior: crash', 'bad', 'b']], {z: 21}),
  },
  'new-heap': {
    hook: 'new builds on the heap.',
    draw: (p) => p.rows([['int x = 42;', 'stack: gone at }', 'info'], ['new int(42)', 'heap: until\nyou delete it', 'good']], {z: 21}),
  },
  'delete-after-new': {
    hook: 'Every new wants its delete.',
    draw: ({q, chain}) => [chain([['new int(42)', 'info', 0, {m: 1, z: 21}], ['use it', 'gray', 0, {z: 21}], ['delete p', 'good', 1, {m: 1, z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'forgotten = memory leak', 'bad', {z: 21}))],
  },
  'pointer-next-int': {
    hook: '+1 = the next house, not the next brick.',
    draw: ({q, cells}) => [cells(['p', 'p+1', '', ''], {y: 55, h: 64, hide: [1, 2, 3], idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'one int further: 4 bytes', 'good', {z: 21}))],
  },
  'arrow-operator': {
    hook: '-> = star, then dot.',
    draw: ({q}) => [t(320, 38, 'ptr->member', {b: 1, z: 21, w: 600, m: 1}), q(40, 92, 560, 100, box(40, 92, 560, 100, '(*ptr).member', 'good', {m: 1, z: 23}))],
  },
  'unique-ptr-owner': {
    hook: 'One owner. He goes, it goes.',
    draw: (p) => p.rows([['shared_ptr', 'many owners', 'gray'], ['unique_ptr', 'one owner, deletes\nat the end', 'good']], {z: 21}),
  },
  'prefer-make-unique': {
    hook: 'Let a smart pointer do the washing up.',
    draw: (p) => p.rows([['new + delete', 'easy to forget', 'bad'], ['make_unique<T>()', 'deletes by itself', 'good', 'b']], {z: 21}),
  },
};

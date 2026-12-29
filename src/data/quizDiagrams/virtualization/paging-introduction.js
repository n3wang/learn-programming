import {t, box} from '../kit.js';

export default {
  'paging-steps': {
    hook: 'Split, find, glue, read.',
    draw: ({steps}) => steps(['split: VPN and offset', 'PTBR + VPN: fetch the PTE', 'PFN + offset =\nphysical address', 'read the data']),
  },
  'same-size-frames': {
    hook: 'Same bricks, no holes.',
    draw: (p) => p.rows([['pieces of any size', 'holes nobody can use', 'bad'], ['all frames the same size', 'any free frame fits', 'good']], {m: 0}),
  },
  'va-21': {
    hook: 'First bits: page. Last bits: place.',
    draw: ({rows}) => [t(320, 32, '21 = 010101', {b: 1, z: 19, w: 600, m: 1}), rows([['first 2 bits: 01', 'VPN = 1', 'good'], ['last 4 bits: 0101', 'offset = 5', 'good']], {heads: ['', ''], m: 0})],
  },
  'offset-same': {
    hook: 'New house, same room.',
    draw: (p) => p.rows([['VPN', 'changes to PFN', 'good'], ['offset', 'stays the same', 'good']], {m: 0}),
  },
  'linear-table-size': {
    hook: 'One million lines, four bytes each.',
    draw: ({q, chain}) => [chain([['2^32 /\n2^12', 'info', 0, {m: 1, z: 21}], ['2^20\nentries', 'good', 1, {m: 1, z: 21}], ['x 4 bytes', 'good', 1, {m: 1, z: 21}], ['4 MB', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'valid-bit': {
    hook: 'Empty pages cost no RAM.',
    draw: (p) => p.rows([['code, heap, stack', 'valid = 1, has a frame', 'good'], ['the big gap', 'valid = 0, no frame', 'good']], {m: 0}),
  },
  'naive-paging-slow': {
    hook: 'Two trips for one thing.',
    draw: ({q, chain}) => [chain([['load x', 'info', 0, {z: 21}], ['1. read the PTE', 'warn', 1, {z: 21}], ['2. read x', 'warn', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'every access costs double', 'bad', {z: 21}))],
  },
};

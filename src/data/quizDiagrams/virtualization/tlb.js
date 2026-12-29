import {box} from '../kit.js';

export default {
  'tlb-hit-steps': {
    hook: 'Page number, look, go.',
    draw: ({steps}) => steps(['take the VPN', 'look in the TLB', 'hit: check rights,\nuse the PFN', 'miss: find PTE,\nfill, try again']),
  },
  'tlb-caches': {
    hook: 'A small note with the last addresses.',
    draw: (p) => p.rows([['06', '03', 'good'], ['07', '12', 'good']], {heads: ['VPN','PFN'], m: 1, rm: 1}),
  },
  'tlb-hit-skips': {
    hook: 'You know the way. No map.',
    draw: (p) => p.rows([['hit', 'PFN from the TLB, go', 'good'], ['miss', 'read the page\ntable first', 'bad']], {m: 0}),
  },
  'spatial-70': {
    hook: 'One miss, then the neighbors are free.',
    draw: ({q, cells}) => [cells(['miss', 'hit', 'hit', 'miss', 'hit', 'hit', 'hit'], {y: 55, h: 64, hit: [1, 2, 4, 5, 6], idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'many elements lie on the same page', 'good', {z: 21}))],
  },
  'software-tlb': {
    hook: 'The OS writes the note.',
    draw: ({q, chain}) => [chain([['miss', 'info', 0, {z: 21}], ['trap', 'bad', 1, {z: 21}], ['OS fills\nthe TLB', 'good', 1, {z: 21}], ['same instruction\nagain', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'asid': {
    hook: 'Put a name on it.',
    draw: (p) => p.rows([['10, process 1', '100', 'good'], ['10, process 2', '170', 'good']], {heads: ['VPN + ASID','PFN'], m: 1, rm: 1}),
  },
  'two-valid-bits': {
    hook: 'Same word, two meanings.',
    draw: (p) => p.rows([['TLB valid', 'this line holds\na translation', 'good'], ['PTE valid', 'this page belongs to you', 'good']], {m: 0}),
  },
};

import {t, box, line, INK} from '../kit.js';

export default {
  'sqrt-associative': {
    hook: 'You may move the brackets.',
    draw: ({q}) => [t(320, 38, '(a ∘ b) ∘ c = a ∘ (b ∘ c)', {b: 1, z: 21, w: 600, m: 1}), q(40, 92, 560, 100, box(40, 92, 560, 100, 'associative is enough', 'good', {z: 23}))],
  },
  'sqrt-build': {
    hook: 'The root of the root of the root: log log n.',
    draw: ({q, chain}) => [t(320, 38, 'block size', {b: 1, z: 21, w: 600}), chain([['65536', 'info', 0, {m: 1, z: 21}], ['256', 'good', 1, {m: 1, z: 21}], ['16', 'good', 1, {m: 1, z: 21}], ['4', 'good', 1, {m: 1, z: 21}]], {y: 70, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'log log n layers: O(n log log n)', 'good', {z: 21}))],
  },
  'three-parts': {
    hook: 'End piece, whole blocks, front piece.',
    draw: ({q}) => [...[0, 1, 2, 3].map((i) => box(20 + i * 152, 40, 144, 55, `block ${i + 1}`, 'gray', {z: 19})), line(100, 118, 560, 118, INK, {w: 5}), t(100, 142, 'l', {b: 1, z: 19}), t(560, 142, 'r', {b: 1, z: 19}), q(20, 155, 600, 75, box(20, 160, 180, 62, 'suffix', 'good', {z: 21}), box(230, 160, 180, 62, 'between', 'good', {z: 21}), box(440, 160, 180, 62, 'prefix', 'good', {z: 21}))],
  },
  'same-block': {
    hook: 'Same house: only the last bits differ.',
    draw: ({rows}) => [t(320, 32, 'block size 8 = 2³', {b: 1, z: 19, w: 600}), rows([['l', '1 0 1 | 0 0 1', 'info'], ['r', '1 0 1 | 1 1 0', 'info'], ['l xor r', '0 0 0 | 1 1 1 < 8', 'good']], {heads: ['', ''], z: 21, rm: 1, lw: 150})],
  },
  'sqrt-update': {
    hook: 'Repair one block: √n.',
    draw: ({q, chain}) => [chain([['a[i] changes', 'info', 0, {z: 21}], ['its block\n+ the index', 'good', 1, {z: 21}], ['O(√n)', 'good', 1, {m: 1, z: 21}]], {y: 87, h: 80})],
  },
};

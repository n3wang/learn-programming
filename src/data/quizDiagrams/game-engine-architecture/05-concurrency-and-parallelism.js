import {t, box} from '../kit.js';

export default {
  'no-shared-data': {
    hook: 'Two rooms, no common table.',
    draw: (p) => p.rows([['own arrays', 'nothing can go wrong', 'good'], ['same array', 'now it matters', 'bad']], {m: 0}),
  },
  'implicit-explicit': {
    hook: 'One faster cook, or two cooks.',
    draw: (p) => p.rows([['implicit', '1 stream, faster inside', 'good'], ['explicit', '2 or more streams', 'good']], {m: 0}),
  },
  'task-parallelism': {
    hook: 'Different jobs, same time.',
    draw: ({rows, q}) => [rows([['core 1', 'collision', 'info'], ['core 2', 'animation', 'info']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'task parallelism', 'good', {z: 20}))],
  },
  'simd-multiply': {
    hook: 'One order, four soldiers.',
    draw: ({q, cells}) => [t(320, 38, '1 instruction, 4 pairs', {b: 1, z: 21, w: 600}), cells(['a1·b1', 'a2·b2', 'a3·b3', 'a4·b4'], {y: 72, h: 64, idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'SIMD', 'good', {z: 21}))],
  },
  'misd-spare': {
    hook: 'Two do the same sum, then compare.',
    draw: ({rows, q}) => [rows([['unit 1', '42', 'info'], ['unit 2', '42', 'info']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'same: good. One breaks: the other goes on', 'good', {z: 20}))],
  },
  'manycore': {
    hook: 'Many ants, or a few horses.',
    draw: (p) => p.rows([['multicore, CPU', 'few, strong', 'good'], ['manycore, GPU', 'many, light', 'good']], {m: 0}),
  },
  'concurrent-one-core': {
    hook: 'One cook, two pots.',
    draw: (p) => p.rows([['concurrent?', 'yes', 'good'], ['parallel?', 'no: one at a time', 'bad']], {m: 0}),
  },
  'ilp-free': {
    hook: 'Faster, and you change nothing.',
    draw: ({q, chain}) => [chain([['old program,\n1 thread', 'info', 0, {z: 21}], ['pipeline\ninside the CPU', 'good', 1, {z: 21}], ['faster by\nitself', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
};

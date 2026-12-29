import {box} from '../kit.js';

export default {
  'hyperthread-parts': {
    hook: 'Two heads, one pair of hands.',
    draw: (p) => p.rows([['two of it', 'fetch, decode, registers', 'good'], ['only one', 'ALU, FPU, L1 cache', 'good']], {m: 0}),
  },
  'hyperthread-slower': {
    hook: 'Two hungry people, one plate.',
    draw: (p) => p.rows([['2 cores', 'each has its own ALUs', 'good'], ['1 core, 2 threads', 'they share: less in all', 'bad']], {m: 0}),
  },
  'smp-cores': {
    hook: 'Any desk is fine.',
    draw: ({rows, q}) => [rows([['thread A', 'any core', 'good'], ['thread B', 'any core', 'good']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'all cores are the same', 'good', {z: 20}))],
  },
  'cell-amp': {
    hook: 'A boss and other kinds of workers.',
    draw: (p) => p.rows([['PPU', 'runs the OS, gives work', 'good'], ['SPUs', 'other language, get work', 'good']], {m: 0}),
  },
};

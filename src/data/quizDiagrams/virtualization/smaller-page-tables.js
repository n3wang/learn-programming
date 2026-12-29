import {t, box} from '../kit.js';

export default {
  'two-level-walk': {
    hook: 'Directory, table, page.',
    draw: ({steps}) => steps(['top 4 bits:\npage directory', 'next 4 bits:\npage table, PFN', 'PFN and\noffset: 0x0DC0']),
  },
  'build-multilevel': {
    hook: 'Cut, skip, list.',
    draw: ({steps}) => steps(['cut the table\ninto pages', 'empty piece?\nDo not make it', 'the directory\nlists the rest']),
  },
  'linear-4mb': {
    hook: 'One million times four.',
    draw: ({q, chain}) => [t(320, 38, '2^20 x 4 bytes', {b: 1, z: 21, w: 600, m: 1}), chain([['32-bit, 4 KB pages', 'info', 0, {z: 21}], ['4 MB per process', 'good', 1, {z: 21}]], {y: 105, h: 80})],
  },
  'big-pages': {
    hook: 'Smaller table, emptier pages.',
    draw: (p) => p.rows([['page table', 'smaller', 'good'], ['inside each page', 'more wasted space', 'bad']], {m: 0}),
  },
  'invalid-pde': {
    hook: 'No chapter, no pages.',
    draw: (p) => p.rows([['PDE valid', 'a page of the page table', 'info'], ['PDE invalid', 'that page was never made', 'good']], {m: 0}),
  },
  'two-accesses': {
    hook: 'Small table, longer walk.',
    draw: (p) => p.rows([['linear', '1 access: PTE', 'info'], ['two levels', '2 accesses: PDE, PTE', 'warn']], {m: 0}),
  },
  'hybrid-base': {
    hook: 'The base shows the table, not the data.',
    draw: ({q, chain}) => [chain([['segment base', 'info', 0, {z: 21}], ['its page table', 'good', 1, {z: 21}], ['the pages', 'gray', 0, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'bounds: how many valid pages', 'good', {z: 21}))],
  },
  'inverted-table': {
    hook: 'Ask the frame: who lives here?',
    draw: ({rows, q}) => [rows([['frame 0', 'process A, page 7', 'good'], ['frame 1', 'process B, page 2', 'good']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'one table for the whole system', 'good', {z: 20}))],
  },
};

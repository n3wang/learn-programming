import {t, box} from '../kit.js';

export default {
  'hex-bytes': {
    hook: 'One sign, four bits.',
    draw: ({rows, q}) => [rows([['F', '1111', 'info'], ['7', '0111', 'info']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, '0xF7 = 1111 0111 = 1 byte', 'good', {m: 1, z: 20}))],
  },
  'twos-complement-zero': {
    hook: 'Only one nothing.',
    draw: (p) => p.rows([['sign and size', '0000 and 1000: +0 and −0', 'bad'], ['two\'s complement', 'only 0000', 'good']], {m: 0}),
  },
  'fixed-point-limit': {
    hook: 'The point is glued on.',
    draw: (p) => p.rows([['fixed', 'range and detail\nnever change', 'bad'], ['floating', 'the point can move', 'good']], {m: 0}),
  },
  'exponent-bias': {
    hook: 'Add 127, then nothing is negative.',
    draw: (p) => p.rows([['-126', '1', 'good'], ['0', '127', 'good'], ['127', '254', 'good']], {heads: ['exponent','saved as'], m: 1, rm: 1}),
  },
  'subnormal': {
    hook: 'Small steps down to zero.',
    draw: (p) => p.rows([['without', 'a − b = 0, but a ≠ b', 'bad'], ['with', 'a − b = 0 only if a = b', 'good']], {m: 0}),
  },
  'epsilon-vs-ulp': {
    hook: 'One fixed step, or a step that grows.',
    draw: (p) => p.rows([['epsilon', 'always the step at 1.0', 'good'], ['ULP', 'the step here: bigger\nfor big numbers', 'good']], {m: 0}),
  },
  'int-size-file': {
    hook: 'The same book, other page size.',
    draw: ({rows, q}) => [rows([['written: int = 4 bytes', 'score is at byte 4', 'info'], ['read: int = 8 bytes', 'looks at byte 8', 'bad']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'use int32_t', 'good', {z: 20}))],
  },
  'little-endian': {
    hook: 'The small end goes first.',
    draw: ({q, cells}) => [t(320, 38, '0xABCD1234', {b: 1, z: 21, w: 600, m: 1}), cells(['0x34', '0x12', '0xCD', '0xAB'], {y: 72, h: 64, hide: [0, 1, 2, 3], idx: false}), box(60, 172, 520, 60, 'lowest address is on the left', 'good', {z: 21})],
  },
  'swap-each-member': {
    hook: 'Turn each word, not the whole line.',
    draw: (p) => p.rows([['turn all bytes\nof the struct', 'members are mixed', 'bad'], ['turn each member alone', 'right', 'good']], {m: 0}),
  },
  'declare-vs-define': {
    hook: 'A name on the list, or the person in the room.',
    draw: (p) => p.rows([['extern int x;', 'declaration: no memory', 'good'], ['int x;', 'definition: memory', 'good']], {m: 0}),
  },
  'inline-header': {
    hook: 'Everyone has a private copy.',
    draw: (p) => p.rows([['normal function in .h', 'two copies: linker error', 'bad'], ['inline in .h', 'fine', 'good']], {m: 0}),
  },
  'file-static': {
    hook: 'Two Annas in two houses.',
    draw: ({rows, q}) => [rows([['foo.cpp: static int n', 'its own n', 'good'], ['bar.cpp: static int n', 'its own n', 'good']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'no error', 'good', {z: 20}))],
  },
  'bss-count': {
    hook: 'Do not save a million zeros.',
    draw: (p) => p.rows([['save the zeros', '1,000,000 bytes\nin the file', 'bad'], ['BSS', 'only "1,000,000"', 'good']], {m: 0}),
  },
  'return-local': {
    hook: 'The hotel room is not yours any more.',
    draw: ({q, chain}) => [chain([['return &local', 'info', 0, {z: 21}], ['frame is gone', 'bad', 1, {z: 21}], ['the next call\nwrites over it', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'why-heap': {
    hook: 'How many? You learn it later.',
    draw: (p) => p.rows([['global, stack', 'size known\nwhen compiling', 'info'], ['heap', 'size and life\nknown at run time', 'good']], {m: 0}),
  },
  'struct-alignment': {
    hook: 'The biggest one makes the rule.',
    draw: ({rows, q}) => [rows([['char', '1', 'info'], ['short', '2', 'info'], ['double', '8', 'info']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'the struct: 8', 'good', {z: 20}))],
  },
  'vpointer-bytes': {
    hook: 'A hidden note in each object.',
    draw: (p) => p.rows([['no virtual', 'only your data', 'info'], ['one virtual', '+ a pointer\nto the vtable', 'good']], {m: 0}),
  },
  'virtual-call': {
    hook: 'Follow the note to the list.',
    draw: ({q, chain}) => [chain([['pShape', 'info', 0, {z: 21}], ['vpointer', 'good', 1, {z: 21}], ['Circle\'s\nvtable', 'good', 1, {z: 21}], ['Circle::Draw', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
};

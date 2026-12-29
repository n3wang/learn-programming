import {t, box} from '../kit.js';

export default {
  'no-fpu': {
    hook: 'One tool does it all now.',
    draw: (p) => p.rows([['before', 'ALU, FPU, VPU', 'info'], ['today', 'VPU does all float math', 'good']], {m: 0}),
  },
  'wide-registers': {
    hook: 'A wide shelf for four boxes.',
    draw: (p) => p.rows([['GPR', '1 integer', 'info'], ['vector register', '4 floats side by side', 'good']], {m: 0}),
  },
  'stack-pointer': {
    hook: 'A finger on the last plate.',
    draw: (p) => p.rows([['push', 'SP goes down, then write', 'good'], ['pop', 'read, then SP goes up', 'good']], {m: 0}),
  },
  'latency-throughput': {
    hook: 'Five steps for one, one out each step.',
    draw: ({rows}) => [t(320, 32, '5 stages', {b: 1, z: 19, w: 600}), rows([['one instruction needs', '5 cycles', 'good'], ['a full pipeline gives', '1 per cycle', 'good']], {heads: ['', ''], m: 0})],
  },
  'mips-from-clock': {
    hook: 'Heartbeat is not speed.',
    draw: ({rows, q}) => [rows([['add', '1 cycle', 'info'], ['divide', 'many cycles', 'bad']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'GHz alone does not tell you', 'good', {z: 20}))],
  },
  'dram-refresh': {
    hook: 'A bucket with a hole.',
    draw: (p) => p.rows([['DRAM', 'charge leaks:\nfill it again', 'bad'], ['SRAM', 'holds while power is on', 'good']], {m: 0}),
  },
  'address-bus-32': {
    hook: '32 wires, that many doors.',
    draw: ({q, chain}) => [chain([['32 bits', 'info', 0, {z: 21}], ['2^32', 'good', 1, {z: 21}], ['4 GiB', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'intel-8088': {
    hook: 'A big head and a small mouth.',
    draw: (p) => p.rows([['registers, address', '16 bits', 'info'], ['data bus', '8 bits', 'good']], {m: 0}),
  },
  'fixed-vs-variable': {
    hook: 'All the same size, or as needed.',
    draw: (p) => p.rows([['RISC', 'each one 32 bits', 'good'], ['CISC', '1 to 15 bytes', 'good']], {m: 0}),
  },
  'cmp-flags': {
    hook: 'Subtract, look, forget.',
    draw: ({q, chain}) => [chain([['cmp a, b', 'info', 0, {z: 21}], ['a − b', 'gray', 0, {z: 21}], ['only flags:\nzero?\nminus?', 'good', 1, {z: 21}], ['number is\nthrown away', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'register-indirect': {
    hook: 'The address is written on my hand.',
    draw: ({q, chain}) => [t(320, 38, '*ptr', {b: 1, z: 21, w: 600, m: 1}), chain([['register:\n0x1000', 'info', 0, {z: 21}], ['go to 0x1000', 'good', 1, {z: 21}], ['value', 'info', 0, {z: 21}]], {y: 105, h: 80})],
  },
};

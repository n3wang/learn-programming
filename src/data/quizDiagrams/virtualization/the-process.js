import {box} from '../kit.js';

export default {
  'create-steps': {
    hook: 'Code, stack, heap, I/O, main.',
    draw: ({steps}) => steps(['load code\nand data', 'make the stack', 'make the heap', 'open stdin,\nstdout, stderr', 'jump to main']),
  },
  'state-path': {
    hook: 'Ready, run, wait, ready.',
    draw: ({steps}) => steps(['ready', 'running, asks for I/O', 'blocked', 'ready again']),
  },
  'many-cpus-illusion': {
    hook: 'One cook, it looks like many.',
    draw: ({q, cells}) => [cells(['A', 'B', 'C', 'A', 'B', 'C'], {y: 55, h: 64, idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'each one thinks it has its own CPU', 'good', {z: 21}))],
  },
  'mechanism-policy': {
    hook: 'How, or which?',
    draw: (p) => p.rows([['mechanism: how?', 'context switch', 'good'], ['policy: which one?', 'scheduler', 'info']], {m: 0}),
  },
  'blocked-io': {
    hook: 'Waiting for the disk.',
    draw: ({q, chain}) => [chain([['running', 'info', 0, {z: 21}], ['read the disk', 'gray', 0, {z: 21}], ['blocked', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'io-done-ready': {
    hook: 'Ready is not yet running.',
    draw: ({q, chain}) => [chain([['blocked', 'warn', 0, {z: 21}], ['I/O is\ndone', 'gray', 0, {z: 21}], ['ready', 'good', 1, {z: 21}], ['scheduler\npicks it', 'info', 1, {z: 21}]], {y: 87, h: 80})],
  },
};

import {box} from '../kit.js';

export default {
  'vax-page-life': {
    hook: 'Out, but still in the hallway.',
    draw: ({steps}) => steps(['resident, counts in the RSS', 'RSS full: oldest\npage goes out', 'waits on the clean\n/ dirty list', 'fault: taken back, no disk']),
  },
  'cow-fork-exec': {
    hook: 'Share until someone writes.',
    draw: ({steps}) => steps(['fork: shared,\nread-only', 'write: fault,\nmake a real copy', 'exec: just drop\nit, no copy']),
  },
  'vax-kernel-tables': {
    hook: 'The map itself can go to the cellar.',
    draw: (p) => p.rows([['table in physical memory', 'always takes RAM', 'bad'], ['table in kernel\nvirtual memory', 'can be swapped out', 'good']], {m: 0}),
  },
  'second-chance': {
    hook: 'Not in the trash yet.',
    draw: ({q, chain}) => [chain([['process FIFO', 'info', 0, {z: 21}], ['clean /\ndirty list', 'good', 1, {z: 21}], ['really evicted', 'gray', 0, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'needed again? Take it back, no disk', 'good', {z: 21}))],
  },
  'cow-lazy': {
    hook: 'Copy only when you must.',
    draw: (p) => p.rows([['fork, then exec', 'no page is copied', 'good'], ['fork, then write', 'only that page is copied', 'warn']], {m: 0}),
  },
  'kernel-logical': {
    hook: 'A straight line to the RAM.',
    draw: ({rows, q}) => [rows([['0xC0000000', '0x00000000', 'good'], ['0xC0001000', '0x00001000', 'good']], {low: 172, m: 1, rm: 1}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'side by side in real memory: good for DMA', 'good', {z: 20}))],
  },
  'linux-2q': {
    hook: 'Come twice, sit in front.',
    draw: ({q, chain}) => [chain([['first use', 'info', 0, {z: 21}], ['inactive\nlist', 'gray', 0, {z: 21}], ['used again', 'good', 1, {z: 21}], ['active\nlist', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'aslr': {
    hook: 'Every day the furniture moves.',
    draw: ({rows, q}) => [rows([['run 1: stack at', '0x7ffd3a..', 'good'], ['run 2: stack at', '0x7ffe91..', 'good']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'the attacker cannot guess the address', 'good', {z: 20}))],
  },
};

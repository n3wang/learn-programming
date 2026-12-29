import {box} from '../kit.js';

export default {
  'stride-steps': {
    hook: 'Lowest pass runs, then moves on.',
    draw: ({steps}) => steps(['stride = big\nnumber / tickets', 'pass starts the same for all', 'run the lowest pass', 'pass = pass + stride']),
  },
  'lottery-tickets': {
    hook: 'More tickets, more luck.',
    draw: (p) => p.rows([['A: 75 tickets', 'about 75% of the time', 'good'], ['B: 25 tickets', 'about 25%', 'good']], {m: 0}),
  },
  'stride-lowest': {
    hook: 'The one behind goes next.',
    draw: (p) => p.rows([['A: pass 200', 'waits', 'info'], ['B: pass 100', 'runs', 'good'], ['C: pass 160', 'waits', 'info']], {m: 0}),
  },
  'lottery-new-job': {
    hook: 'Come late? Just take tickets.',
    draw: (p) => p.rows([['stride', 'new pass = 0: runs\nalone for long', 'bad'], ['lottery', 'add tickets, done', 'good']], {m: 0}),
  },
  'cfs-vruntime': {
    hook: 'Who had the least?',
    draw: ({rows, q}) => [rows([['A: 30 ms', 'waits', 'info'], ['B: 12 ms', 'runs next', 'good'], ['C: 25 ms', 'waits', 'info']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'lowest vruntime', 'good', {m: 1, z: 20}))],
  },
};

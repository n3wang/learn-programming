import {box} from '../kit.js';

export default {
  'page-fault-steps': {
    hook: 'Where, room, fetch, mark, again.',
    draw: ({steps}) => steps(['disk address from the PTE', 'find a free frame, or evict', 'read the page,\nprocess sleeps', 'present = 1, PFN, try again']),
  },
  'swap-space': {
    hook: 'The cellar.',
    draw: (p) => p.rows([['RAM', 'small, fast:\npages in use', 'info'], ['swap on disk', 'big, slow: the\nother pages', 'good']], {m: 0}),
  },
  'present-bit': {
    hook: 'It is yours, but not here.',
    draw: (p) => p.rows([['valid 1, present 1', 'in RAM', 'info'], ['valid 1, present 0', 'on disk: page fault', 'good'], ['valid 0', 'not yours: error', 'bad']], {m: 0}),
  },
  'who-handles-fault': {
    hook: 'Hardware rings, the OS works.',
    draw: ({q, chain}) => [chain([['hardware sees\npresent = 0', 'info', 0, {z: 21}], ['OS handler', 'good', 1, {z: 21}], ['disk I/O', 'gray', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'fault-blocked': {
    hook: 'One sleeps, others work.',
    draw: (p) => p.rows([['process A', 'blocked, waits\nfor the disk', 'warn'], ['process B', 'runs on the CPU', 'good']], {m: 0}),
  },
  'watermarks': {
    hook: 'Clean up before it is full.',
    draw: (p) => p.rows([['free pages < low mark', 'page daemon starts', 'good'], ['free pages > high mark', 'it sleeps again', 'good']], {m: 0}),
  },
  'replacement-policy': {
    hook: 'Who must leave?',
    draw: ({q, cells}) => [cells(['page 3', 'page 7', 'page 1', 'page 9'], {y: 55, h: 64, idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'RAM is full: which one to evict?', 'good', {z: 21}))],
  },
};

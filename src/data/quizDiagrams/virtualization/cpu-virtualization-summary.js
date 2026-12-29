import {box} from '../kit.js';

export default {
  'limited-direct': {
    hook: 'Drive alone, but with brakes.',
    draw: (p) => p.rows([['direct', 'runs on the\nreal CPU: fast', 'good'], ['limited', 'modes, traps, timer:\nOS stays boss', 'good']], {m: 0}),
  },
  'fork-exec-gap': {
    hook: 'Time to change the clothes.',
    draw: ({q, chain}) => [chain([['fork()', 'info', 0, {m: 1, z: 21}], ['redirect, pipe', 'good', 1, {z: 21}], ['exec()', 'info', 0, {m: 1, z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'the shell works in this gap', 'good', {z: 21}))],
  },
  'mlfq-idea': {
    hook: 'Everyone starts at the top.',
    draw: (p) => p.rows([['new job', 'starts high', 'good'], ['uses much CPU', 'goes down', 'warn'], ['from time to time', 'all go up again', 'good']], {m: 0}),
  },
  'turnaround-vs-response': {
    hook: 'Finish early, or start early.',
    draw: (p) => p.rows([['shortest first', 'turnaround good,\nresponse bad', 'good'], ['round robin', 'response good,\nturnaround bad', 'warn']], {m: 0}),
  },
  'cache-affinity': {
    hook: 'Go back to your warm chair.',
    draw: (p) => p.rows([['same CPU', 'cache is warm: fast', 'good'], ['other CPU', 'cache is cold: slow', 'warn']], {m: 0}),
  },
  'gaming': {
    hook: 'The trick: sleep just before the bell.',
    draw: ({q, chain}) => [chain([['runs 99% of\nthe slice', 'info', 0, {z: 21}], ['short fake I/O', 'gray', 0, {z: 21}], ['stays on top', 'bad', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'takes more than a fair share', 'bad', {z: 21}))],
  },
};

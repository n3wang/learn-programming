import {t} from '../kit.js';

export default {
  'exec-steps': {
    hook: 'New code, clean room, go.',
    draw: ({steps}) => steps(['load the new\ncode and data', 'new heap\nand stack', 'jump in,\nwith argv']),
  },
  'shell-steps': {
    hook: 'Read, fork, exec, wait.',
    draw: ({steps}) => steps(['read the command', 'fork a child', 'child: exec the program', 'parent: wait']),
  },
  'fork-zero': {
    hook: 'The child gets zero.',
    draw: (p) => p.rows([['parent: fork() returns', '4711 (child\'s PID)', 'info'], ['child: fork() returns', '0', 'good']], {m: 0, rm: 1}),
  },
  'exec-no-return': {
    hook: 'A new brain, no way back.',
    draw: ({q, term}) => [term(20, 81, 600, 88, ['exec("wc");', '{r|printf("back?");}  {?|// never runs}'], {z: 20})],
  },
  'wait-order': {
    hook: 'The parent waits at the door.',
    draw: (p) => p.rows([['child runs first', 'child, then parent', 'good'], ['parent runs first', 'waits: child,\nthen parent', 'good']], {m: 0}),
  },
  'redirect-gap': {
    hook: 'Close 1, the next file gets 1.',
    draw: ({q, chain}) => [t(320, 38, 'wc > out', {b: 1, z: 21, w: 600, m: 1}), chain([['close(1)', 'info', 0, {m: 1, z: 21}], ['open("out")', 'good', 1, {m: 1, z: 21}], ['it is fd 1', 'good', 1, {z: 21}], ['exec wc', 'info', 0, {m: 1, z: 21}]], {y: 105, h: 80})],
  },
};

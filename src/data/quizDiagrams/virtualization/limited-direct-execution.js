import {t} from '../kit.js';

export default {
  'syscall-steps': {
    hook: 'Prepare, trap, work, return.',
    draw: ({steps}) => steps(['library puts number\nand arguments', 'trap', 'hardware saves\nregisters, kernel mode', 'OS does the work', 'return-from-trap']),
  },
  'timer-switch': {
    hook: 'Save A, load B, go.',
    draw: ({steps}) => steps(['hardware saves\nA\'s registers', 'OS: A into its\nPCB, load B', 'return-from-trap:\nB runs']),
  },
  'lde-native': {
    hook: 'The real CPU, with rules.',
    draw: (p) => p.rows([['"direct"', 'runs on the real CPU', 'good'], ['"limited"', 'modes, traps, timer', 'good']], {m: 0}),
  },
  'syscall-trap': {
    hook: 'Say the number at the counter.',
    draw: ({q, chain}) => [chain([['syscall\nnumber', 'info', 0, {z: 21}], ['trap', 'good', 1, {z: 21}], ['trap table', 'good', 1, {z: 21}], ['OS handler', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'no-timer': {
    hook: 'Nobody can stop it.',
    draw: ({rows}) => [t(320, 32, 'while (1) ;', {b: 1, z: 19, w: 600, m: 1}), rows([['no timer', 'OS never gets\nthe CPU back', 'bad'], ['timer', 'OS is back after some ms', 'good']], {heads: ['', ''], m: 0})],
  },
  'return-to-b': {
    hook: 'Trap from A, return to B.',
    draw: ({q, chain}) => [chain([['A trapped', 'info', 0, {z: 21}], ['switch()', 'gray', 0, {m: 1, z: 21}], ['return-from-trap', 'good', 1, {z: 21}], ['B runs', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
};

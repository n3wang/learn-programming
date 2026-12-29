import {t, box, line, arrow, curve, cross, tick, dot, person, disk, folder, lock, INK, GRAY, RED, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  'print-hello': {
    hook: 'The quotes stay in the code.',
    draw: ({q, term}) => [box(20, 80, 270, 90, 'print("Hello")', 'info', {m: 1, z: 25}), arrow(296, 125, 353, 125), q(360, 80, 260, 90, term(360, 80, 260, 90, ['Hello'], {z: 28}))],
  },
  'print-expression': {
    hook: 'No quotes: Python does the math first.',
    draw: (p) => p.rows([['print("4 * 3")', '4 * 3', 'gray', ''], ['print(4 * 3)', '12', 'good']], {rm: 1, z: 26}),
  },
  'newline-char': {
    hook: '\\n = new line.',
    draw: ({q, term}) => [box(20, 80, 270, 90, 'print("Hi\\nBye")', 'info', {m: 1, z: 23}), arrow(296, 125, 353, 125), q(360, 60, 260, 130, term(360, 60, 260, 130, ['Hi', 'Bye'], {z: 28}))],
  },
  'print-backslash': {
    hook: 'Type two to get one.',
    draw: (p) => p.rows([["print('\\\\')", '\\', 'good'], ["print('\\')", 'error: the quote\nis swallowed', 'bad']], {z: 24}),
  },
};

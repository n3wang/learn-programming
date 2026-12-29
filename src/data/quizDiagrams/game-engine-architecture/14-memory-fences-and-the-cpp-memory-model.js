import {t, box} from '../kit.js';

export default {
  'compiler-reorder': {
    hook: 'Alone, nobody sees the change.',
    draw: ({rows}) => [t(320, 32, 'g_data = 42; g_ready = 1;', {b: 1, z: 19, w: 600, m: 1}), rows([['for one thread', 'same result: allowed', 'good'], ['for the other', 'ready, but no data', 'bad']], {heads: ['', ''], m: 0})],
  },
  'volatile-not-enough': {
    hook: 'Reads it again, but in which order?',
    draw: (p) => p.rows([['volatile', 'reads memory each time', 'good'], ['the order for others', 'not promised', 'bad']], {m: 0}),
  },
  'call-is-barrier': {
    hook: 'Who knows what happens in there?',
    draw: ({q, chain}) => [chain([['write a', 'info', 0, {z: 21}], ['f(): may\nread all', 'good', 1, {z: 21}], ['write b', 'info', 0, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'the compiler cannot move them over it', 'good', {z: 21}))],
  },
  'mesi-invalid': {
    hook: 'My copy is old.',
    draw: (p) => p.rows([['M, E, S', 'my copy is good', 'info'], ['I', 'old: get it again', 'good']], {m: 0}),
  },
  'mesi-shortcuts': {
    hook: 'Fast letters come out of order.',
    draw: ({q, chain}) => [chain([['rules say: same', 'info', 0, {z: 21}], ['"I do it later",\nto be fast', 'good', 1, {z: 21}], ['others see\nanother order', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'ready-before-data': {
    hook: 'The bell rings before the food.',
    draw: (p) => p.rows([['g_ready: is in my cache', 'seen at once', 'bad'], ['g_data: must be fetched', 'seen later', 'bad']], {m: 0}),
  },
};

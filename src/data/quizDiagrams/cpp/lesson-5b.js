import {t, box, arrow, GREEN} from '../kit.js';

export default {
  'data-structure': {
    hook: 'Same things, other shelf.',
    draw: (p) => p.rows([['array', 'side by side', 'info'], ['map', 'by name', 'info'], ['all of them', 'ways to organize values', 'good']], {m: 0, z: 21}),
  },
  'array-fixed': {
    hook: 'The array is cut in stone.',
    draw: ({q, cells}) => [t(320, 38, 'int scores[5];', {b: 1, z: 21, w: 600, m: 1}), cells(['·', '·', '·', '·', '·'], {y: 72, h: 64}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'always 5: fixed at compile time', 'good', {z: 21}))],
  },
  'first-index': {
    hook: 'Counting starts at 0.',
    draw: ({q, cells}) => [t(320, 38, 'int scores[4];', {b: 1, z: 21, w: 600, m: 1}), cells(['0', '1', '2', '3'], {y: 72, h: 64, hide: [0, 1, 2, 3], idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'scores[0] is the first', 'good', {m: 1, z: 21}))],
  },
  'vector-grows': {
    hook: 'A vector is an array that eats and grows.',
    draw: ({q, chain}) => [chain([['{1, 2}', 'info', 0, {m: 1, z: 21}], ['push_back(3)', 'gray', 0, {m: 1, z: 21}], ['{1, 2, 3}', 'good', 1, {m: 1, z: 21}]], {y: 87, h: 80})],
  },
  'linked-node': {
    hook: 'Each one knows only the next: a treasure hunt.',
    draw: ({q, chain}) => [t(320, 38, 'a linked list', {b: 1, z: 21, w: 600}), chain([['value | next', 'good', 1, {z: 21}], ['value | next', 'good', 1, {z: 21}], ['value | nullptr', 'good', 1, {z: 21}]], {y: 105, h: 80})],
  },
  'random-access': {
    hook: 'An array jumps, a list walks.',
    draw: (p) => p.rows([['list: item 1000', '1000 steps', 'bad'], ['vector: item 1000', '1 step', 'good', 'b']], {m: 0, z: 22}),
  },
  'queue-fifo': {
    hook: 'A line at the bakery: first in, first out.',
    draw: ({q, chain}) => [chain([['in: 3', 'info', 0, {z: 21}], ['2', 'gray', 0, {z: 21}], ['1', 'gray', 0, {z: 21}], ['out: 1', 'good', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'FIFO', 'good', {z: 21}))],
  },
  'stack-lifo': {
    hook: 'A stack of plates: last in, first out.',
    draw: ({q}) => [t(110, 40, 'push 1, 2, 3', {b: 1, z: 20}), ...['3', '2', '1'].map((s, i) => box(200, 60 + i * 55, 190, 48, s, 'info', {m: 1, z: 22})), q(400, 60, 220, 160, arrow(403, 84, 443, 84, GREEN), box(450, 60, 160, 48, 'pop: 3', 'good', {m: 1, z: 21}), t(530, 175, 'LIFO', {b: 1, z: 30, c: GREEN}))],
  },
  'map-pairs': {
    hook: 'A map is a dictionary: word, meaning.',
    draw: (p) => p.rows([['"Ana"', '30', 'good', 'b'], ['"Ben"', '25', 'good', 'b']], {heads: ['key', 'value'], rm: 1, z: 23}),
  },
  'set-unique': {
    hook: 'A set is a club: nobody gets in twice.',
    draw: ({q, chain}) => [chain([['insert 2, 1, 1', 'info', 0, {m: 1, z: 21}], ['{1, 2}', 'good', 1, {m: 1, z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'unique and sorted', 'good', {z: 21}))],
  },
  'default-vector': {
    hook: 'Not sure? Take a vector.',
    draw: (p) => p.rows([['push and pop at one end', 'stack', 'gray'], ['look up by key', 'map', 'gray'], ['just a list', 'vector', 'good']], {m: 0, z: 21}),
  },
  'lookup-map': {
    hook: 'Look it up? Map.',
    draw: ({q, chain}) => [chain([['"Ana"', 'info', 0, {z: 21}], ['map /\nunordered_map', 'good', 1, {z: 21}], ['30', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
};

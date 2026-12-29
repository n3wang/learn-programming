import {box} from '../kit.js';

export default {
  'copy-user-db': {
    hook: 'Bring the phone book with you.',
    draw: (p) => p.rows([['ask the live DB\nfor each event', 'slow, DB overloaded', 'bad'], ['copy the DB next to the log', 'fast, same\nresult each time', 'good']], {m: 0}),
  },
  'key-as-address': {
    hook: 'The key is the address on the letter.',
    draw: ({q, chain}) => [chain([['mapper A:\nuser 7', 'info', 0, {z: 21}], ['reducer for 7', 'good', 1, {z: 21}], ['mapper B:\nuser 7', 'info', 0, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'same key, same reducer', 'good', {z: 21}))],
  },
  'hot-key': {
    hook: 'The bus leaves when the last one is in.',
    draw: ({rows, q}) => [rows([['reducer 1', 'done', 'good'], ['reducer 2', 'done', 'good'], ['reducer 3: a celebrity', 'still busy', 'bad']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'the whole job waits', 'bad', {z: 20}))],
  },
  'broadcast-join': {
    hook: 'The small list goes to everyone.',
    draw: ({q, chain}) => [chain([['small table', 'info', 0, {z: 21}], ['in the memory\nof every mapper', 'good', 1, {z: 21}], ['big table,\npiece by piece', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'partitioned-join': {
    hook: 'Cut both cakes the same way.',
    draw: (p) => p.rows([['both sides cut the same', 'needed before', 'good'], ['each mapper loads', 'only its own small piece', 'good']], {m: 0}),
  },
  'map-side-order': {
    hook: 'No shuffle, no new order.',
    draw: (p) => p.rows([['reduce-side join', 'sorted by the join key', 'good'], ['map-side join', 'stays like the big input', 'good']], {m: 0}),
  },
};

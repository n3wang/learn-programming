import {box} from '../kit.js';

export default {
  'append-fast': {
    hook: 'Just write on the last line.',
    draw: ({q, cells}) => [cells(['a', 'b', 'c', 'new'], {y: 55, h: 64, hit: [3], idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'no search, no rewrite', 'good', {z: 21}))],
  },
  'db-get-slow': {
    hook: 'Read the whole book for one word.',
    draw: ({rows, q}) => [rows([['1,000 rows', 'read 1,000', 'good'], ['1,000,000 rows', 'read 1,000,000', 'bad']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'O(n)', 'bad', {z: 20}))],
  },
  'index-tradeoff': {
    hook: 'Faster to find, slower to write.',
    draw: (p) => p.rows([['read', 'faster', 'good'], ['write', 'slower: index\nchanges too', 'warn']], {m: 0}),
  },
  'bitcask-map': {
    hook: 'The map tells where, not what.',
    draw: (p) => p.rows([['kitty', 'byte 1024 in the file', 'good'], ['dog', 'byte 64 in the file', 'good']], {heads: ['key in memory','in the map'], m: 1}),
  },
  'keys-in-memory': {
    hook: 'Keys in the head, values in the cellar.',
    draw: (p) => p.rows([['all keys', 'must fit in RAM', 'good'], ['values', 'may be much\nbigger, on disk', 'good']], {m: 0}),
  },
  'hash-no-range': {
    hook: 'A hash throws the order away.',
    draw: ({rows, q}) => [rows([['kitty01', 'place 77', 'info'], ['kitty02', 'place 3', 'info'], ['kitty03', 'place 912', 'info']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'a range: look up each key alone', 'bad', {z: 20}))],
  },
  'sparse-index': {
    hook: 'Between A and C you find B.',
    draw: ({q, cells}) => [cells(['hand: 100', 'handbag', 'handle', 'hat: 180'], {y: 55, h: 64, hide: [1, 2], idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'sorted: jump to 100, read a little', 'good', {z: 21}))],
  },
  'memtable-wal': {
    hook: 'RAM is quick, the log is safe.',
    draw: (p) => p.rows([['memtable', 'sorted, in memory', 'good'], ['write-ahead log', 'on disk, for a crash', 'good']], {m: 0}),
  },
  'bloom-filter': {
    hook: '"Surely not here": go home.',
    draw: ({q, chain}) => [chain([['key not there', 'info', 0, {z: 21}], ['Bloom filter\nsays no', 'good', 1, {z: 21}], ['no segment\nis read', 'good', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'without it: look in all segments', 'good', {z: 21}))],
  },
};

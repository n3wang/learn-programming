import {box} from '../kit.js';

export default {
  'term-lookups': {
    hook: 'Two words, two helpers.',
    draw: ({rows, q}) => [rows([['leaf 1', 'pages with "cat"', 'good'], ['leaf 2', 'pages with "dog"', 'good']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'the root takes what is in both', 'good', {z: 20}))],
  },
  'scatter-latency': {
    hook: 'Four hands, one job.',
    draw: (p) => p.rows([['one machine', '30 s', 'info'], ['30 machines, one part each', 'about 1 s', 'good']], {m: 0}),
  },
  'leaf-shard-merge': {
    hook: 'Each did it all, on its part.',
    draw: ({rows, q}) => [rows([['shard 1', 'pages with cat and dog', 'good'], ['shard 2', 'pages with cat and dog', 'good']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'the root just adds the lists', 'good', {z: 20}))],
  },
  'patent-modulo': {
    hook: 'New ones must not all go to the last box.',
    draw: (p) => p.rows([['0–100000, 100001–', 'all new ones in\nthe last shard', 'bad'], ['id % shards', 'spread out', 'good']], {m: 0}),
  },
  'too-many-leaves': {
    hook: 'More cooks, waiting for the slowest.',
    draw: (p) => p.rows([['work per leaf', 'gets smaller', 'good'], ['cost per request', 'stays', 'bad'], ['the slowest leaf', 'more likely', 'bad']], {m: 0}),
  },
  'five-leaves': {
    hook: 'Five dice, five chances for bad luck.',
    draw: ({q, chain}) => [chain([['1 leaf: 1%', 'info', 0, {z: 21}], ['5 leaves', 'gray', 0, {z: 21}], ['about 5%', 'bad', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, '1 − 0.99^5', 'good', {m: 1, z: 21}))],
  },
  'p99-leaves': {
    hook: 'Rare times many is often.',
    draw: (p) => p.rows([['1 leaf', '1 of 100 is slow', 'info'], ['100 leaves', '63 of 100 are slow', 'bad']], {m: 0}),
  },
  'replicate-leaf': {
    hook: 'Every part needs a spare.',
    draw: (p) => p.rows([['leaf 2 has 1 copy', 'it dies: all\nrequests fail', 'bad'], ['leaf 2 has 3 copies', 'update one by\none, more traffic', 'good']], {m: 0}),
  },
};

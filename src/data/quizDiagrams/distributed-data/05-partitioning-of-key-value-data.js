import {t, box} from '../kit.js';

export default {
  'replication-not-enough': {
    hook: 'Ten copies of a big book: still big.',
    draw: (p) => p.rows([['replicate', 'each node has all 10 TB', 'info'], ['partition', 'each node has 1 TB', 'good']], {m: 0}),
  },
  'random-nodes': {
    hook: 'In which drawer? Look in all.',
    draw: (p) => p.rows([['random', 'ask every node', 'bad'], ['by a rule', 'go to one node', 'good']], {m: 0}),
  },
  'sensor-hotspot': {
    hook: 'All write into "today".',
    draw: (p) => p.rows([['key = time', 'all sensors,\none partition', 'bad'], ['key = sensor, time', 'spread out', 'good']], {m: 0}),
  },
  'hash-vs-range': {
    hook: 'Even, but mixed up.',
    draw: (p) => p.rows([['key range', 'range query is\neasy, hot spots', 'good'], ['hash', 'load is even,\nrange is lost', 'good']], {m: 0}),
  },
  'cassandra-key': {
    hook: 'First part picks the drawer, second part sorts it.',
    draw: ({rows}) => [t(320, 32, '(user_id, time)', {b: 1, z: 19, w: 600, m: 1}), rows([['user_id', 'hash: picks\nthe partition', 'good'], ['time', 'sorted inside:\nranges work', 'good']], {heads: ['', ''], m: 0})],
  },
  'java-hashcode': {
    hook: 'Today 5, tomorrow 9.',
    draw: ({rows, q}) => [rows([['process 1: hash("a")', '5', 'info'], ['process 2: hash("a")', '9', 'bad']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'the same key goes to another place', 'bad', {z: 20}))],
  },
  'celebrity-key': {
    hook: 'Same name, same door.',
    draw: ({q, chain}) => [chain([['1 million reads\nof "star"', 'info', 0, {z: 21}], ['same hash', 'bad', 1, {z: 21}], ['one partition', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'random-suffix': {
    hook: 'Write in 100 boxes, read 100 boxes.',
    draw: (p) => p.rows([['write', 'spread over\nstar_00 … star_99', 'good'], ['read', 'fetch all 100 and add', 'bad'], ['also', 'remember which\nkeys are split', 'warn']], {m: 0}),
  },
};

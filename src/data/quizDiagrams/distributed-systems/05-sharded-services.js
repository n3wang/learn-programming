import {t} from '../kit.js';

export default {
  'replicated-cache': {
    hook: 'Ten times the same ten.',
    draw: (p) => p.rows([['10 copies of 10 GB', '10 GB different: 5%', 'bad'], ['10 shards of 10 GB', '100 GB different: 50%', 'good']], {m: 0}),
  },
  'lost-shard': {
    hook: 'Only that shard has your key.',
    draw: (p) => p.rows([['one replica lost', 'others have the key', 'good'], ['one shard lost', 'its keys always miss', 'bad']], {m: 0}),
  },
  'shard-key-path': {
    hook: 'Take only what changes the answer.',
    draw: (p) => p.rows([['IP', 'no', 'gray'], ['time', 'no', 'gray'], ['path', 'yes', 'good']], {m: 0}),
  },
  'country-key': {
    hook: 'Same country, same page.',
    draw: ({rows}) => [t(320, 32, 'hash(?, path)', {b: 1, z: 19, w: 600, m: 1}), rows([['full IP', 'two people in\nFrance: no sharing', 'bad'], ['country(IP)', 'France, France: shared', 'good']], {heads: ['', ''], m: 0})],
  },
};

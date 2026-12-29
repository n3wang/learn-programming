import {t, box} from '../kit.js';

export default {
  'which-cross': {
    hook: 'Cross: both go in together.',
    draw: (p) => p.rows([['[A + B] → one score', 'cross-encoder', 'good'], ['A → vector, B → vector', 'bi-encoder', 'good']], {m: 0, z: 21}),
  },
  'million-search': {
    hook: 'Vectors are made once and used again.',
    draw: (p) => p.rows([['cross-encoder', '1 million runs per query', 'bad', ''], ['bi-encoder', '1 run + a vector search', 'good', 'b']], {m: 0, z: 20}),
  },
  'mnr-negatives': {
    hook: 'Your neighbor\'s right answer is your wrong one.',
    draw: ({q, chain}) => [chain([['my pair\n(Q1, A1)', 'info', 0, {z: 21}], ['A2, A3, A4\nof the others', 'good', 1, {z: 21}], ['= my negatives', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'kyoto-hard': {
    hook: 'Almost right is the hardest.',
    draw: ({rows}) => [t(320, 32, 'population of Kyoto?', {b: 1, z: 19, w: 600}), rows([['Kyoto: 1.4 million', 'positive', 'info'], ['Osaka: 2.7 million', 'hard negative', 'good', 'b'], ['Pizza is popular', 'easy negative', 'gray']], {heads: ['', ''], m: 0, z: 20})],
  },
  'silver-dataset': {
    hook: 'Gold by people, silver by the model.',
    draw: (p) => p.rows([['gold', 'labels from people', 'good'], ['silver', 'labels from the cross-encoder', 'good']], {m: 0, z: 21, lw: 180}),
  },
  'no-labels-method': {
    hook: 'No labels? Break and rebuild.',
    draw: (p) => p.rows([['NLI labels', 'softmax loss', 'gray'], ['similarity scores', 'cosine loss', 'gray'], ['only text', 'TSDAE', 'good']], {m: 0, z: 22}),
  },
  'freezing-layers': {
    hook: 'Frozen layers need no work.',
    draw: ({q}) => [t(150, 34, 'BERT', {b: 1, z: 20}), ...[0, 1, 2, 3, 4].map((i) => box(40, 188 - i * 36, 220, 30, i < 4 ? 'frozen' : 'trained', i < 4 ? 'gray' : 'info', {z: 16})), q(310, 60, 310, 130, box(310, 60, 310, 58, 'faster training', 'good', {z: 21}), box(310, 130, 310, 58, 'a bit lower score', 'warn', {z: 21}))],
  },
  'setfit-pairs': {
    hook: 'Everybody shakes hands with everybody.',
    draw: ({q, chain}) => [chain([['16 texts', 'info', 0, {z: 21}], ['16 · 15 / 2', 'good', 1, {m: 1, z: 21}], ['120 pairs', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'ner-subtokens': {
    hook: 'One beginning, the rest is inside.',
    draw: (p) => p.rows([['Ma', 'B-PER: begins', 'good'], ['##arte', 'I-PER: inside', 'good'], ['##n', 'I-PER: inside', 'good']], {z: 23}),
  },
};

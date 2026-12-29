import {t, box, arrow} from '../kit.js';

export default {
  'similarity-choice': {
    hook: 'Similar in what? You decide.',
    draw: ({rows}) => [t(320, 32, '"Great film" and "Bad film"', {b: 1, z: 19, w: 600}), rows([['trained on topic', 'close', 'good'], ['trained on feeling', 'far apart', 'good']], {heads: ['', ''], m: 0, z: 22})],
  },
  'contrastive': {
    hook: 'Learn "same" by seeing "different".',
    draw: (p) => p.rows([['dog – puppy', 'pull together', 'good'], ['dog – invoice', 'push apart', 'good']], {m: 0, z: 22}),
  },
  'word2vec-contrastive': {
    hook: 'Real neighbor: yes. Random word: no.',
    draw: (p) => p.rows([['(cat, sat): neighbors', '1, positive', 'good'], ['(cat, tax): random', '0, negative', 'good']], {z: 20, lw: 340}),
  },
  'cross-encoder-scale': {
    hook: 'Every pair needs its own run.',
    draw: ({q, chain}) => [chain([['1 query', 'info', 0, {z: 21}], ['× 1,000,000\ntexts', 'gray', 0, {z: 21}], ['1,000,000\nmodel runs', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'mean-pooling-siamese': {
    hook: 'Twins: the same model, one vector each.',
    draw: ({q}) => [box(20, 40, 150, 60, 'sentence A', 'info', {z: 19}), box(20, 150, 150, 60, 'sentence B', 'info', {z: 19}), arrow(175, 70, 213, 70), arrow(175, 180, 213, 180), box(220, 40, 130, 60, 'BERT', 'gray', {z: 20}), box(220, 150, 130, 60, 'BERT', 'gray', {z: 20}), t(285, 131, 'same weights', {z: 17, b: 1}), q(360, 40, 260, 170, box(370, 40, 250, 60, 'mean → vector A', 'good', {z: 19}), box(370, 150, 250, 60, 'mean → vector B', 'good', {z: 19}))],
  },
  'nli-pairs': {
    hook: 'Follows: friends. Contradicts: enemies.',
    draw: (p) => p.rows([['entailment', 'positive pair', 'good'], ['contradiction', 'negative pair', 'good']], {m: 0, z: 23}),
  },
  'stsb-evaluator': {
    hook: 'People gave points. Does the model agree?',
    draw: ({q, chain}) => [chain([['human score', 'info', 0, {z: 21}], ['compare', 'good', 1, {z: 21}], ['cosine of\nthe model', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'loss-matches-test': {
    hook: 'Train for the same game you play.',
    draw: (p) => p.rows([['softmax loss', 'trains classes', 'gray'], ['cosine loss', 'trains the thing\nthat is tested', 'good']], {m: 0, z: 20}),
  },
  'in-batch-negatives': {
    hook: 'Your neighbor\'s right answer is your wrong one.',
    draw: ({q}) => [t(320, 32, 'one batch: 3 questions, 3 answers', {b: 1, z: 19}), ...[0, 1, 2].map((i) => t(130, 82 + i * 60, `question ${i + 1}`, {b: 1, z: 19})), q(210, 45, 410, 185, ...[0, 1, 2].flatMap((i) => [0, 1, 2].map((j) => box(220 + j * 135, 52 + i * 60, 125, 48, i === j ? 'yes' : 'no', i === j ? 'good' : 'bad', {z: 20}))))],
  },
  'hard-negative': {
    hook: 'Hard questions make good students.',
    draw: ({rows}) => [t(320, 32, 'How many people live in Amsterdam?', {b: 1, z: 19, w: 600}), rows([['"Pizza is popular"', 'easy negative: learns little', 'gray'], ['"Utrecht has 361,000 people"', 'hard negative: learns a lot', 'good']], {heads: ['', ''], m: 0, z: 18, lw: 290})],
  },
  'finetune-start': {
    hook: 'Do not start at zero.',
    draw: (p) => p.rows([['from scratch', 'much data, much time', 'warn', ''], ['ready model + your data', 'fast, little data', 'good']], {m: 0, z: 20}),
  },
  'augmented-sbert': {
    hook: 'Few labels? Let the expert label the rest.',
    draw: ({q, chain}) => [chain([['small gold set', 'info', 0, {z: 21}], ['cross-encoder\nlearns it', 'good', 1, {z: 21}], ['labels many\nnew pairs', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'cross-labels-once': {
    hook: 'Slow teacher once, fast student every day.',
    draw: (p) => p.rows([['cross-encoder', 'accurate, slow: labels once', 'good'], ['bi-encoder', 'fast: does the daily work', 'good']], {m: 0, z: 20, lw: 220}),
  },
  'random-pairs-weak': {
    hook: 'Two random people are rarely twins.',
    draw: ({q, chain}) => [chain([['random pairs', 'info', 0, {z: 21}], ['almost all\ndifferent', 'bad', 1, {z: 21}], ['better: search\nfor close pairs', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'tsdae-reconstruct': {
    hook: 'Break the sentence, build it again.',
    draw: ({q, chain}) => [chain([['the cat sat\non the mat', 'info', 0, {m: 1, z: 21}], ['cat … mat', 'warn', 1, {z: 21}], ['one vector', 'good', 1, {z: 21}], ['whole\nsentence', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'tsdae-encoder': {
    hook: 'The trainer goes home, the athlete stays.',
    draw: (p) => p.rows([['encoder', 'stays: makes\nthe vectors', 'good'], ['decoder', 'only for training', 'good']], {m: 0, z: 22}),
  },
  'domain-first': {
    hook: 'First listen to the language, then take the lesson.',
    draw: ({q, chain}) => [chain([['1. unlabeled text\nof your domain', 'good', 1, {z: 21}], ['2. labeled\npairs', 'good', 1, {z: 21}], ['domain model', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
};

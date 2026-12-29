import {box} from '../kit.js';

export default {
  'which-part-scores': {
    hook: 'The head at the end speaks.',
    draw: ({q, chain}) => [chain([['tokenizer', 'info', 0, {z: 21}], ['embeddings', 'info', 0, {z: 21}], ['blocks', 'info', 0, {z: 21}], ['LM head', 'good', 1, {z: 21}], ['scores', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'loop-count': {
    hook: 'One lap for each token.',
    draw: ({q, chain}) => [chain([['40 tokens', 'info', 0, {z: 21}], ['40 laps', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'kv-cache-saves': {
    hook: 'The old K and V stay on the desk.',
    draw: ({q, cells}) => [cells(['old', 'old', 'old', 'new'], {y: 55, h: 64, hit: [3], idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'K and V of the old tokens are kept', 'good', {z: 21}))],
  },
  'relevance-score': {
    hook: 'Does my question fit your label?',
    draw: ({q, chain}) => [chain([['query of the\ncurrent token', 'info', 0, {z: 21}], ['· key of the\nold token', 'good', 1, {z: 21}], ['score', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'gqa-shares': {
    hook: 'Own question, shared answers.',
    draw: (p) => p.rows([['queries', 'each head has its own', 'good'], ['keys, values', 'shared in a group', 'good']], {m: 0, z: 22}),
  },
  'rope-inside': {
    hook: 'RoPE turns the queries and keys.',
    draw: (p) => p.rows([['absolute positions', 'added once, at the start', 'info'], ['RoPE', 'on Q and K, in\nevery attention', 'good']], {m: 0, z: 20}),
  },
  'precision-recall': {
    hook: 'Precision: how clean. Recall: how complete.',
    draw: (p) => p.rows([['flagged 10, right 8', 'precision 8/10 = 0.80', 'good'], ['there are 16, found 8', 'recall 8/16 = 0.50', 'good']], {m: 0, z: 19, lw: 250}),
  },
  'zero-label-classify': {
    hook: 'No examples? Describe the class.',
    draw: ({q, chain}) => [chain([['review', 'info', 0, {z: 21}], ['closest?', 'gray', 0, {z: 21}], ['"a positive review"\nor "a negative review"', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'text-to-class': {
    hook: 'It speaks. You must turn words into numbers.',
    draw: ({q, chain}) => [chain([['Flan-T5,\nChatGPT', 'info', 0, {z: 21}], ['"negative"', 'warn', 1, {z: 21}], ['→ 0', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
};

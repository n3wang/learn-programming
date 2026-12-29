import {t, box, line, RED, GREEN} from '../kit.js';

export default {
  'nucleus-cut': {
    hook: 'Add up until you reach p.',
    draw: ({q}) => [...[['car', 0.45], ['truck', 0.3], ['bus', 0.15], ['bike', 0.06], ['elephant', 0.04]].map(([s, p], i) => box(30 + i * 118, 160 - p * 260, 106, p * 260 + 6, '', i < 3 ? 'info' : 'gray') + t(83 + i * 118, 190, s, {b: 1, z: 18})), t(60, 25, 'kept:', {z: 18, b: 1}), line(378, 25, 378, 200, RED, {d: 1}), q(20, 200, 600, 40, t(320, 228, 'car + truck + bus = 0.90: top_p = 0.9', {b: 1, z: 20, c: GREEN}))],
  },
  'hot-flat': {
    hook: 'Heat melts the mountain flat.',
    draw: ({q}) => [t(150, 32, 'T = 1', {b: 1, z: 21}), t(480, 32, 'T = 2', {b: 1, z: 21}), ...[150, 90, 40, 15].map((h, i) => box(40 + i * 58, 210 - h, 50, h, '', 'info')), q(340, 45, 280, 185, ...[105, 82, 58, 38].map((h, i) => box(360 + i * 62, 210 - h, 54, h, '', 'good')), t(490, 75, 'more equal', {b: 1, z: 20, c: GREEN}))],
  },
  'weights-memory': {
    hook: '16 bits = 2 bytes.',
    draw: ({q, chain}) => [chain([['7 billion', 'info', 0, {z: 21}], ['× 2 bytes', 'good', 1, {z: 21}], ['14 GB', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'chinchilla-count': {
    hook: '20 tokens of food for each parameter.',
    draw: ({q, chain}) => [chain([['3 billion\nparameters', 'info', 0, {z: 21}], ['× 20', 'good', 1, {z: 21}], ['60 billion\ntokens', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'moe-two-of-eight': {
    hook: 'Eight experts in the house, two at work.',
    draw: ({q}) => [t(320, 36, 'stored: 46.7B', {b: 1, z: 20}), q(20, 50, 600, 180, ...[0, 1, 2, 3, 4, 5, 6, 7].map((i) => box(20 + i * 76, 60, 68, 70, i === 2 || i === 5 ? 'ON' : 'off', i === 2 || i === 5 ? 'good' : 'gray', {z: 19})), t(320, 185, 'only 2 of 8 for each token: 12.9B', {b: 1, z: 22, c: GREEN}))],
  },
  'preference-tuning': {
    hook: 'First learn to talk, then learn to please.',
    draw: (p) => p.rows([['supervised finetuning', 'how to talk', 'info'], ['RLHF, DPO', 'which answer\npeople like more', 'good']], {m: 0, z: 20}),
  },
  'subword-new-word': {
    hook: 'A new word is built from old bricks.',
    draw: ({rows}) => [t(320, 32, '"tokenizable"', {b: 1, z: 19, w: 600}), rows([['word tokenizer', 'unknown', 'bad'], ['subword tokenizer', 'token + iz + able', 'good']], {heads: ['', ''], m: 0, z: 22})],
  },
  'bank-embedding': {
    hook: 'One fixed photo, or a live camera.',
    draw: ({rows}) => [t(320, 32, '"river bank"  and  "bank account"', {b: 1, z: 19, w: 600}), rows([['static', 'the same vector\nfor both', 'good'], ['contextualized', 'two different vectors', 'good']], {heads: ['', ''], m: 0, z: 21})],
  },
  'negative-examples': {
    hook: 'Without "no", the answer is always "yes".',
    draw: (p) => p.rows([['only real neighbors', 'always say 1: learns nothing', 'bad'], ['+ random pairs (0)', 'must see the difference', 'good']], {m: 0, z: 19, lw: 230}),
  },
};

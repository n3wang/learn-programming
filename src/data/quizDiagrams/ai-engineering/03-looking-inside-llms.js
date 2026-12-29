import {t, box, arrow, curve, GREEN} from '../kit.js';

export default {
  'one-token-loop': {
    hook: 'One word, then read again, then one word.',
    draw: ({q}) => [box(40, 70, 200, 75, 'text so far', 'info', {z: 21}), arrow(245, 107, 383, 107), t(315, 92, 'model', {b: 1, z: 19}), q(390, 60, 230, 170, box(390, 70, 200, 75, '+ 1 token', 'good', {z: 22}), t(500, 205, 'and again', {b: 1, z: 20, c: GREEN})), q(120, 160, 260, 70, curve('M370 165C330 225 160 225 140 158', GREEN))],
  },
  'autoregressive': {
    hook: 'Auto = self: it eats its own output.',
    draw: ({q, chain}) => [chain([['output', 'info', 0, {z: 21}], ['becomes\nthe input', 'good', 1, {z: 21}], ['next output', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'three-stages': {
    hook: 'Cut, think, choose.',
    draw: ({q, chain}) => [chain([['text', 'info', 0, {z: 21}], ['tokenizer', 'good', 1, {z: 21}], ['transformer\nblocks', 'good', 1, {z: 21}], ['LM head', 'good', 1, {z: 21}], ['next\ntoken', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'lm-head-shape': {
    hook: 'LM head: a score for every word in the dictionary.',
    draw: ({q, chain}) => [chain([['3,072 numbers', 'info', 0, {z: 21}], ['LM head', 'good', 1, {z: 21}], ['32,064 scores', 'good', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'one score per token of the vocabulary', 'good', {z: 21}))],
  },
  'greedy-decoding': {
    hook: 'Greedy takes the biggest piece.',
    draw: (p) => p.rows([['dog 0.6', 'taken, always', 'good'], ['cat 0.3', 'no', 'gray'], ['car 0.1', 'no', 'gray']], {z: 23}),
  },
  'last-position': {
    hook: 'The last one has read everything.',
    draw: ({q, cells}) => [cells(['Write', 'an', 'email', 'to', 'Ana', ':'], {y: 55, h: 64, hide: [5], hit: [5]}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'the last position predicts the next token', 'good', {z: 21}))],
  },
  'context-length': {
    hook: 'The desk has only so much space.',
    draw: ({q, chain}) => [chain([['prompt\ntokens', 'info', 0, {z: 21}], ['+', 'gray', 0, {z: 21}], ['new tokens', 'info', 0, {z: 21}], ['≤ context\nlength', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'kv-cache-speed': {
    hook: 'Do not read the old pages again.',
    draw: (p) => p.rows([['no cache', 'compute all\ntokens again', 'bad'], ['KV cache', 'only the new token', 'good']], {m: 0, z: 21}),
  },
  'attention-it': {
    hook: 'Attention asks: who is "it"?',
    draw: ({rows}) => [t(320, 32, 'The dog chased the squirrel because it fled', {b: 1, z: 19, w: 600}), rows([['dog', '0.2', 'gray'], ['squirrel', '0.7', 'good']], {heads: ['', ''], m: 0, z: 23})],
  },
  'attention-steps': {
    hook: 'First score, then mix.',
    draw: ({q, chain}) => [chain([['tokens', 'info', 0, {z: 21}], ['1. score\nquery · key', 'good', 1, {z: 21}], ['2. mix\nthe values', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'heads-specialize': {
    hook: 'Many eyes, each looks for something else.',
    draw: (p) => p.rows([['one head', 'one kind of relation', 'gray'], ['many heads', 'each has its\nown Q, K, V', 'good']], {m: 0, z: 21}),
  },
  'sparse-alternate': {
    hook: 'One wide look, one quick look.',
    draw: ({q, chain}) => [chain([['block 1:\nfull', 'info', 0, {z: 21}], ['block 2:\nsparse', 'warn', 1, {z: 21}], ['block 3:\nfull', 'info', 0, {z: 21}], ['block 4:\nsparse', 'warn', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'only sparse: quality drops', 'good', {z: 21}))],
  },
  'mqa-gqa': {
    hook: 'One shared key, or one for each small group.',
    draw: ({q}) => [t(320, 34, 'keys and values for 6 heads', {b: 1, z: 20}), ...['multi-head', 'multi-query', 'grouped-query'].map((s, i) => t(175, 85 + i * 60, s, {b: 1, z: 20, a: 'end'})), q(195, 50, 425, 185, ...[6, 1, 2].flatMap((n, i) => [...Array(n).keys()].map((k) => box(205 + k * 66, 58 + i * 60, 58, 42, 'K V', i === 0 ? 'gray' : i === 1 ? 'warn' : 'good', {z: 16}))))],
  },
  'flash-attention': {
    hook: 'Same math, fewer trips to the storeroom.',
    draw: (p) => p.rows([['the formula', 'does not change', 'info'], ['moves between slow\nand fast memory', 'far fewer', 'good']], {m: 0, z: 19, lw: 330}),
  },
  'packed-positions': {
    hook: 'The second letter does not start on page 50.',
    draw: ({rows}) => [t(320, 32, 'two documents in one context', {b: 1, z: 19, w: 600}), rows([['document 1', 'positions 1 … 49', 'info', ''], ['document 2', 'starts at 50: wrong', 'bad']], {heads: ['', ''], m: 0, z: 21})],
  },
  'rope-where': {
    hook: 'RoPE turns the queries and keys.',
    draw: ({q, chain}) => [chain([['text', 'gray', 0, {z: 21}], ['embedding', 'gray', 0, {z: 21}], ['Q and K,\njust before\nthe score', 'good', 1, {z: 21}], ['LM head', 'gray', 0, {z: 21}]], {y: 87, h: 80})],
  },
};

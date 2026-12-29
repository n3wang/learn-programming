import {t, box, GREEN} from '../kit.js';

export default {
  'input-ids': {
    hook: 'The model reads numbers, not letters.',
    draw: ({q, chain}) => [chain([['"Hello\nworld"', 'info', 0, {z: 21}], ['tokenizer', 'gray', 0, {z: 21}], ['[15043,\n3186]', 'good', 1, {m: 1, z: 21}], ['model', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'glued-token': {
    hook: 'No space? It hangs on the word before.',
    draw: ({q, chain}) => [t(320, 38, '"capitalizing"', {b: 1, z: 21, w: 600}), chain([['capital', 'info', 0, {m: 1, z: 21}], ['izing', 'good', 1, {m: 1, z: 21}]], {y: 70, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'marked: "no space before me"', 'good', {z: 21}))],
  },
  'word-tokenizer-problem': {
    hook: 'A dictionary can never have every word.',
    draw: (p) => p.rows([['new word', 'unknown', 'bad'], ['apology, apologize,\napologetic', 'three places for one idea', 'bad'], ['so we use', 'pieces of words', 'good']], {m: 0, z: 18, lw: 290}),
  },
  'subword-three-times': {
    hook: 'One token holds about three letters.',
    draw: ({q}) => [t(320, 35, '1000 tokens', {b: 1, z: 20}), t(110, 88, 'letters', {b: 1, z: 20}), t(110, 168, 'subwords', {b: 1, z: 20}), q(210, 55, 410, 150, box(210, 60, 130, 50, '1000 letters', 'gray', {z: 17}), box(210, 140, 400, 50, 'about 3000 letters', 'good', {z: 20}))],
  },
  'byte-fallback': {
    hook: 'Emergency exit, or the only door.',
    draw: (p) => p.rows([['GPT-2', 'bytes only for\nstrange characters', 'good'], ['byte-level model', 'everything is bytes', 'good']], {m: 0, z: 20, lw: 240}),
  },
  'whitespace-token': {
    hook: 'Four spaces, one token.',
    draw: ({q, term}) => [term(20, 77, 370, 96, ['def f():', '{y|····}return 1'], {z: 20}), q(410, 75, 210, 100, box(410, 75, 210, 100, '4 spaces = 1 token:\nPython needs them', 'good', {z: 21}))],
  },
  'digit-tokens': {
    hook: 'Every digit alone: always the same.',
    draw: (p) => p.rows([['870, 871', '[870], [87][1]', 'bad'], ['StarCoder2: 600', '[6][0][0]', 'good']], {z: 22}),
  },
  'special-tokens': {
    hook: 'Look at the special tokens and you know the job.',
    draw: (p) => p.rows([['<fim_prefix>', 'fill in code', 'good'], ['<|user|>', 'chat', 'good'], ['[START_REF]', 'science papers', 'good']], {z: 21}),
  },
  'embedding-matrix': {
    hook: 'One row for each token.',
    draw: ({q}) => [...['the', 'cat', 'sat', '…'].map((s, i) => box(40, 25 + i * 52, 130, 44, s, 'gray', {m: 1, z: 20})), q(190, 20, 430, 210, ...[0, 1, 2, 3].map((i) => box(200, 25 + i * 52, 240, 44, i < 3 ? '0.2  −1.3  0.7 …' : '…', 'good', {m: 1, z: 18})), t(530, 130, 'one vector\neach', {b: 1, z: 20, c: GREEN}))],
  },
  'contextualized': {
    hook: 'The neighbors change the meaning.',
    draw: (p) => p.rows([['static "bank"', 'always the same vector', 'info'], ['contextualized "bank"', 'changes with the sentence', 'good']], {m: 0, z: 19}),
  },
  'cls-sep-count': {
    hook: 'Two words, plus a start and an end.',
    draw: ({q, cells}) => [cells(['[CLS]', 'Hello', 'world', '[SEP]'], {y: 55, h: 64, hide: [0, 3], idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, '4 tokens', 'good', {z: 21}))],
  },
  'average-pooling': {
    hook: 'Mix all colors, get one.',
    draw: ({q, chain}) => [chain([['vectors of\nall tokens', 'info', 0, {z: 21}], ['average', 'good', 1, {z: 21}], ['one sentence\nvector', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'fixed-dimension': {
    hook: 'The size belongs to the model, not to the text.',
    draw: (p) => p.rows([['"Hi"', '768 numbers', 'good'], ['a whole page', '768 numbers', 'good']], {m: 0, z: 23}),
  },
  'skip-gram-window': {
    hook: 'Middle word + each neighbor.',
    draw: ({q, cells}) => [cells(['the', 'cat', 'sat', 'on'], {y: 55, h: 64, hit: [1], idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'pairs: (cat, the)  (cat, sat)', 'good', {z: 21}))],
  },
  'always-one': {
    hook: 'Without "no", the answer is always "yes".',
    draw: (p) => p.rows([['(cat, sat)', '1', 'info'], ['(cat, invoice)', '0: a negative example', 'good', 'b']], {z: 21}),
  },
  'random-negatives': {
    hook: 'Just pick any word: it is almost surely no neighbor.',
    draw: ({q, chain}) => [chain([['cat', 'info', 0, {z: 21}], ['random word\nfrom the list', 'good', 1, {z: 21}], ['label 0', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'playlist-sentence': {
    hook: 'A playlist is a sentence, a song is a word.',
    draw: (p) => p.rows([['sentence', 'playlist', 'good'], ['word', 'song', 'good']], {m: 0, z: 24}),
  },
  'genre-from-playlists': {
    hook: 'Friends of the same party like the same music.',
    draw: ({q, chain}) => [chain([['people make\nplaylists', 'info', 0, {z: 21}], ['similar songs\nstand together', 'good', 1, {z: 21}], ['vectors\nare close', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
};

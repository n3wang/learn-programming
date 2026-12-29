import {t, box, line, curve, INK, GREEN} from '../kit.js';

export default {
  'gradients-everywhere': {
    hook: 'The lesson goes down to the roots.',
    draw: (p) => p.rows([['frozen', 'only the small head learns', 'info'], ['fine-tuning', 'BERT and the head learn together', 'good']], {m: 0, z: 20, lw: 200}),
  },
  'frozen-drop': {
    hook: 'A small head on a stiff body.',
    draw: (p) => p.rows([['all layers learn', 'F1 0.85', 'info'], ['only the head learns', 'F1 0.63', 'good']], {m: 0, z: 23}),
  },
  'unfreeze-returns': {
    hook: 'The first steps bring the most.',
    draw: ({q}) => [line(70, 210, 600, 210, INK), line(70, 210, 70, 30, INK), t(340, 240, 'trainable blocks: 0 … 12', {b: 1, z: 18}), t(35, 120, 'F1', {b: 1, z: 20}), q(85, 30, 510, 170, curve('M90 195C150 80 230 60 590 48', GREEN, {plain: 1, w: 5}), t(400, 110, 'soon flat: a few are enough', {b: 1, z: 20, c: GREEN}))],
  },
  'setfit-signal': {
    hook: 'Few texts, many pairs.',
    draw: ({q, chain}) => [chain([['few labeled\ntexts', 'info', 0, {z: 21}], ['same class:\npositive pairs', 'good', 1, {z: 21}], ['other class:\nnegative pairs', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'setfit-steps': {
    hook: 'First shape the map, then draw the border.',
    draw: ({q, chain}) => [chain([['pairs', 'info', 0, {z: 21}], ['tune the\nembedding model', 'good', 1, {z: 21}], ['small\nclassifier', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'domain-gap': {
    hook: 'Wikipedia does not speak like a doctor.',
    draw: ({q, chain}) => [chain([['BERT read\nWikipedia', 'info', 0, {z: 21}], ['your texts have\nother words', 'warn', 1, {z: 21}], ['train more on\nyour texts', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'masked-modeling': {
    hook: 'Hide a word, guess the word.',
    draw: ({q, chain}) => [t(320, 38, 'The movie was [MASK]', {b: 1, z: 21, w: 600, m: 1}), chain([['guess: great', 'good', 1, {z: 21}], ['the hidden word\nis the answer', 'good', 1, {z: 21}]], {y: 70, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'no labels needed', 'good', {z: 21}))],
  },
  'mlm-shift': {
    hook: 'After films, it thinks of films.',
    draw: ({rows}) => [t(320, 32, 'What a horrible [MASK]!', {b: 1, z: 19, w: 600, m: 1}), rows([['BERT before', 'idea, dream, thing', 'info'], ['after movie reviews', 'movie, film, comedy', 'good', 'b']], {heads: ['', ''], m: 0, z: 21})],
  },
  'ner-per-token': {
    hook: 'One sticker for the text, or one for each word.',
    draw: (p) => p.rows([['document classification', '1 label for all', 'good'], ['NER', '1 label for every token', 'good']], {m: 0, z: 21}),
  },
  'maarten-alignment': {
    hook: 'One beginning, the rest is inside.',
    draw: ({q, chain}) => [t(320, 38, 'Maarten = B-PER', {b: 1, z: 21, w: 600}), chain([['Ma', 'info', 0, {m: 1, z: 21}], ['B-PER', 'good', 1, {m: 1, z: 21}], ['##arte', 'info', 0, {m: 1, z: 21}], ['I-PER', 'good', 1, {m: 1, z: 21}], ['##n', 'info', 0, {m: 1, z: 21}], ['I-PER', 'good', 1, {m: 1, z: 21}]], {y: 105, h: 80})],
  },
  'ignore-label': {
    hook: '−100: do not count me.',
    draw: (p) => p.rows([['My, name', '0: counts', 'info'], ['[CLS], [SEP]', '−100: the loss skips it', 'good']], {z: 21, lw: 220}),
  },
};

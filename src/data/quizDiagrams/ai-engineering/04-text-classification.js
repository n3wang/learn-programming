import {t, dot, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  'test-split': {
    hook: 'Do not grade with the homework it has seen.',
    draw: (p) => p.rows([['on train data', 'shows only memory', 'bad'], ['on test data', 'shows real skill', 'good']], {m: 0, z: 22}),
  },
  'validation-split': {
    hook: 'Practice exam first, real exam last.',
    draw: ({q, chain}) => [chain([['train', 'info', 0, {z: 21}], ['validation:\nchoose settings', 'good', 1, {z: 21}], ['test:\nonce, at the end', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'bert-small': {
    hook: 'A small expert for one job.',
    draw: (p) => p.rows([['generative model', 'does everything, big', 'info'], ['BERT', 'one job, small\nand cheap', 'good']], {m: 0, z: 21}),
  },
  'off-domain': {
    hook: 'Learned on tweets, tested on films.',
    draw: ({q, chain}) => [chain([['trained on\ntweets', 'info', 0, {z: 21}], ['→', 'gray', 0, {z: 21}], ['does it work on\nmovie reviews?', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'high-recall-low-precision': {
    hook: 'The net catches all fish, and many boots.',
    draw: (p) => p.rows([['real spam', 'almost all caught', 'good'], ['good mail', 'often called spam too', 'bad']], {m: 0, z: 22}),
  },
  'f1-balance': {
    hook: 'F1: both legs must be strong.',
    draw: (p) => p.rows([['P = 1.0, R = 0.1', 'F1 = 0.18', 'bad'], ['P = 0.8, R = 0.8', 'F1 = 0.80', 'good']], {z: 23}),
  },
  'embed-then-classify': {
    hook: 'Big model rests, small one learns.',
    draw: ({q, chain}) => [chain([['embedding model\n(frozen)', 'gray', 0, {z: 21}], ['vectors', 'info', 0, {z: 21}], ['small classifier\nis trained: CPU ok', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'zero-shot-labels': {
    hook: 'Which label is the nearest?',
    draw: ({q}) => [dot(300, 130, AMBER, 11), t(300, 165, 'review', {b: 1, z: 19}), q(60, 40, 170, 75, dot(150, 60, BLUE, 11), t(150, 100, '"negative review"', {b: 1, z: 18})), q(390, 60, 230, 90, dot(410, 105, GREEN, 11), t(520, 95, '"positive review"', {b: 1, z: 18})), q(250, 185, 370, 45, t(435, 215, 'cosine: take the nearest', {b: 1, z: 21, c: GREEN}))],
  },
  'label-wording': {
    hook: 'Better words, better place on the map.',
    draw: (p) => p.rows([['"A negative review"', 'far from the texts', 'gray'], ['"A very negative movie review"', 'closer, clearer', 'good', 'b']], {m: 0, z: 19, lw: 330}),
  },
  'prompt-tells-task': {
    hook: 'It can do anything, so say what you want.',
    draw: (p) => p.rows([['task model', 'text → class', 'info'], ['generative model', 'needs a prompt:\ntask + format', 'good']], {m: 0, z: 20}),
  },
  'exponential-backoff': {
    hook: 'Wait longer each time.',
    draw: ({q, chain}) => [chain([['error', 'bad', 0, {z: 21}], ['1 s', 'good', 1, {m: 1, z: 21}], ['2 s', 'good', 1, {m: 1, z: 21}], ['4 s', 'good', 1, {m: 1, z: 21}], ['8 s', 'good', 1, {m: 1, z: 21}], ['ok', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'closed-data-leak': {
    hook: 'Maybe it has seen the exam before.',
    draw: ({q, chain}) => [chain([['closed model\nscores high', 'info', 0, {z: 21}], ['training data\nis secret', 'warn', 1, {z: 21}], ['test may be\ninside it', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
};

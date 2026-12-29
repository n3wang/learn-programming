import {box} from '../kit.js';

export default {
  'sigmoid': {
    hook: 'Press any number between 0 and 1.',
    draw: (p) => p.rows([['−6', '0.002', 'good'], ['0', '0.5', 'good'], ['6', '0.998', 'good']], {m: 1, rm: 1}),
  },
  'logistic-facts': {
    hook: 'Clear, first, no twins.',
    draw: (p) => p.rows([['for the boss', 'clear probabilities', 'good'], ['first try', 'a strong baseline', 'good'], ['features that are twins', 'it suffers', 'warn']], {m: 0}),
  },
  'logistic-steps': {
    hook: 'Score, squash, cut.',
    draw: ({steps}) => steps(['score Xβ', 'sigmoid: P(Y=1)', 'threshold: 0 or 1']),
  },
  'softmax': {
    hook: 'Sigmoid for many classes.',
    draw: (p) => p.rows([['2 classes', 'sigmoid', 'info'], ['5 classes', 'softmax', 'good']], {m: 0}),
  },
  'naive-part': {
    hook: 'It thinks words do not know each other.',
    draw: (p) => p.rows([['"New" and "York"', 'in real life: together', 'warn'], ['Naive Bayes', 'says: independent,\ngiven the class', 'good']], {m: 0}),
  },
  'naive-reasons': {
    hook: 'Little, fast, text.',
    draw: (p) => p.rows([['few labels', 'works', 'good'], ['many rows', 'fast', 'good'], ['words in a mail', 'a good default', 'good']], {m: 0}),
  },
  'naive-steps': {
    hook: 'Count, multiply, biggest.',
    draw: ({steps}) => steps(['count priors,\nfeatures per class', 'multiply P(Y)\nand all P(x|Y)', 'take the biggest']),
  },
  'naive-works': {
    hook: 'Wrong idea, right side.',
    draw: ({q, chain}) => [chain([['independence\nis wrong', 'info', 0, {z: 21}], ['but', 'gray', 0, {z: 21}], ['classes are often\neasy to split', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'svm-margin': {
    hook: 'The widest street.',
    draw: ({q, chain}) => [chain([['● ● ●', 'info', 0, {z: 21}], ['widest street', 'good', 1, {z: 21}], ['▲ ▲ ▲', 'info', 0, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'maximum margin', 'good', {z: 21}))],
  },
  'svm-facts': {
    hook: 'Nearest, bent, straight.',
    draw: (p) => p.rows([['support vectors', 'points nearest\nto the line', 'good'], ['kernel', 'bent borders', 'good'], ['linear kernel', 'for almost\nstraight cases', 'good']], {m: 0}),
  },
  'kernel-steps': {
    hook: 'Mixed, lift, cut.',
    draw: ({steps}) => steps(['no line can\nsplit it', 'kernel: map to\nmore dimensions', 'widest\nmargin there']),
  },
  'svm-vs-logistic': {
    hook: 'One gives sides, one gives chances.',
    draw: (p) => p.rows([['logistic', '"82% likely"', 'info'], ['SVM', 'only a side: no\neasy probability', 'bad']], {m: 0}),
  },
  'information-gain': {
    hook: 'Less doubt after the question.',
    draw: ({rows, q}) => [rows([['before the split', '5 yes, 5 no: 1 bit', 'info'], ['after the split', '5 yes | 5 no,\napart: 0 bits', 'good']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'gain = 1', 'good', {z: 20}))],
  },
  'tree-facts': {
    hook: 'Greedy, both, too deep.',
    draw: (p) => p.rows([['each split', 'best right now', 'good'], ['CART', 'classes and numbers', 'good'], ['no limit', 'overfits', 'bad']], {m: 0}),
  },
  'tree-step': {
    hook: 'Try, take, repeat.',
    draw: ({steps}) => steps(['score all splits', 'take the best', 'do the same in\nthe children']),
  },
  'entropy-max': {
    hook: 'A fair coin is the most unsure.',
    draw: (p) => p.rows([['p = 0', '0 bits', 'info'], ['p = 0.5', '1 bit', 'good'], ['p = 1', '0 bits', 'info']], {m: 0}),
  },
};

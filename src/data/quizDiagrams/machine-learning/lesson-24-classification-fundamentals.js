import {t, box} from '../kit.js';

export default {
  'class-vs-regression': {
    hook: 'A name or a number.',
    draw: (p) => p.rows([['price of a house', '312,000: regression', 'info'], ['spam or not', 'a class label', 'good']], {m: 0}),
  },
  'gen-vs-disc': {
    hook: 'One paints, one draws the line.',
    draw: (p) => p.rows([['generative', 'how X and Y\ncome together', 'good'], ['discriminative', 'P(Y|X), the border', 'good'], ['both want', 'the best final choice', 'good']], {m: 0}),
  },
  'case-order': {
    hook: 'Decide, count the cost, model.',
    draw: ({steps}) => steps(['classes and\ndecision', 'metric for FP\nand FN cost', 'model and\nvalidation']),
  },
  'argmax-class': {
    hook: 'Take the biggest.',
    draw: ({q, cells}) => [cells(['cat 0.2', 'dog 0.7', 'bird 0.1'], {y: 55, h: 64, hit: [1], idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'argmax P(Y=k|X): discriminative', 'good', {z: 21}))],
  },
  'false-negative': {
    hook: 'It said no, but it was yes.',
    draw: (p) => p.rows([['predicted', '−', 'good'], ['actual', '+', 'good']], {m: 0}),
  },
  'accuracy-trap': {
    hook: '99% right and useless.',
    draw: (p) => p.rows([['always says "no"', '99% accuracy', 'bad'], ['FP and FN cost', 'accuracy does not see it', 'bad'], ['recall on the rare class', '0', 'bad']], {m: 0}),
  },
  'matrix-order': {
    hook: 'TP, FN, then FP, TN.',
    draw: ({steps}) => steps(['TP', 'FN', 'FP', 'TN']),
  },
  'cancer-miss': {
    hook: 'The worst mistake: missed.',
    draw: ({q, chain}) => [chain([['has cancer', 'info', 0, {z: 21}], ['test says no', 'gray', 0, {z: 21}], ['false negative', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'precision-def': {
    hook: 'When you say yes, are you right?',
    draw: ({q}) => [t(320, 38, 'says yes 10 times, 8 are right', {b: 1, z: 21, w: 600}), q(40, 92, 560, 100, box(40, 92, 560, 100, 'TP / (TP + FP) = 0.8', 'good', {m: 1, z: 23}))],
  },
  'high-recall-when': {
    hook: 'Miss nothing.',
    draw: (p) => p.rows([['fraud, disease', 'a miss is very costly', 'good'], ['a false alarm', 'is cheap', 'good'], ['so', 'FN cost ≫ FP cost', 'good']], {m: 0}),
  },
  'precision-then-recall': {
    hook: 'Trust it, then catch all.',
    draw: ({steps}) => steps(['precision', 'recall']),
  },
  'f1-harmonic': {
    hook: 'The weak one pulls it down.',
    draw: ({rows, q}) => [rows([['P = 1.0, R = 0.1', 'F1 = 0.18', 'good'], ['normal average', '0.55', 'gray']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'harmonic mean', 'good', {z: 20}))],
  },
  'roc-axes': {
    hook: 'Catches up, false alarms right.',
    draw: (p) => p.rows([['y axis', 'true positive rate', 'good'], ['x axis', 'false positive rate', 'good']], {m: 0}),
  },
  'auc-reading': {
    hook: 'Top left is heaven.',
    draw: (p) => p.rows([['AUC near 1', 'very good', 'good'], ['AUC near 0.5', 'like a coin', 'good'], ['curve in the top left', 'good', 'good']], {m: 0}),
  },
  'roc-steps': {
    hook: 'Score, slide, area.',
    draw: ({steps}) => steps(['score the\nexamples', 'move the threshold,\nnote TPR, FPR', 'compute AUC']),
  },
  'fpr-def': {
    hook: 'Of all real "no", how many did we disturb?',
    draw: ({q}) => [t(320, 38, '100 healthy people, 5 get an alarm', {b: 1, z: 21, w: 600}), q(40, 92, 560, 100, box(40, 92, 560, 100, 'FP / (FP + TN)', 'good', {m: 1, z: 23}))],
  },
};

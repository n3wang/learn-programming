import {box} from '../kit.js';

export default {
  'eigenvector-def': {
    hook: 'It only gets longer or shorter.',
    draw: ({q, term}) => [term(20, 95, 370, 60, ['A x = {?|λ x}'], {z: 20}), q(410, 75, 210, 100, box(410, 75, 210, 100, 'same direction,\nnew length', 'good', {z: 21}))],
  },
  'eigen-facts': {
    hook: 'Same way, any shape, PCA.',
    draw: (p) => p.rows([['eigenvector under A', 'same direction, scaled', 'good'], ['matrix 5 × 3', 'SVD works too', 'good'], ['PCA', 'eigenvectors of\nthe covariance', 'good']], {m: 0}),
  },
  'svd-order': {
    hook: 'You Sing Very well.',
    draw: ({steps}) => steps(['U', 'Σ', 'Vᵀ']),
  },
  'math-roles': {
    hook: 'Who asks for proofs?',
    draw: (p) => p.rows([['data analyst', 'rarely', 'gray'], ['research scientist', 'yes, proofs', 'good'], ['quant finance', 'yes, proofs', 'good']], {m: 0}),
  },
  'eigen-scale': {
    hook: 'The arrow stays on its line.',
    draw: ({q, chain}) => [chain([['x = (1, 2)', 'info', 0, {z: 21}], ['times A', 'gray', 0, {z: 21}], ['(3, 6)', 'good', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'only longer: λ = 3', 'good', {z: 21}))],
  },
  'learning-rate': {
    hook: 'The size of your step.',
    draw: (p) => p.rows([['α small', 'many tiny steps', 'info'], ['α good', 'soon at the bottom', 'good'], ['α too big', 'jumps over the valley', 'bad']], {m: 0}),
  },
  'gd-steps': {
    hook: 'Step size, slope, step.',
    draw: ({steps}) => steps(['pick α', 'compute ∇f at x', 'x = x − α ∇f(x)']),
  },
  'why-sgd': {
    hook: 'Cheap, shaky, still right.',
    draw: (p) => p.rows([['10 million rows', 'full gradient\nis too slow', 'good'], ['noise', 'helps to get out\nof bad points', 'good'], ['32 rows', 'still about the\nright direction', 'good']], {m: 0}),
  },
  'sgd-one': {
    hook: 'One row, one step.',
    draw: (p) => p.rows([['batch', 'all rows', 'info'], ['mini-batch', '32 rows', 'info'], ['classic SGD', '1 row', 'good']], {m: 0}),
  },
  'minus-gradient': {
    hook: 'The gradient points up. We go down.',
    draw: (p) => p.rows([['+ ∇f', 'up the hill', 'bad'], ['− ∇f', 'down to the valley', 'good', 'b']], {m: 0}),
  },
  'test-set-why': {
    hook: 'The exam has new questions.',
    draw: (p) => p.rows([['training data', 'it knows them already', 'warn'], ['test data', 'shows how it\ndoes on new data', 'good']], {m: 0}),
  },
  'train-eval-select': {
    hook: 'Learn, exam, choose.',
    draw: ({steps}) => steps(['train the\ncandidates', 'score them on\nheld-out data', 'pick the best\nfor the goal']),
  },
  'evaluation-story': {
    hook: 'Split, new data, business.',
    draw: (p) => p.rows([['data', 'train and test apart', 'good'], ['judge by', 'new data', 'good'], ['choose by', 'business limits too', 'good']], {m: 0}),
  },
  'model-selection': {
    hook: 'Many cooks, one job.',
    draw: ({q, cells}) => [cells(['A: 0.81', 'B: 0.86', 'C: 0.84'], {y: 55, h: 64, idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'model selection: which one do we use?', 'good', {z: 21}))],
  },
  'high-bias': {
    hook: 'A ruler cannot follow a curve.',
    draw: ({q, chain}) => [chain([['the truth\nis curved', 'info', 0, {z: 21}], ['model: a\nstraight line', 'gray', 0, {z: 21}], ['misses it\neverywhere', 'bad', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'too simple: underfits', 'good', {z: 21}))],
  },
  'variance-fixes': {
    hook: 'More data, less freedom.',
    draw: (p) => p.rows([['few rows', 'get more data', 'good'], ['wild weights', 'regularize', 'good'], ['too complex', 'make it simpler', 'good']], {m: 0}),
  },
  'error-pieces': {
    hook: 'Some errors can go, noise stays.',
    draw: ({steps}) => steps(['bias and variance', 'noise ε']),
  },
  'memorizing-net': {
    hook: 'Knows the old homes, not the new ones.',
    draw: ({rows, q}) => [rows([['training houses', 'error 1%', 'good'], ['new houses', 'error 40%', 'bad']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'high variance', 'good', {z: 20}))],
  },
  'bias-fix': {
    hook: 'Too weak? Give it more power.',
    draw: ({q, chain}) => [chain([['straight line,\nbad everywhere', 'info', 0, {z: 21}], ['more capacity,\nbetter features', 'good', 1, {z: 21}], ['fits the curve', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'overfitting': {
    hook: 'It learned the noise by heart.',
    draw: ({rows, q}) => [rows([['train', '99%', 'info'], ['test', '71%', 'bad']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'fits the noise', 'good', {z: 20}))],
  },
  'fit-ladder': {
    hook: 'Too stiff, right, too soft.',
    draw: ({steps}) => steps(['plain linear,\nfew features', 'medium model,\nregularized', 'very deep net,\ntiny data']),
  },
  'overfit-signs': {
    hook: 'See the gap, then calm it.',
    draw: (p) => p.rows([['train great, test weak', 'the sign', 'good'], ['more data, simpler, penalty', 'the cure', 'good'], ['cross-validation', 'the honest check', 'good']], {m: 0}),
  },
  'underfitting': {
    hook: 'It did not even learn the homework.',
    draw: ({rows, q}) => [rows([['train', '62%', 'bad'], ['test', '60%', 'bad']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'learned too little', 'good', {z: 20}))],
  },
  'regularization-trade': {
    hook: 'A little bias, much calmer.',
    draw: (p) => p.rows([['variance', 'goes down a lot', 'good'], ['bias', 'goes up a little', 'warn']], {m: 0}),
  },
  'l1-l2-facts': {
    hook: 'One zeroes, two shrinks.',
    draw: (p) => p.rows([['L1: |w|', 'can make a weight 0', 'good'], ['L2: w²', 'makes weights small', 'good'], ['elastic net', 'L1 + L2', 'good']], {m: 0}),
  },
  'zeroing-order': {
    hook: 'One cuts, two squeezes.',
    draw: ({steps}) => steps(['L1 lasso', 'L2 ridge']),
  },
  'sparse-l1': {
    hook: 'Need few features? Lasso.',
    draw: (p) => p.rows([['0.9  0.1  0.05', '0.8  0  0', 'good']], {heads: ['weights before','after L1'], m: 1, rm: 1}),
  },
  'elastic-net': {
    hook: 'Both ropes at once.',
    draw: ({q, chain}) => [chain([['L1', 'info', 0, {z: 21}], ['+', 'good', 1, {z: 21}], ['L2', 'info', 0, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'a mix of the two penalties', 'good', {z: 21}))],
  },
  'bank-interpretability': {
    hook: '"Computer says no" is not enough.',
    draw: (p) => p.rows([['customer asks why?', 'explain it', 'good'], ['is it fair?', 'find the bias', 'good'], ['the law', 'compliance', 'good']], {m: 0}),
  },
  'explain-tools': {
    hook: 'Weights, trees, SHAP.',
    draw: (p) => p.rows([['linear model', 'coefficients', 'good'], ['tree', 'feature importance', 'good'], ['any model', 'SHAP values', 'good']], {m: 0}),
  },
  'explain-order': {
    hook: 'Easy, a bit harder, black box.',
    draw: ({steps}) => steps(['sparse\nlinear model', 'one small tree', 'deep net,\nbig ensemble']),
  },
  'lime': {
    hook: 'Zoom in until it looks straight.',
    draw: ({q, chain}) => [chain([['one prediction', 'info', 0, {z: 21}], ['try points\nnear it', 'gray', 0, {z: 21}], ['simple linear\nmodel, only here', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'shap': {
    hook: 'Who gave how much to the team?',
    draw: ({q, chain}) => [chain([['all teams\nof features', 'info', 0, {z: 21}], ['with and\nwithout x', 'gray', 0, {z: 21}], ['average\nshare of x', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'kfold-why': {
    hook: 'Everyone takes the exam once.',
    draw: ({q, cells}) => [cells(['train', 'train', 'test', 'train', 'train'], {y: 55, h: 64, hit: [2], idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'the test block moves: a steadier estimate', 'good', {z: 21}))],
  },
  'kfold-steps': {
    hook: 'Cut, turn, average.',
    draw: ({steps}) => steps(['shuffle, cut\ninto k folds', 'train on the rest,\nscore fold i', 'average the\nk scores']),
  },
  'cv-facts': {
    hook: 'One out, big data, only the past.',
    draw: (p) => p.rows([['LOOCV', 'k = n', 'good'], ['very much data', 'one fixed split\nis enough', 'good'], ['time series', 'train only on the past', 'good']], {m: 0}),
  },
  'time-series-cv': {
    hook: 'Do not read tomorrow\'s paper.',
    draw: ({steps}) => steps(['pick a day', 'train on before', 'score on after']),
  },
  'validation-set': {
    hook: 'Practice exam and real exam.',
    draw: (p) => p.rows([['train', 'learn', 'info'], ['validation', 'choose settings', 'good'], ['test', 'once, at the end', 'info']], {m: 0}),
  },
  'bootstrap-replace': {
    hook: 'Draw, put back, draw again.',
    draw: ({q, cells}) => [cells(['7', '3', '7', '9', '3'], {y: 55, h: 64, idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'with replacement: doubles are fine', 'good', {z: 21}))],
  },
  'bootstrap-uses': {
    hook: 'Doubt, rare ones, forests.',
    draw: (p) => p.rows([['how sure am I?', 'many samples,\nsee the spread', 'good'], ['rare class', 'draw it more often', 'good'], ['random forest', 'one sample per tree', 'good']], {m: 0}),
  },
  'bagging-steps': {
    hook: 'Bag, train, again, vote.',
    draw: ({steps}) => steps(['draw a bootstrap sample', 'train a model on it', 'do it many times', 'average or vote']),
  },
  'bagging-name': {
    hook: 'B + agg.',
    draw: ({q, chain}) => [chain([['bootstrap', 'good', 1, {z: 21}], ['aggregating', 'good', 1, {z: 21}], ['bagging', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'grid-cost': {
    hook: 'It multiplies.',
    draw: ({q, chain}) => [chain([['5 values', 'info', 0, {z: 21}], ['× 5 = 25', 'bad', 1, {z: 21}], ['× 5 = 125', 'bad', 1, {z: 21}], ['× 5 = 625', 'bad', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'each new setting multiplies the cost', 'bad', {z: 21}))],
  },
  'tuning-facts': {
    hook: 'Random, not on the test, these knobs.',
    draw: (p) => p.rows([['random search', 'samples many\nsettings at once', 'good'], ['tune on', 'validation, never\nthe test set', 'good'], ['learning rate, max depth', 'are hyperparameters', 'good']], {m: 0}),
  },
  'tuning-steps': {
    hook: 'Choose, try, one last exam.',
    draw: ({steps}) => steps(['choose the\nsearch method', 'score on\nvalidation', 'once on the\ntest set']),
  },
  'hyperparameter': {
    hook: 'You turn the knob, it learns the weight.',
    draw: (p) => p.rows([['weight', 'the model learns it', 'info'], ['hyperparameter', 'you set it before', 'good']], {m: 0}),
  },
  'early-stopping': {
    hook: 'Stop when the exam gets worse.',
    draw: ({rows, q}) => [rows([['epoch 5', 'train 80, val 78', 'info'], ['epoch 20', 'train 90, val 84', 'good'], ['epoch 50', 'train 99, val 76', 'bad']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'overfitting: stop early', 'good', {z: 20}))],
  },
  'curve-reading': {
    hook: 'Apart, both low, never meeting.',
    draw: (p) => p.rows([['the two lines go apart', 'overfitting', 'good'], ['both stay bad', 'underfitting', 'good'], ['a gap that stays', 'data are not alike', 'good']], {m: 0}),
  },
  'selection-order': {
    hook: 'Quality, cost, worth it?',
    draw: ({steps}) => steps(['compare on\nvalidation', 'how does cost\ngrow with n, d?', 'is the gain\nworth it?']),
  },
  'slow-model': {
    hook: 'A bit better, much too slow.',
    draw: ({rows, q}) => [rows([['model A', '0.912 in 5 ms', 'info'], ['model B', '0.914 in 900 ms', 'warn']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'time and money can win', 'good', {z: 20}))],
  },
};

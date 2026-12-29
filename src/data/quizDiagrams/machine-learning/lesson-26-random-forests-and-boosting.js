import {box} from '../kit.js';

export default {
  'deep-tree-memorizes': {
    hook: 'One leaf for each row.',
    draw: ({q, chain}) => [chain([['100 rows', 'info', 0, {z: 21}], ['very deep tree', 'gray', 0, {z: 21}], ['100 leaves', 'bad', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'it knows the rows by heart', 'bad', {z: 21}))],
  },
  'forest-variety': {
    hook: 'Different bags, different questions.',
    draw: (p) => p.rows([['rows', 'a bootstrap\nsample per tree', 'good'], ['each split', 'a random part\nof the features', 'good'], ['trees', 'on their own,\nin parallel', 'good']], {m: 0}),
  },
  'forest-steps': {
    hook: 'Bag, grow, vote.',
    draw: ({steps}) => steps(['draw a bootstrap\nsample', 'grow a tree,\nrandom features', 'average the votes']),
  },
  'bagging-variance': {
    hook: 'Many shaky hands, one calm line.',
    draw: ({rows, q}) => [rows([['1 tree', 'jumps a lot', 'bad'], ['500 trees, averaged', 'calm', 'good']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'less variance', 'good', {z: 20}))],
  },
  'boosting-idea': {
    hook: 'Each one fixes the last one.',
    draw: ({q, chain}) => [chain([['weak tree 1', 'info', 0, {z: 21}], ['tree 2 fixes\nits errors', 'good', 1, {z: 21}], ['tree 3 fixes\nthe rest', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'adaboost-facts': {
    hook: 'Stumps, heavier mistakes, louder experts.',
    draw: (p) => p.rows([['weak learner', 'a stump: one question', 'good'], ['wrong points', 'get more weight', 'good'], ['final vote', 'good learners count more', 'good']], {m: 0}),
  },
  'gradient-round': {
    hook: 'What is missing? Learn it, add a bit.',
    draw: ({steps}) => steps(['residuals of F', 'fit a small\ntree h', 'F = F + ν · h']),
  },
  'gbm-vs-ada': {
    hook: 'One learns the rest, one shouts at the hard ones.',
    draw: (p) => p.rows([['GBM', 'fits the residuals', 'good'], ['AdaBoost', 'more weight on\nhard points', 'good']], {m: 0}),
  },
};

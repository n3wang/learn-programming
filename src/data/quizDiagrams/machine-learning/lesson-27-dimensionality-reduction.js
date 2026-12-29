import {box} from '../kit.js';

export default {
  'curse-dimension': {
    hook: 'A big empty sky.',
    draw: ({rows, q}) => [rows([['100 points in 1 D', 'crowded', 'info'], ['100 points in 100 D', 'all far apart', 'bad']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, '"near" means nothing any more', 'good', {z: 20}))],
  },
  'curse-answers': {
    hook: 'More, fewer, squeeze.',
    draw: (p) => p.rows([['rows', 'collect more', 'good'], ['features', 'drop some', 'good'], ['space', 'PCA, embeddings', 'good']], {m: 0}),
  },
  'reduce-to-see': {
    hook: '50 columns on one page.',
    draw: ({q, chain}) => [chain([['50 dimensions', 'info', 0, {z: 21}], ['reduce', 'gray', 0, {z: 21}], ['a 2D picture', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'first-pc': {
    hook: 'Look along the longest side.',
    draw: (p) => p.rows([['along the cloud', 'most variance: PC 1', 'good'], ['across the cloud', 'little: PC 2', 'info']], {m: 0}),
  },
  'pca-facts': {
    hook: 'Right angles, add up, straight.',
    draw: (p) => p.rows([['PC 2 and PC 1', 'at right angles', 'good'], ['how many?', 'cumulative variance', 'good'], ['t-SNE bends, PCA', 'is linear', 'good']], {m: 0}),
  },
  'pca-steps': {
    hook: 'Center, find, project.',
    draw: ({steps}) => steps(['center,\nstandardize', 'eigenvectors,\nsorted', 'project on\nthe top k']),
  },
  'pca-pitfall': {
    hook: 'The loudest one wins.',
    draw: (p) => p.rows([['salary: 0 to 100,000', 'takes over PC 1', 'bad'], ['age: 0 to 100', 'not seen', 'gray'], ['one outlier', 'turns the axis', 'bad']], {m: 0}),
  },
};

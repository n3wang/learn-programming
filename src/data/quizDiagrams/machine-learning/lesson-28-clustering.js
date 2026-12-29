import {box} from '../kit.js';

export default {
  'unsupervised': {
    hook: 'Nobody gives the answers.',
    draw: (p) => p.rows([['supervised', 'X and y', 'info'], ['clustering', 'only X', 'good']], {m: 0}),
  },
  'good-clusters': {
    hook: 'Close friends, far strangers.',
    draw: (p) => p.rows([['inside a cluster', 'very alike', 'good'], ['between clusters', 'very different', 'good']], {m: 0}),
  },
  'cluster-outlier': {
    hook: 'The one who stands alone.',
    draw: ({q, chain}) => [chain([['● ● ●', 'info', 0, {z: 21}], ['● ● ●', 'info', 0, {z: 21}], ['▲', 'bad', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'find the strange one: fraud?', 'good', {z: 21}))],
  },
  'kmeans-iteration': {
    hook: 'Go to the nearest, move the flag.',
    draw: ({q, chain}) => [chain([['2 centers', 'info', 0, {z: 21}], ['points go to\nthe nearest', 'good', 1, {z: 21}], ['centers move\nto the mean', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'kmeans-facts': {
    hook: 'Squares, straight distance, lucky start.',
    draw: (p) => p.rows([['makes small', 'squared distances\nin clusters', 'good'], ['distance', 'Euclidean', 'good'], ['start', 'matters: try several', 'warn']], {m: 0}),
  },
  'kmeans-steps': {
    hook: 'Join, move, stop.',
    draw: ({steps}) => steps(['each point to its\nnearest center', 'center = mean\nof its points', 'stop when\nnothing changes']),
  },
  'elbow': {
    hook: 'Where the arm bends.',
    draw: (p) => p.rows([['1', '900', 'good'], ['2', '400', 'good'], ['3 (the elbow)', '120', 'good'], ['4', '105', 'good']], {m: 0, heads: ['k','error (SSE)'], rm: 1}),
  },
  'hierarchical': {
    hook: 'Small groups marry, until one is left.',
    draw: ({q, chain}) => [chain([['A, B, C, D', 'info', 0, {z: 21}], ['AB, C, D', 'good', 1, {z: 21}], ['AB, CD', 'good', 1, {z: 21}], ['ABCD', 'good', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'draw it: a dendrogram', 'good', {z: 21}))],
  },
  'dbscan-when': {
    hook: 'No k, any shape, finds loners.',
    draw: (p) => p.rows([['how many clusters?', 'you do not say', 'good'], ['shape', 'any', 'good'], ['lonely points', 'marked as outliers', 'good']], {m: 0}),
  },
  'dbscan-minus-one': {
    hook: 'Minus one: no friends.',
    draw: (p) => p.rows([['label 0', 'cluster 0', 'info'], ['label 1', 'cluster 1', 'info'], ['label −1', 'noise', 'good']], {m: 0}),
  },
  'gmm-assume': {
    hook: 'Some bells, mixed.',
    draw: ({q, chain}) => [chain([['bell 1 · 0.6', 'info', 0, {z: 21}], ['+', 'gray', 0, {z: 21}], ['bell 2 · 0.4', 'info', 0, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'a weighted mix of Gaussians', 'good', {z: 21}))],
  },
  'gmm-vs-kmeans': {
    hook: 'Soft and oval, hard and round.',
    draw: (p) => p.rows([['what it learns', 'mean and spread,\nnot only the mean', 'good'], ['answer', '70% A, 30% B,\nnot only "A"', 'good'], ['shape', 'ovals, not only balls', 'good']], {m: 0}),
  },
  'responsibility': {
    hook: 'How much are you mine?',
    draw: ({rows, q}) => [rows([['cluster 1', '0.7', 'good'], ['cluster 2', '0.3', 'good']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'γ: chance that x came from j', 'good', {z: 20}))],
  },
};

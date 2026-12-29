import {box} from '../kit.js';

export default {
  'perceptron': {
    hook: 'Weigh, add, switch.',
    draw: ({q, chain}) => [chain([['x₁, x₂, x₃', 'info', 0, {z: 21}], ['Σ w·x + b', 'good', 1, {z: 21}], ['activation', 'good', 1, {z: 21}], ['output', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'mlp-facts': {
    hook: 'Stacked, bent, in the middle.',
    draw: (p) => p.rows([['MLP', 'many perceptrons\nin layers', 'good'], ['nonlinear activation', 'bent borders', 'good'], ['hidden layer', 'between in and out', 'good']], {m: 0}),
  },
  'deep-learning': {
    hook: 'Lines, then eyes, then faces.',
    draw: ({q, chain}) => [chain([['pixels', 'info', 0, {z: 21}], ['lines', 'good', 1, {z: 21}], ['eyes', 'good', 1, {z: 21}], ['face', 'good', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'many hidden layers', 'good', {z: 21}))],
  },
  'backprop': {
    hook: 'The blame goes backward.',
    draw: ({q, chain}) => [chain([['loss', 'info', 0, {z: 21}], ['layer 3', 'good', 1, {z: 21}], ['layer 2', 'good', 1, {z: 21}], ['layer 1', 'good', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'chain rule: a gradient for every weight', 'good', {z: 21}))],
  },
  'common-losses': {
    hook: 'Numbers squared, classes crossed.',
    draw: (p) => p.rows([['predict a number', 'MSE', 'good'], ['predict a class', 'cross-entropy', 'good']], {m: 0}),
  },
  'training-step': {
    hook: 'Forward, back, step.',
    draw: ({steps}) => steps(['forward, loss', 'backprop:\ngradients', 'update the\nweights']),
  },
  'lr-too-big': {
    hook: 'Giant steps over the valley.',
    draw: ({q, cells}) => [cells(['5', '−7', '11', '−19'], {y: 55, h: 64, idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'it diverges', 'bad', {z: 21}))],
  },
  'vanishing': {
    hook: 'A whisper through ten rooms.',
    draw: ({q, chain}) => [chain([['0.2', 'info', 0, {z: 21}], ['× 0.2', 'gray', 0, {z: 21}], ['× 0.2', 'gray', 0, {z: 21}], ['0.008', 'bad', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'early layers learn almost nothing', 'bad', {z: 21}))],
  },
  'gradient-helps': {
    hook: 'ReLU, a shortcut, a cap.',
    draw: (p) => p.rows([['activation', 'ReLU', 'good'], ['path', 'skip connections,\nLSTM gates', 'good'], ['exploding', 'clip the gradient', 'good']], {m: 0}),
  },
  'momentum': {
    hook: 'A ball that rolls.',
    draw: (p) => p.rows([['without', 'zigzag', 'bad'], ['with momentum', 'old steps add up: smooth', 'good']], {m: 0}),
  },
  'dropout': {
    hook: 'Some players sit out.',
    draw: ({q, cells}) => [cells(['on', 'off', 'on', 'on', 'off'], {y: 55, h: 64, hit: [1, 4], idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'random units off in training: less overfitting', 'good', {z: 21}))],
  },
  'generalize-helps': {
    hook: 'More data, normalize, drop.',
    draw: (p) => p.rows([['data', 'more, or augmented', 'good'], ['layers', 'batch normalization', 'good'], ['units', 'dropout', 'good']], {m: 0}),
  },
  'standardize': {
    hook: 'Same size, same voice.',
    draw: (p) => p.rows([['salary 80,000 and age 35', 'wild steps', 'bad'], ['1.2 and −0.4', 'calm steps', 'good']], {m: 0}),
  },
  'cnn-vision': {
    hook: 'A small window over the photo.',
    draw: ({q, chain}) => [chain([['image', 'info', 0, {z: 21}], ['small\nfilters: local\nshapes', 'good', 1, {z: 21}], ['pooling:\nkeep the\nstrong', 'good', 1, {z: 21}], ['class', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'rnn-facts': {
    hook: 'Memory, in order, any length.',
    draw: (p) => p.rows([['hidden state', 'remembers over time', 'good'], ['text, sound, video', 'in order', 'good'], ['length', 'can change', 'good']], {m: 0}),
  },
  'lstm-gates': {
    hook: 'Three doors for the memory.',
    draw: (p) => p.rows([['forget gate', 'what to erase', 'good'], ['input gate', 'what to write', 'good'], ['output gate', 'what to show', 'good']], {m: 0}),
  },
  'cnn-steps': {
    hook: 'Filter, shrink, decide.',
    draw: ({steps}) => steps(['convolution', 'pooling', 'dense + softmax']),
  },
};

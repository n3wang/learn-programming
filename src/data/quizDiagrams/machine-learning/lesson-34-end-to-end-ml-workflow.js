import {box} from '../kit.js';

export default {
  'clarify-first': {
    hook: 'Ask before you build.',
    draw: ({q, chain}) => [chain([['goal, limits, baseline,\ncost of errors', 'good', 1, {z: 21}], ['only then: a model', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'clarify-early': {
    hook: 'How fast, how simple, how bad?',
    draw: (p) => p.rows([['how fast?', 'latency, traffic', 'good'], ['do we need ML?', 'maybe a rule is enough', 'good'], ['if it is wrong?', 'what does it cost?', 'good']], {m: 0}),
  },
  'decoupled-parts': {
    hook: 'Eyes and driver, apart.',
    draw: ({q, chain}) => [chain([['camera', 'info', 0, {z: 21}], ['see:\nperception', 'good', 1, {z: 21}], ['decide:\nplanning', 'good', 1, {z: 21}], ['car', 'info', 0, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'each part can get better alone', 'good', {z: 21}))],
  },
  'satisficing': {
    hook: 'Good enough here, best there.',
    draw: (p) => p.rows([['recall', 'must be ≥ 0.95', 'good'], ['precision', 'then as high as we can', 'good']], {m: 0}),
  },
  'metric-practice': {
    hook: 'Money, baseline, trade-off.',
    draw: (p) => p.rows([['tie it to', 'the business', 'good'], ['know first', 'the baseline', 'good'], ['say aloud', 'precision or recall?', 'good']], {m: 0}),
  },
  'missing-values': {
    hook: 'Ask why it is empty.',
    draw: ({q, chain}) => [chain([['empty cell', 'info', 0, {z: 21}], ['why?', 'good', 1, {z: 21}], ['fill, model,\nor drop', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'data-sources': {
    hook: 'Ask people, make it, buy it.',
    draw: (p) => p.rows([['labels', 'crowdsourcing', 'good'], ['rare events', 'augment, simulate', 'good'], ['still not enough', 'buy a dataset', 'good']], {m: 0}),
  },
  'serving-skew': {
    hook: 'The world moved on.',
    draw: ({rows, q}) => [rows([['trained on', 'photos in summer', 'info'], ['live now', 'photos in snow', 'bad']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'live data drifted away', 'good', {z: 20}))],
  },
  'deployment-topics': {
    hook: 'How, when again, is it well?',
    draw: (p) => p.rows([['how to serve', 'online, batch or both', 'good'], ['data gets old', 'train again', 'good'], ['after launch', 'watch the quality', 'good']], {m: 0}),
  },
  'workflow-order': {
    hook: 'Frame, build, ship.',
    draw: ({steps}) => steps(['problem,\nmetric, data', 'features,\nmodel, evaluate', 'deploy, watch,\nimprove']),
  },
};

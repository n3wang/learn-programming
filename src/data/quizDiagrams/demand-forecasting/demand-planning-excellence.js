export default {
  'efficacy-efficiency': {
    hook: 'It helps, and it costs little.',
    draw: (p) => p.rows([['efficacy', 'helps to decide', 'good'], ['efficiency', 'little work', 'good']], {m: 0}),
  },
  'start-decision': {
    hook: 'First ask: what for?',
    draw: ({q, chain}) => [chain([['which decision?', 'good', 1, {z: 21}], ['data', 'info', 0, {z: 21}], ['model', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'fva-meaning': {
    hook: 'Better or worse than before me?',
    draw: (p) => p.rows([['before my step', 'error 40%', 'info'], ['after my step', '37%: + 3', 'good']], {m: 0}),
  },
  'framework-five': {
    hook: 'Goal, data, measure, model, review.',
    draw: ({steps}) => steps(['objective', 'data', 'metrics', 'model', 'review']),
  },
  'store-setup': {
    hook: 'Each item, each shop, each week.',
    draw: (p) => p.rows([['level', 'SKU × store × week', 'good'], ['who', 'machine first,\npeople for key items', 'good']], {m: 0}),
  },
  'causal-budget': {
    hook: 'Turn the knob, see what happens.',
    draw: ({q, chain}) => [chain([['price, ads', 'info', 0, {z: 21}], ['model', 'good', 1, {z: 21}], ['what if …?', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'review-300': {
    hook: 'Hours to minutes, by three.',
    draw: ({q, chain}) => [chain([['15 × 60 = 900', 'info', 0, {z: 21}], ['/ 3', 'gray', 0, {z: 21}], ['300', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'granular-rank': {
    hook: 'Small box to big box.',
    draw: ({steps}) => steps(['SKU, store, week', 'SKU, country, month', 'family, region, month', 'brand, year']),
  },
  'new-process-steps': {
    hook: 'Why, level, data, measure, model, who.',
    draw: ({steps}) => steps(['decisions', 'level, horizon', 'data', 'metrics', 'baseline', 'who may edit']),
  },
  'effort-rank': {
    hook: 'Big with news, big calm, small calm.',
    draw: ({steps}) => steps(['big, promotion', 'big, stable', 'small, stable']),
  },
  'lookout': {
    hook: 'The person on the mast.',
    draw: (p) => p.rows([['lookout', 'says what is ahead', 'good'], ['captain', 'decides', 'info']], {m: 0}),
  },
  'accurate-useless': {
    hook: 'Right, but for nobody.',
    draw: (p) => p.rows([['too late', 'useless', 'bad'], ['wrong level', 'useless', 'bad'], ['right level, for\nthe decision', 'useful', 'good', 'b']], {m: 0}),
  },
  'primary-data': {
    hook: 'What they wanted, and why.',
    draw: (p) => p.rows([['unconstrained demand', 'what they wanted', 'good', 'b'], ['drivers', 'why', 'good', 'b']], {m: 0}),
  },
  'two-metric-families': {
    hook: 'How far, and which side.',
    draw: (p) => p.rows([['how far off?', 'accuracy', 'good'], ['which side?', 'bias', 'good']], {m: 0}),
  },
  'baseline-first': {
    hook: 'The machine does the easy 90%.',
    draw: ({q, chain}) => [chain([['model first', 'good', 1, {z: 21}], ['then', 'gray', 0, {z: 21}], ['people, where\nit helps', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
};

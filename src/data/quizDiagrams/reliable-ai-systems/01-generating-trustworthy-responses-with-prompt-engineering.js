export default {
  'no-temperature': {
    hook: 'This car has no such knob.',
    draw: (p) => p.rows([['normal model', 'temperature = 0.3', 'info'], ['reasoning model', 'effort = low,\nmedium, high', 'good']], {m: 0}),
  },
  'on-premises-model': {
    hook: 'The data never leaves the house.',
    draw: (p) => p.rows([['API of a company', 'data goes out', 'bad'], ['open model, own server', 'data stays in', 'good']], {m: 0}),
  },
  'low-temperature': {
    hook: 'Cold is calm: the same each time.',
    draw: (p) => p.rows([['temperature 1.0', 'each time another answer', 'warn'], ['temperature 0.1 + seed', 'nearly always the same', 'good']], {m: 0}),
  },
  'zero-still-wrong': {
    hook: 'The same wrong answer, every time.',
    draw: (p) => p.rows([['temperature 0', 'same answer,\nmay be wrong', 'warn'], ['facts from RAG, tools', 'tied to the truth', 'good']], {m: 0}),
  },
  'frequency-penalty': {
    hook: 'Said it already? Pay for it.',
    draw: ({q, chain}) => [chain([['laptop A', 'info', 0, {z: 21}], ['laptop A', 'info', 0, {z: 21}], ['penalty', 'good', 1, {z: 21}], ['laptop B', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'vote-on-key': {
    hook: 'Count the answer, not the sentence.',
    draw: (p) => p.rows([['"It is 42." "The\nanswer: 42"', '1 vote and 1 vote', 'bad'], ['42, 42', '2 votes', 'good']], {m: 0}),
  },
  'few-shot-slang': {
    hook: 'Show it one time.',
    draw: ({q, chain}) => [chain([['"cozzy" = ?', 'info', 0, {z: 21}], ['one example\nin the prompt', 'good', 1, {z: 21}], ['sweater', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'chain-of-thought': {
    hook: 'Show your work.',
    draw: (p) => p.rows([['just the answer', 'wrong', 'bad'], ['step by step', '3 + 5 = 8, even', 'good']], {m: 0}),
  },
  'self-consistency': {
    hook: 'Ask five times. Do they agree?',
    draw: (p) => p.rows([['7, 7, 7, 7, 7', 'sure', 'good'], ['7, 3, 9, 7, 1', 'not sure', 'bad']], {m: 0}),
  },
  'tree-of-thought': {
    hook: 'Try all the roads, take the best.',
    draw: ({q, chain}) => [chain([['problem', 'info', 0, {z: 21}], ['3 ideas', 'good', 1, {z: 21}], ['compare', 'good', 1, {z: 21}], ['best one', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'tree-order': {
    hook: 'Many, weigh, pick, tell.',
    draw: ({steps}) => steps(['make several ideas', 'good and bad of each', 'pick the best', 'write the answer']),
  },
  'function-weather': {
    hook: 'Look out of the window, do not guess.',
    draw: ({q, chain}) => [chain([['weather now?', 'info', 0, {z: 21}], ['ask the\nweather API', 'good', 1, {z: 21}], ['model says\nit nicely', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'tool-error-back': {
    hook: 'Tell it what is wrong, it tries again.',
    draw: ({q, chain}) => [chain([['{city: Paris}', 'info', 0, {z: 21}], ['"missing\nlocation"', 'good', 1, {z: 21}], ['{location:\nParis}', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'function-order': {
    hook: 'Ask, call, run, return, answer.',
    draw: ({steps}) => steps(['message + tools\nto the model', 'model wants\na tool', 'your code runs it', 'result back\nto the model', 'model writes\nthe answer']),
  },
};

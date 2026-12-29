import {t, box} from '../kit.js';

export default {
  'temperature-zero': {
    hook: 'Zero heat: always the same choice.',
    draw: ({q, chain}) => [t(320, 38, 'temperature = 0', {b: 1, z: 21, w: 600}), chain([['run 1', 'info', 0, {z: 21}], ['blue', 'good', 1, {m: 1, z: 21}]], {y: 60, h: 77}), chain([['run 2', 'info', 0, {z: 21}], ['blue', 'good', 1, {m: 1, z: 21}]], {y: 153, h: 77})],
  },
  'topp-vs-topk': {
    hook: 'k counts heads. p counts percent.',
    draw: (p) => p.rows([['top_k', 'a fixed number of tokens', 'good'], ['top_p', 'tokens until the sum is p', 'good']], {z: 21, lw: 200}),
  },
  'bare-prompt': {
    hook: 'No task given: it just goes on talking.',
    draw: (p) => p.rows([['"The sky is"', '" blue."', 'good'], ['"Translate: The sky is"', 'does a task', 'info']], {m: 0, z: 20}),
  },
  'primacy-recency': {
    hook: 'We remember the first and the last.',
    draw: ({q, cells}) => [cells(['start', '·', '·', '·', 'end'], {y: 55, h: 64, hide: [0, 4], idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'the middle is easily forgotten', 'good', {z: 21}))],
  },
  'format-component': {
    hook: 'Show the shape of the box.',
    draw: (p) => p.rows([['no format', 'it invents one', 'warn'], ['"Answer as JSON: {name, age}"', 'the shape you need', 'good', 'b']], {m: 0, z: 19, lw: 320}),
  },
  'shot-count': {
    hook: 'Count the examples: 0, 1, a few.',
    draw: (p) => p.rows([['zero-shot', '0 examples', 'info'], ['one-shot', '1 example', 'info'], ['few-shot', '2 or more', 'good']], {m: 0, z: 22}),
  },
  'split-prompts': {
    hook: 'Small steps, each done well.',
    draw: ({q, chain}) => [chain([['one big\ntask', 'info', 0, {z: 21}], ['step 1', 'good', 1, {z: 21}], ['step 2', 'good', 1, {z: 21}], ['step 3', 'good', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'each with its own settings', 'good', {z: 21}))],
  },
  'step-by-step': {
    hook: 'Write the steps, use the steps.',
    draw: (p) => p.rows([['answer at once', 'one big guess', 'bad'], ['think step by step', 'each step helps the next', 'good', 'b']], {m: 0, z: 20}),
  },
  'self-consistency-cost': {
    hook: 'Five votes cost five runs.',
    draw: ({q, chain}) => [chain([['n runs', 'info', 0, {z: 21}], ['majority:\nmore reliable', 'good', 1, {z: 21}], ['n × the cost', 'warn', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'tree-one-prompt': {
    hook: 'Three experts in one head.',
    draw: ({q, chain}) => [chain([['one prompt', 'info', 0, {z: 21}], ['expert A, B, C\ndiscuss inside it', 'good', 1, {z: 21}], ['one answer', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'grammar-constrained': {
    hook: 'A rail, not advice.',
    draw: (p) => p.rows([['examples', 'a hint: it\ncan break out', 'warn'], ['grammar', 'wrong tokens\nare blocked', 'good']], {m: 0, z: 21}),
  },
  'json-failed': {
    hook: 'It stopped too early and added extras.',
    draw: ({q, term}) => [term(20, 59, 370, 132, ['{"name": "Elf",', ' "mood": {r|"happy",}', ' "armor": {r|"lea}'], {z: 20}), q(410, 75, 210, 100, box(410, 75, 210, 100, 'cut off, and fields\nnobody asked for', 'bad', {z: 21}))],
  },
};

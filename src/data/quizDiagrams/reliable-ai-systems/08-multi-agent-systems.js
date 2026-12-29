import {box} from '../kit.js';

export default {
  'node-returns-dict': {
    hook: 'Give back only what changed.',
    draw: ({q, chain}) => [chain([['state', 'info', 0, {z: 21}], ['node', 'gray', 0, {z: 21}], ['{products:\n[…]}', 'good', 1, {z: 21}], ['merged\ninto state', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'only-a-count': {
    hook: '"Three boots." Which ones?',
    draw: (p) => p.rows([['gets', '"Found 3 products"', 'bad'], ['needs', 'names and prices', 'good']], {m: 0}),
  },
  'small-then-large': {
    hook: 'The porter is small, the expert is big.',
    draw: (p) => p.rows([['where to send it?', 'small model', 'good'], ['write the answer', 'large model', 'good']], {m: 0}),
  },
  'weak-assert': {
    hook: 'Same meaning, other words.',
    draw: ({rows, q}) => [rows([['"costs $150"', 'passes', 'good'], ['"under 150 dollars"', 'fails, but is right', 'bad']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'test the data, not the words', 'good', {z: 20}))],
  },
  'fail-one-agent': {
    hook: 'Pull one plug and look.',
    draw: ({rows, q}) => [rows([['product agent', 'works: result is shown', 'good'], ['policy agent', 'fails on purpose', 'bad']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'user gets a kind note', 'good', {z: 20}))],
  },
  'langgraph-fit': {
    hook: 'Loops and a human: a graph.',
    draw: ({q, chain}) => [chain([['search', 'info', 0, {z: 21}], ['empty?\nagain', 'good', 1, {z: 21}], ['human\nsays yes', 'good', 1, {z: 21}], ['order', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'too-many-agents': {
    hook: 'Five cooks for one egg.',
    draw: (p) => p.rows([['one agent works well', 'keep it', 'good'], ['more agents', 'slower, dearer,\nmore faults', 'bad']], {m: 0}),
  },
};

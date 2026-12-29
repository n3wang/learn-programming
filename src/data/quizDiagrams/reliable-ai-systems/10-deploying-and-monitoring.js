import {t, box} from '../kit.js';

export default {
  'self-host-breakeven': {
    hook: 'When is buying cheaper than renting?',
    draw: ({q}) => [t(320, 38, '$5,000 per month, $0.0016 per request', {b: 1, z: 21, w: 600}), q(40, 60, 560, 75, box(40, 60, 560, 75, '5000 / 0.0016', 'good', {m: 1, z: 23})), q(40, 149, 560, 75, box(40, 149, 560, 75, 'about 3 million', 'good', {z: 23}))],
  },
  'privacy-failover': {
    hook: 'No nurse? Then wait, do not shout it out.',
    draw: ({q, chain}) => [chain([['private\nquestion', 'info', 0, {z: 21}], ['local model\nis down', 'bad', 0, {z: 21}], ['"please\ntry later"', 'good', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'never send it to the cloud', 'bad', {z: 21}))],
  },
  'vllm-batching': {
    hook: 'A bus, not taxis.',
    draw: (p) => p.rows([['generate()', 'one by one', 'bad'], ['vLLM, TGI', 'many together', 'good']], {m: 0}),
  },
  'input-output-price': {
    hook: 'Talking costs more than listening.',
    draw: ({rows, q}) => [rows([['input tokens', 'cheap', 'info'], ['output tokens', 'dearer', 'good']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'count them apart', 'good', {z: 20}))],
  },
  'quality-problem': {
    hook: '"200 OK", but nonsense.',
    draw: (p) => p.rows([['errors', '0.1%', 'info'], ['speed', 'normal', 'info'], ['answers', 'wrong or useless', 'bad']], {m: 0}),
  },
  'cost-per-request': {
    hook: 'Fewer guests, each one eats more.',
    draw: (p) => p.rows([['total cost: −25%', 'less traffic', 'info'], ['cost per request: +67%', 'something is wasteful', 'bad']], {m: 0}),
  },
  'prompt-version': {
    hook: 'Which recipe was it?',
    draw: ({q, chain}) => [chain([['quality falls', 'info', 0, {z: 21}], ['prompt_version\n= v7', 'good', 1, {z: 21}], ['this release', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'same-hour': {
    hook: 'Compare Monday 9 with Monday 9.',
    draw: (p) => p.rows([['the hour before', 'each morning:\nfalse alarm', 'bad'], ['same hour last week', 'fair', 'good']], {m: 0}),
  },
  'version-strings': {
    hook: 'Letters say 9 is after 1.',
    draw: ({rows}) => [t(320, 32, 'max("v1.9", "v1.10")', {b: 1, z: 19, w: 600, m: 1}), rows([['as text', 'v1.9', 'bad'], ['as numbers', 'v1.10', 'good']], {heads: ['', ''], m: 0})],
  },
  'shadow-test': {
    hook: 'It practices behind the curtain.',
    draw: (p) => p.rows([['live model', 'user sees this', 'good'], ['new model', 'gets a copy, only logged', 'good']], {m: 0}),
  },
  'honest-unknown': {
    hook: 'Do not punish honesty.',
    draw: ({rows, q}) => [rows([['"I don\'t know"', '−1', 'bad'], ['a made-up answer', '0: looks better', 'bad']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'punish only if the answer was there', 'good', {z: 20}))],
  },
  'triage-loop': {
    hook: 'Collect, group, find, fix, watch.',
    draw: ({steps}) => steps(['collect bad\nfeedback', 'group by topic', 'find the cause\nin the worst', 'fix, add to\nthe tests', 'watch it\nfor weeks']),
  },
};

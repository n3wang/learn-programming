import {t, box} from '../kit.js';

export default {
  'quantization': {
    hook: 'Fewer digits, smaller model.',
    draw: (p) => p.rows([['3.14159265', '32 bits', 'info'], ['3.14', 'fewer bits: small,\nfast, a bit less exact', 'good', 'b']], {z: 19, lw: 200}),
  },
  'chat-template-missing': {
    hook: 'It waits for its special form.',
    draw: (p) => p.rows([['pipeline', 'adds the template for you', 'info'], ['llm.invoke("Hi")', 'no template: empty answer', 'good']], {z: 19, lw: 260}),
  },
  'prompt-chain': {
    hook: 'The form is filled in automatically.',
    draw: ({q, chain}) => [chain([['your input', 'info', 0, {z: 21}], ['template', 'good', 1, {z: 21}], ['model', 'gray', 0, {z: 21}], ['answer', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'sequential-inputs': {
    hook: 'Each step sees what came before.',
    draw: ({q, chain}) => [chain([['summary', 'info', 0, {z: 21}], ['title', 'info', 0, {z: 21}], ['character:\nsummary + title', 'good', 1, {z: 21}], ['story', 'gray', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'stateless': {
    hook: 'Every call, a new stranger.',
    draw: (p) => p.rows([['call 1: "I am Ana"', '"Hi Ana"', 'info'], ['call 2: "Who am I?"', '"I do not know"', 'good']], {m: 0, z: 21}),
  },
  'window-vs-summary': {
    hook: 'Cut the old, or shorten the old.',
    draw: (p) => p.rows([['window memory', 'old turns are gone', 'good'], ['summary memory', 'old turns become short', 'good']], {m: 0, z: 21}),
  },
  'summary-cost': {
    hook: 'The secretary also takes time.',
    draw: ({q, chain}) => [chain([['your turn', 'info', 0, {z: 21}], ['extra call:\nwrite the summary', 'warn', 1, {z: 21}], ['answer', 'info', 0, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'slower, but a short prompt', 'good', {z: 21}))],
  },
  'agent-vs-chain': {
    hook: 'A chain is a train. An agent is a driver.',
    draw: (p) => p.rows([['chain', 'you fix the steps', 'info'], ['agent', 'the model chooses\nthe steps', 'good']], {m: 0, z: 22}),
  },
  'observation-step': {
    hook: 'Look at what happened, then think again.',
    draw: ({q, chain}) => [chain([['Thought', 'info', 0, {z: 21}], ['Action', 'info', 0, {z: 21}], ['Observation:\nthe result', 'good', 1, {z: 21}], ['Thought', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'react-needs-strong': {
    hook: 'The form is strict: a small model makes mistakes.',
    draw: ({rows}) => [t(320, 32, 'Thought / Action / Action Input / Observation', {b: 1, z: 19, w: 600}), rows([['small Phi-3', 'breaks the format', 'bad'], ['GPT-3.5', 'follows it', 'good']], {heads: ['', ''], m: 0, z: 22})],
  },
};

import {box} from '../kit.js';

export default {
  'clean-data-first': {
    hook: 'Bad teacher, bad student.',
    draw: ({q, chain}) => [chain([['old, wrong\nanswers', 'info', 0, {z: 21}], ['fix or remove', 'good', 1, {z: 21}], ['train', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'split-leakage': {
    hook: 'The exam has the homework questions.',
    draw: ({rows, q}) => [rows([['train', '"Where is my order?"', 'info'], ['test', '"Where\'s my order?"', 'bad']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'the score is too good', 'bad', {z: 20}))],
  },
  'qlora-gpu': {
    hook: 'Shrink the big one, train a small one.',
    draw: (p) => p.rows([['7B, full training', 'too big for 24 GB', 'bad'], ['QLoRA', '4-bit, about 3.4\nGB, plus adapters', 'good']], {m: 0}),
  },
  'lora-rank': {
    hook: 'Double r, double all.',
    draw: (p) => p.rows([['r = 8', '1 ×', 'info'], ['r = 16', '2 ×', 'good']], {m: 0}),
  },
  'overfit-checkpoint': {
    hook: 'Stop at the lowest point.',
    draw: ({q, cells}) => [cells(['0.9', '0.7', '0.5', '0.6', '0.8'], {y: 55, h: 64, hit: [2], idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'epoch 3: save this one', 'good', {z: 21}))],
  },
  'lora-forgets-less': {
    hook: 'Learns less, forgets less.',
    draw: (p) => p.rows([['full training', 'learns more,\nforgets more', 'info'], ['LoRA', 'learns less,\nforgets less', 'good']], {m: 0}),
  },
  'distill-text': {
    hook: 'Copy what the teacher says, not the brain.',
    draw: ({q, chain}) => [chain([['prompt', 'info', 0, {z: 21}], ['big model', 'gray', 0, {z: 21}], ['its text', 'good', 1, {z: 21}], ['student\nlearns it', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'rare-scenarios': {
    hook: 'Practice what you fail.',
    draw: ({q, chain}) => [chain([['rare\nreturns: bad', 'info', 0, {z: 21}], ['more teacher\nexamples', 'good', 1, {z: 21}], ['train\nagain', 'good', 1, {z: 21}], ['test again', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
};

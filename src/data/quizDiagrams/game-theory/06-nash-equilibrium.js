import {t} from '../kit.js';

export default {
  'rational-not-nash': {
    hook: 'Each has a reason, but they do not fit.',
    draw: (p) => p.rows([['(a, x)', 'Nash', 'info'], ['(b, y)', 'Nash', 'info'], ['(a, y)', 'a reason for\neach, but no Nash', 'good']], {m: 0}),
  },
  'nash-is-rationalizable': {
    hook: 'The small circle is inside the big one.',
    draw: ({q, chain}) => [chain([['Nash', 'good', 1, {z: 21}], ['is inside', 'gray', 0, {z: 21}], ['rationalizable', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'nothing-to-gain': {
    hook: 'If you stay, I stay.',
    draw: (p) => p.rows([['I stay', '5', 'info'], ['I switch alone', '5 or less', 'good']], {m: 0}),
  },
  'hawks-decline': {
    hook: 'Too many hawks: they hurt each other.',
    draw: ({q, chain}) => [t(320, 38, 'V = 4, C = 8', {b: 1, z: 21, w: 600}), chain([['80% hawks', 'info', 0, {z: 21}], ['fights\ncost much', 'good', 1, {z: 21}], ['down to V\n/ C = 50%', 'good', 1, {z: 21}]], {y: 105, h: 80})],
  },
  'mixed-indifferent': {
    hook: 'Both roads take the same time.',
    draw: (p) => p.rows([['only A', '3', 'info'], ['only B', '3', 'info'], ['the mix', '3', 'good']], {m: 0}),
  },
};

import {box} from '../kit.js';

export default {
  'rl-reward': {
    hook: 'Nobody says how. You get a cookie.',
    draw: (p) => p.rows([['supervised', '"the right answer is B"', 'info'], ['reinforcement', '"+1" or "−1"', 'good']], {m: 0}),
  },
  'rl-blocks': {
    hook: 'Cookie, plan, worth.',
    draw: (p) => p.rows([['reward', 'what is good now', 'good'], ['policy', 'what to do in each state', 'good'], ['value', 'what is good later', 'good']], {m: 0}),
  },
  'rl-step': {
    hook: 'Act, see, learn.',
    draw: ({steps}) => steps(['choose an action', 'see reward and\nnext state', 'update values\nor policy']),
  },
  'value-function': {
    hook: 'All the cookies to come.',
    draw: ({q, chain}) => [chain([['state s', 'info', 0, {z: 21}], ['r₁', 'good', 1, {z: 21}], ['+ γ r₂', 'good', 1, {z: 21}], ['+ γ² r₃', 'good', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'expected future reward', 'good', {z: 21}))],
  },
  'gamma-zero': {
    hook: 'Only now counts.',
    draw: (p) => p.rows([['γ = 0', 'only the next reward', 'good'], ['γ = 0.99', 'thinks far ahead', 'info']], {m: 0}),
  },
  'q-learning-facts': {
    hook: 'Best next, small step, no map.',
    draw: (p) => p.rows([['target uses', 'max Q(s′, ·)', 'good'], ['step size', 'α', 'good'], ['model of the world', 'not needed', 'good']], {m: 0}),
  },
  'epsilon-greedy': {
    hook: 'Mostly the best cafe, sometimes a new one.',
    draw: (p) => p.rows([['90%', 'take the best so far', 'good'], ['10% (ε)', 'try something else', 'good']], {m: 0}),
  },
};

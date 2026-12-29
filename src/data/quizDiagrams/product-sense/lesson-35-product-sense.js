import {box} from '../kit.js';

export default {
  'four-types': {
    hook: 'Measure, diagnose, invent, test.',
    draw: (p) => p.rows([['what do we count?', 'define metrics', 'good'], ['why did it fall?', 'diagnose a change', 'good'], ['what to build?', 'brainstorm features', 'good'], ['does it work?', 'design an A/B test', 'good']], {m: 0}),
  },
  'approach-habits': {
    hook: 'Ask, cut, think aloud.',
    draw: (p) => p.rows([['at the start', 'ask questions, even\nif you know it', 'good'], ['too big?', 'cut it to the\ntime you have', 'good'], ['while you think', 'say the trade-offs', 'good']], {m: 0}),
  },
  'vanity-metric': {
    hook: 'Pretty number, no value.',
    draw: (p) => p.rows([['1 million sign-ups', 'looks great, says little', 'bad'], ['used it this week', 'real value', 'info']], {m: 0}),
  },
  'metric-qualities': {
    hook: 'Useful, countable, clear.',
    draw: (p) => p.rows([['can I act on it?', 'meaningful', 'good'], ['can I get it soon?', 'measurable, timely', 'good'], ['does my boss get it?', 'understandable', 'good']], {m: 0}),
  },
  'guardrail': {
    hook: 'Win the race, do not crash the car.',
    draw: (p) => p.rows([['north star: clicks', '+10%', 'info'], ['guardrail: complaints', 'must not go up', 'good']], {m: 0}),
  },
  'experiment-setup': {
    hook: 'Plan before you look.',
    draw: (p) => p.rows([['main metric', 'written down before', 'good'], ['how many people?', 'power, smallest effect', 'good'], ['how long?', 'long enough', 'good'], ['who sees what?', 'random', 'good']], {m: 0}),
  },
  'skip-ab': {
    hook: 'Few people, no split, tiny win.',
    draw: (p) => p.rows([['50 visitors a week', 'too little traffic', 'good'], ['new public logo', 'cannot be split', 'good'], ['tiny gain, big work', 'not worth it', 'good']], {m: 0}),
  },
  'diagnosis-steps': {
    hook: 'Fence it, test it, name it.',
    draw: ({steps}) => steps(['scope: what,\nwhen, how big', 'test the\nbest ideas', 'sort: cause\nor symptom']),
  },
  'novelty-effect': {
    hook: 'A new toy is fun for a week.',
    draw: ({rows, q}) => [rows([['week 1', '+12%', 'good'], ['week 2', '+6%', 'good'], ['week 6', '+1%', 'good']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'look for the fall, check new users', 'good', {z: 20}))],
  },
};

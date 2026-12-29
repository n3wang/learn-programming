export default {
  'clarify-first': {
    hook: 'Ask, then draw.',
    draw: ({q, chain}) => [chain([['"Design it"', 'info', 0, {z: 21}], ['how many?\nhow long?', 'good', 1, {z: 21}], ['then draw', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'you-decide': {
    hook: 'Say a number and write it.',
    draw: ({q, chain}) => [chain([['"You decide"', 'info', 0, {z: 21}], ['say 10 million', 'good', 1, {z: 21}], ['write it down', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'friend-limit': {
    hook: 'A limit makes it small.',
    draw: ({q, chain}) => [chain([['one post', 'info', 0, {z: 21}], ['at most 5,000\nfriends', 'good', 1, {z: 21}], ['at most\n5,000 writes', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'four-steps': {
    hook: 'Ask, sketch, dig, close.',
    draw: ({steps}) => steps(['understand the problem', 'high-level design, ok?', 'go deep', 'wrap up']),
  },
  'deep-dive-topic': {
    hook: 'Dig where the gold is.',
    draw: (p) => p.rows([['look of the page', 'no', 'bad'], ['long URL → short key', 'yes, the heart of it', 'good']], {m: 0}),
  },
  'name-weakness': {
    hook: 'Know the weak spot and the cure.',
    draw: (p) => p.rows([['"It is perfect"', 'weak', 'bad'], ['"This part is\nslow, I would …"', 'strong', 'good']], {m: 0}),
  },
  'too-deep-early': {
    hook: 'You paint a door, there is no house.',
    draw: (p) => p.rows([['20 minutes: columns\nof one table', 'too early', 'bad'], ['first', 'the whole picture', 'good']], {m: 0}),
  },
  'ask-a-hint': {
    hook: 'Think aloud, then ask.',
    draw: (p) => p.rows([['stay silent', 'nobody can help', 'bad'], ['"I think of A or\nB, stuck at …"', 'get a hint', 'good']], {m: 0}),
  },
  'startup-vs-big': {
    hook: 'Same question, other shoes.',
    draw: (p) => p.rows([['startup', 'small, simple, cheap', 'good'], ['big company', 'large scale, many teams', 'good']], {m: 0}),
  },
};

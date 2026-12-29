export default {
  'mechanics-verbs': {
    hook: 'What can you do? Verbs.',
    draw: (p) => p.rows([['jump, shoot, trade', 'mechanics', 'good'], ['a red hat, a sad story', 'not a mechanic', 'bad']], {m: 0}),
  },
  'not-memory-test': {
    hook: 'Think, do not learn by heart.',
    draw: (p) => p.rows([['make a long list\nfrom memory', 'not the goal', 'bad'], ['play and ask "why?"', 'the goal', 'good']], {m: 0}),
  },
  'change-then-add': {
    hook: 'First turn one screw, then add one.',
    draw: ({q, chain}) => [chain([['the game', 'info', 0, {z: 21}], ['change 1\nold rule', 'good', 1, {z: 21}], ['add 1 new rule', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'designer-role': {
    hook: 'What do they do, what must they know?',
    draw: ({q, chain}) => [chain([['job ad', 'info', 0, {z: 21}], ['the tasks', 'good', 1, {z: 21}], ['experience,\nskills', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'input-output': {
    hook: 'One button, many things.',
    draw: (p) => p.rows([['input', 'how you start\nit: press A', 'good'], ['output', 'all you can do with it', 'good']], {m: 0}),
  },
  'max-output': {
    hook: 'One key, ten doors.',
    draw: (p) => p.rows([['1 input, many results', 'good', 'good'], ['many rules with exceptions', 'only rarely', 'bad']], {m: 0}),
  },
};

export default {
  'sophisticated-vote': {
    hook: 'Vote for the one that can win.',
    draw: ({q, chain}) => [chain([['Amendment', 'info', 0, {z: 21}], ['loses to the old rule', 'bad', 1, {z: 21}]], {y: 39, h: 80}), chain([['Bill', 'info', 0, {z: 21}], ['wins, better than\nthe old rule', 'good', 1, {z: 21}]], {y: 135, h: 80})],
  },
  'ultimatum': {
    hook: 'Take it or leave it.',
    draw: (p) => p.rows([['who offers', '1', 'good'], ['who answers', '0', 'good']], {m: 0}),
  },
  'immediate-agreement': {
    hook: 'We both see the end, so why wait?',
    draw: ({q, chain}) => [chain([['round 3', 'info', 0, {z: 21}], ['round 2', 'gray', 0, {z: 21}], ['round 1: deal', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'patience-share': {
    hook: 'Who can wait gets more.',
    draw: (p) => p.rows([['δ₂ goes up', 'Player 2 can wait', 'info'], ['Player 1\'s share', 'goes down', 'good']], {m: 0}),
  },
};

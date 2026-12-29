export default {
  'reinforcing-loop': {
    hook: 'Snow rolls, the ball gets bigger.',
    draw: ({q, chain}) => [chain([['win', 'info', 0, {z: 21}], ['more gold', 'good', 1, {z: 21}], ['stronger', 'good', 1, {z: 21}], ['win more', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'another-loop': {
    hook: 'Draw a new one, not the same.',
    draw: (p) => p.rows([['6.1.1', 'loop 1', 'info'], ['6.1.2', 'another loop\nin your game', 'good']], {m: 0}),
  },
  'meta-system': {
    hook: 'What you do between two games.',
    draw: ({q, chain}) => [chain([['match', 'info', 0, {z: 21}], ['reward', 'good', 1, {z: 21}], ['buy, get\nbetter', 'good', 1, {z: 21}], ['next match', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'free-to-play-meta': {
    hook: 'A reason to come back tomorrow.',
    draw: ({q, chain}) => [chain([['match is over', 'info', 0, {z: 21}], ['something\nstill grows', 'good', 1, {z: 21}], ['you come back', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
};

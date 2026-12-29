export default {
  'empty-threat': {
    hook: '"I will fight!" And then you do not.',
    draw: (p) => p.rows([['fight', 'less', 'bad'], ['make room', 'more', 'good']], {m: 0, heads: ['after entry','the incumbent gets']}),
  },
  'commitment-helps': {
    hook: 'Throw the key away.',
    draw: ({q, chain}) => [chain([['commit to fight', 'info', 0, {z: 21}], ['entrant\nbelieves it', 'good', 1, {z: 21}], ['stays out', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'stackelberg-follower': {
    hook: 'The first one takes the big piece.',
    draw: (p) => p.rows([['leader', 'makes more, earns more', 'info'], ['follower', 'makes less, earns less', 'good']], {m: 0}),
  },
};

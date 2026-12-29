export default {
  'hundred-rounds': {
    hook: 'The last one falls, then all fall.',
    draw: ({q, chain}) => [chain([['round 100:\ndefect', 'info', 0, {z: 21}], ['99: defect', 'bad', 1, {z: 21}], ['…', 'bad', 1, {z: 21}], ['1: defect', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'grim-credible': {
    hook: '"Never again" is easy to do.',
    draw: ({q, chain}) => [chain([['one defects', 'info', 0, {z: 21}], ['both defect\nfor ever', 'good', 1, {z: 21}], ['that is\nNash too', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'temptation-threshold': {
    hook: 'Sweeter cake, more patience needed.',
    draw: (p) => p.rows([['T goes up', 'cheating pays more', 'info'], ['δ needed', 'goes up', 'good']], {m: 0}),
  },
};

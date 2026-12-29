export default {
  'sharding-ambassador': {
    hook: 'The app thinks there is only one.',
    draw: ({q, chain}) => [chain([['app', 'info', 0, {z: 21}], ['localhost:\none store', 'good', 1, {z: 21}], ['ambassador', 'gray', 0, {z: 21}], ['shard\n1, 2, 3', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'client-side-ambassador': {
    hook: 'Ready-made, in every Pod.',
    draw: (p) => p.rows([['central balancer', 'one more big service', 'info'], ['ambassador', 'ready proxy, clients\na bit heavier', 'good']], {m: 0}),
  },
  'ip-hash': {
    hook: 'Same person, same version.',
    draw: (p) => p.rows([['10.0.0.7, first time', 'experiment', 'good'], ['10.0.0.7, next time', 'experiment', 'good']], {m: 0}),
  },
  'traffic-tee': {
    hook: 'Two cooks, only one plate goes out.',
    draw: (p) => p.rows([['production', 'answer goes to the user', 'good'], ['experiment', 'answer is thrown away', 'good']], {m: 0}),
  },
};

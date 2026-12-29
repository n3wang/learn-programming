export default {
  'mod-n': {
    hook: 'One more node, everybody moves.',
    draw: (p) => p.rows([['10', '6', 'good'], ['11', '3', 'bad'], ['12', '0', 'bad']], {heads: ['123456 mod','node'], m: 1, rm: 1}),
  },
  'fixed-partitions': {
    hook: 'Move whole boxes.',
    draw: (p) => p.rows([['partitions', '1000, always', 'good'], ['new node', 'takes some full\npartitions', 'good']], {m: 0}),
  },
  'dynamic-partitions': {
    hook: 'Too big? Split. Small? Join.',
    draw: (p) => p.rows([['fixed borders', 'guess at the\nstart: all in one', 'bad'], ['dynamic', 'splits at 10 GB', 'good']], {m: 0}),
  },
  'routing-knowledge': {
    hook: 'Who has the new address book?',
    draw: ({q, chain}) => [chain([['partition\n7 moves', 'info', 0, {z: 21}], ['the router\nmust know fast', 'good', 1, {z: 21}], ['request\ngoes right', 'gray', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'zookeeper-vs-gossip': {
    hook: 'One office, or talk in the street.',
    draw: (p) => p.rows([['ZooKeeper', 'one place that knows', 'good'], ['gossip', 'nodes tell each other', 'good']], {m: 0}),
  },
  'dns-ok': {
    hook: 'Houses stay, the people move.',
    draw: (p) => p.rows([['IP of a node', 'changes rarely:\nDNS is fine', 'good'], ['partition → node', 'changes often', 'warn']], {m: 0}),
  },
};

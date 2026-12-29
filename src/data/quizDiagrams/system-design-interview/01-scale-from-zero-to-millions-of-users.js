export default {
  'relational-default': {
    hook: 'Things that belong together: tables.',
    draw: ({q, chain}) => [chain([['orders', 'info', 0, {z: 21}], ['JOIN', 'good', 1, {z: 21}], ['customers', 'info', 0, {z: 21}], ['JOIN', 'good', 1, {z: 21}], ['products', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'private-ips': {
    hook: 'Only the porter has a street door.',
    draw: (p) => p.rows([['load balancer', 'public IP', 'good'], ['web servers', 'private IP:\nnobody gets in', 'good']], {m: 0}),
  },
  'promote-replica': {
    hook: 'The second becomes the first, a bit behind.',
    draw: ({q, chain}) => [chain([['primary dies', 'bad', 0, {z: 21}], ['a replica\ntakes over', 'good', 1, {z: 21}], ['last writes\nmay be missing', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'long-ttl': {
    hook: 'Month-old price tag.',
    draw: (p) => p.rows([['database', '$12 today', 'info'], ['cache, 30 days', '$9 from last month', 'bad']], {m: 0}),
  },
  'cdn-version': {
    hook: 'A new name is a new picture.',
    draw: (p) => p.rows([['logo.png', 'the old one', 'bad'], ['logo.png?v=2', 'the new one', 'good']], {m: 0}),
  },
  'best-to-cache': {
    hook: 'Read often, changed rarely.',
    draw: (p) => p.rows([['product page', '1000s of reads,\n1 change a day', 'good'], ['bank balance', 'must be exact now', 'bad']], {m: 0}),
  },
  'stateless-autoscale': {
    hook: 'Leave your coat at the desk, not at the table.',
    draw: (p) => p.rows([['session in the server', 'user is tied to it', 'bad'], ['session in a shared store', 'add or remove servers', 'good']], {m: 0}),
  },
  'transcode-queue': {
    hook: 'Take a number, go home.',
    draw: ({q, chain}) => [chain([['upload', 'info', 0, {z: 21}], ['job in\nthe queue', 'good', 1, {z: 21}], ['"thanks"\nat once', 'info', 0, {z: 21}]], {y: 39, h: 80}), chain([['later', 'gray', 0, {z: 21}], ['worker', 'good', 1, {z: 21}], ['video is ready', 'info', 0, {z: 21}]], {y: 135, h: 80})],
  },
  'data-sync': {
    hook: 'The other house did not get the news.',
    draw: (p) => p.rows([['data center A', 'your new post', 'info'], ['data center B,\nafter the switch', 'no post', 'bad']], {m: 0}),
  },
  'country-shard': {
    hook: 'One box is full, the others are empty.',
    draw: (p) => p.rows([['country 1', '60% of all', 'bad'], ['all the others', '40%', 'info']], {m: 0}),
  },
  'denormalize': {
    hook: 'Put it all on one page.',
    draw: (p) => p.rows([['join over many shards', 'slow', 'bad'], ['all fields together', 'one shard, fast', 'good']], {m: 0}),
  },
  'scale-order': {
    hook: 'Split, double, cache, forget, spread, cut.',
    draw: ({steps}) => steps(['web apart\nfrom data', 'balancer,\nreplicas', 'cache, CDN', 'stateless web', 'more data centers', 'shard the\ndatabase']),
  },
};

import {box} from '../kit.js';

export default {
  'post-user-id': {
    hook: 'An arrow to another table.',
    draw: ({q, chain}) => [chain([['posts.user_id', 'info', 0, {m: 1, z: 21}], ['foreign key', 'good', 1, {z: 21}], ['users.user_id', 'info', 0, {m: 1, z: 21}]], {y: 87, h: 80})],
  },
  'key-facts': {
    hook: 'One only, many times, has an index.',
    draw: (p) => p.rows([['primary key', 'names one row', 'good'], ['foreign key', 'may repeat', 'good'], ['index', 'primary key gets\none by itself', 'good']], {m: 0}),
  },
  'index-first': {
    hook: 'Index the bridge.',
    draw: (p) => p.rows([['posts.body', 'long text: no', 'gray'], ['posts.user_id', 'used in joins: yes', 'good', 'b']], {m: 1}),
  },
  'fk-vs-pk': {
    hook: 'The guest may come twice, or not at all.',
    draw: (p) => p.rows([['primary key', 'unique, never NULL', 'info'], ['foreign key', 'may repeat, may be NULL', 'good']], {m: 0}),
  },
  'normalization': {
    hook: 'Write each fact once.',
    draw: (p) => p.rows([['one big table', 'Ana\'s address, 50 times', 'bad'], ['two tables', 'Ana\'s address, once', 'good', 'b']], {m: 0}),
  },
  'normalization-good': {
    hook: 'Once, linked, safe.',
    draw: (p) => p.rows([['copies', 'fewer', 'good'], ['links', 'clear foreign keys', 'good'], ['rules', 'easier to keep', 'good']], {m: 0}),
  },
  'denormalization': {
    hook: 'Copy now, read fast.',
    draw: (p) => p.rows([['read', 'fast, few joins', 'good'], ['write', 'slow, many copies', 'bad']], {m: 0}),
  },
  'users-posts': {
    hook: 'One pen, many letters.',
    draw: ({q, chain}) => [chain([['1 user', 'info', 0, {z: 21}], ['post, post, post', 'good', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'one-to-many', 'good', {z: 21}))],
  },
  'bridge-table': {
    hook: 'Two crowds need a bridge.',
    draw: ({q, chain}) => [chain([['users', 'info', 0, {z: 21}], ['user_id,\nsubreddit_id', 'good', 1, {z: 21}], ['subreddits', 'info', 0, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'a table with two foreign keys', 'good', {z: 21}))],
  },
  'cap-two': {
    hook: 'Three wishes, take two.',
    draw: ({q, cells}) => [cells(['C', 'A', 'P'], {y: 55, h: 64, idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'at most two of the three', 'good', {z: 21}))],
  },
  'cap-letters': {
    hook: 'Same, awake, cut.',
    draw: (p) => p.rows([['C', 'consistency', 'good'], ['A', 'availability', 'good'], ['P', 'partition tolerance', 'good']], {m: 0}),
  },
  'payments-consistency': {
    hook: 'Better no answer than a wrong one.',
    draw: ({rows, q}) => [rows([['"try again"', 'fine', 'good'], ['paid twice', 'never', 'bad']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'consistency first', 'good', {z: 20}))],
  },
  'feed-availability': {
    hook: 'Better old likes than a white page.',
    draw: ({rows, q}) => [rows([['likes: 99, really 101', 'fine', 'good'], ['empty page', 'bad', 'bad']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'availability first', 'good', {z: 20}))],
  },
  'acid-order': {
    hook: 'A, C, I, D.',
    draw: ({steps}) => steps(['atomicity', 'consistency', 'isolation', 'durability']),
  },
  'atomicity': {
    hook: 'All or nothing.',
    draw: (p) => p.rows([['− 50 and + 50', 'commit', 'good'], ['− 50, then crash', 'roll back all', 'good']], {m: 0}),
  },
  'acid-members': {
    hook: 'ACID is not CAP.',
    draw: (p) => p.rows([['atomicity', 'ACID', 'good'], ['isolation', 'ACID', 'good'], ['durability', 'ACID', 'good'], ['availability', 'CAP', 'bad']], {m: 0}),
  },
  'durability': {
    hook: 'Once said, it stays.',
    draw: ({q, chain}) => [chain([['commit', 'info', 0, {z: 21}], ['power off', 'gray', 0, {z: 21}], ['data is\nstill there', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'acid-oltp': {
    hook: 'Many hands on one table.',
    draw: (p) => p.rows([['bank, shop: many writes', 'OLTP: needs ACID', 'good'], ['yearly report', 'mostly reads', 'gray']], {m: 0}),
  },
  'vertical-scaling': {
    hook: 'A bigger box.',
    draw: (p) => p.rows([['before', '8 CPU, 32 GB', 'info'], ['vertical', '64 CPU, 512 GB,\nthe same machine', 'good']], {m: 0}),
  },
  'horizontal-good': {
    hook: 'More boxes, not a bigger one.',
    draw: (p) => p.rows([['need more?', 'add a normal machine', 'good'], ['one dies', 'others go on', 'good'], ['in the cloud', 'cheap up and down', 'good']], {m: 0}),
  },
  'horizontal-bad': {
    hook: 'Many boxes must agree.',
    draw: ({q, chain}) => [chain([['node 1', 'info', 0, {z: 21}], ['same\ndata?', 'bad', 1, {z: 21}], ['node 2', 'info', 0, {z: 21}], ['same\ndata?', 'bad', 1, {z: 21}], ['node 3', 'info', 0, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'consistency and operations are hard', 'bad', {z: 21}))],
  },
  'sharding': {
    hook: 'Same table, other rows.',
    draw: (p) => p.rows([['shard 1: users', 'id 1 to 1000', 'good'], ['shard 2: users', 'id 1001 to 2000', 'good']], {m: 0, heads: ['node','rows']}),
  },
  'document-store': {
    hook: 'Each paper may look different.',
    draw: ({q, term}) => [term(20, 59, 370, 132, ['Ana: tags [a, b]', 'Bo:  address (city: X)', 'Cy:  no address, age 30'], {z: 20}), q(410, 75, 210, 100, box(410, 75, 210, 100, 'nested, mixed,\nchanging fields', 'good', {z: 21}))],
  },
  'base-ideas': {
    hook: 'Basically, soft, one day.',
    draw: (p) => p.rows([['BA', 'basically available', 'good'], ['S', 'soft state', 'good'], ['E', 'eventual consistency', 'good']], {m: 0}),
  },
  'graph-database': {
    hook: 'The lines matter most.',
    draw: ({q, chain}) => [chain([['Ana', 'info', 0, {z: 21}], ['knows', 'good', 1, {z: 21}], ['Bo', 'info', 0, {z: 21}], ['likes', 'good', 1, {z: 21}], ['Cy', 'info', 0, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'edges are real data', 'good', {z: 21}))],
  },
  'eventual-consistency': {
    hook: 'Not now, but one day.',
    draw: (p) => p.rows([['copy 1', '101', 'info'], ['copy 2, now', '99', 'warn'], ['copy 2, later', '101', 'good']], {m: 0}),
  },
  'base-vs-acid': {
    hook: 'Strict, or always open.',
    draw: (p) => p.rows([['ACID', 'right at once', 'info'], ['BASE', 'always there, scales', 'good']], {m: 0}),
  },
  'mapreduce-order': {
    hook: 'Cut, map, sort, add.',
    draw: ({steps}) => steps(['split', 'map', 'shuffle', 'reduce']),
  },
  'mapper-steps': {
    hook: 'Read, cut, say, say.',
    draw: ({steps}) => steps(['read the text', 'cut into words', '<"hello", 1>', '<"world", 1>']),
  },
  'map-emits': {
    hook: 'Each word shouts "one!"',
    draw: ({q, chain}) => [chain([['to be to', 'info', 0, {z: 21}], ['<to, 1> <be, 1> <to, 1>', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'count-path': {
    hook: 'Say, gather, add, tell.',
    draw: ({steps}) => steps(['mappers write <hello, 1>', 'shuffle: all hello together', 'reducer adds the 1s', '<hello, 5>']),
  },
  'hadoop-stack': {
    hook: 'Store, count, manage.',
    draw: (p) => p.rows([['store files', 'HDFS', 'good'], ['compute', 'MapReduce', 'good'], ['share the machines', 'YARN', 'good']], {m: 0}),
  },
  'shuffle-job': {
    hook: 'Same words, same table.',
    draw: (p) => p.rows([['worker 1', 'hello, hello, hello', 'good'], ['worker 2', 'world, world', 'good']], {m: 0}),
  },
  'spark-facts': {
    hook: 'RAM, loops, more tools.',
    draw: (p) => p.rows([['data', 'stays in memory', 'good'], ['loops over data', 'faster', 'good'], ['schedule, monitor', 'more is built in', 'good']], {m: 0}),
  },
  'spark-memory': {
    hook: 'The desk, not the cellar.',
    draw: (p) => p.rows([['MapReduce', 'to disk after each step', 'info'], ['Spark', 'keeps it in memory', 'good']], {m: 0}),
  },
  'hdfs': {
    hook: 'Each block, three homes.',
    draw: ({q, chain}) => [chain([['big file', 'info', 0, {z: 21}], ['cut in blocks', 'good', 1, {z: 21}], ['copies on\nmany machines', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
};

export default {
  'trie-top-k': {
    hook: 'The answer is written on the door.',
    draw: (p) => p.rows([['no cache', 'look in the whole branch', 'bad'], ['top 5 at each node', 'read it, O(1)', 'good']], {m: 0}),
  },
  'weekly-trie': {
    hook: 'Do not print the book for each new word.',
    draw: (p) => p.rows([['at every search', 'billions a day: slow', 'bad'], ['once a week', 'fast, the top\nchanges slowly', 'good']], {m: 0}),
  },
  'private-max-age': {
    hook: 'Your own pocket, for one hour.',
    draw: (p) => p.rows([['private', 'only your browser', 'good'], ['max-age=3600', '3,600 seconds', 'good']], {m: 0}),
  },
  'shard-by-history': {
    hook: 'Cut where the weight is.',
    draw: (p) => p.rows([['a–m, n–z', 'one is full', 'bad'], ['by old searches', 's alone, u–z together', 'good']], {m: 0}),
  },
  'trending-stream': {
    hook: 'Hot news cannot wait a week.',
    draw: ({q, chain}) => [chain([['searches\nnow', 'info', 0, {z: 21}], ['stream,\nKafka', 'good', 1, {z: 21}], ['new ones\ncount more', 'good', 1, {z: 21}], ['trie', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
};

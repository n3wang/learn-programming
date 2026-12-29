export default {
  'custom-derivation': {
    hook: 'They know indexes, not your idea.',
    draw: (p) => p.rows([['secondary index', 'built in', 'good'], ['your ML features', 'your own code', 'bad']], {m: 0}),
  },
  'cluster-managers': {
    hook: 'Let the expert run the code.',
    draw: (p) => p.rows([['database', 'keeps the data', 'good'], ['Kubernetes, Docker', 'runs code:\nversions, updates', 'good']], {m: 0}),
  },
  'passive-database': {
    hook: 'You must ask. It never calls.',
    draw: (p) => p.rows([['spreadsheet', 'a cell changes,\nsum changes', 'good'], ['database', 'you must ask again', 'bad']], {m: 0}),
  },
  'derived-vs-jobs': {
    hook: 'Keep the order, lose nothing.',
    draw: (p) => p.rows([['normal job queue', 'order may change', 'warn'], ['derived data', 'right order, no\nmessage lost', 'good']], {m: 0}),
  },
  'local-rate-cache': {
    hook: 'Know the price before they ask.',
    draw: (p) => p.rows([['ask the rate service', 'network each time', 'bad'], ['listen, keep a copy', 'local, works\nif it is down', 'good']], {m: 0}),
  },
  'time-dependent-join': {
    hook: 'Yesterday\'s price for yesterday\'s order.',
    draw: (p) => p.rows([['bought on Monday', 'rate 1.08', 'info'], ['run again on Friday', 'still use 1.08', 'good']], {m: 0}),
  },
};

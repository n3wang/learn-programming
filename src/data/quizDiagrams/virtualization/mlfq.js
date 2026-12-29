export default {
  'long-job-sinks': {
    hook: 'Heavy things sink.',
    draw: ({steps}) => steps(['arrives:\ntop queue', 'uses its whole\nslice: one down', 'bottom: round\nrobin with others']),
  },
  'new-job-top': {
    hook: 'Maybe it is short.',
    draw: (p) => p.rows([['top queue', 'the new job', 'good'], ['middle', 'some jobs', 'info'], ['bottom', 'long jobs', 'info']], {m: 0}),
  },
  'priority-boost': {
    hook: 'All up again.',
    draw: (p) => p.rows([['without boost', 'long jobs starve', 'bad'], ['boost every S ms', 'everybody to the top', 'good']], {m: 0}),
  },
  'allotment': {
    hook: 'The meter does not go back.',
    draw: (p) => p.rows([['old rule', 'I/O at 99%: meter\nstarts again', 'bad'], ['new rule', 'all bursts are added up', 'good']], {m: 0}),
  },
  'short-slices-top': {
    hook: 'Fast service at the front desk.',
    draw: (p) => p.rows([['top queue', '10 ms: quick answers', 'good'], ['bottom queue', '40 ms: long work', 'good']], {m: 0}),
  },
};

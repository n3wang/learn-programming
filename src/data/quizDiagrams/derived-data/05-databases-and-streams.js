import {box} from '../kit.js';

export default {
  'dual-writes': {
    hook: 'Two clerks, two orders.',
    draw: ({rows, q}) => [rows([['database gets', 'A, then B: B stays', 'info'], ['search index gets', 'B, then A: A stays', 'bad']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'different for ever, and no error', 'bad', {z: 20}))],
  },
  'no-single-leader': {
    hook: 'Two bosses, two orders.',
    draw: (p) => p.rows([['dual writes', 'database and index:\nno one leads', 'good'], ['multi-leader', 'leader 1 and 2:\nno one leads', 'good']], {m: 0}),
  },
  'cdc-one-source': {
    hook: 'One writes, the others copy.',
    draw: ({q, chain}) => [chain([['app', 'info', 0, {z: 21}], ['database', 'info', 0, {z: 21}], ['its change\nlog', 'good', 1, {z: 21}], ['search\nindex', 'info', 0, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'one order for all', 'good', {z: 21}))],
  },
  'snapshot-needed': {
    hook: 'The news does not tell old things.',
    draw: (p) => p.rows([['log of the last week', 'misses rows\nnobody changed', 'bad'], ['snapshot, then the log', 'complete', 'good']], {m: 0}),
  },
  'log-compaction': {
    hook: 'Keep only the last word.',
    draw: ({rows, q}) => [rows([['the log', 'a=1, b=5, a=2, a=3', 'info'], ['compacted', 'b=5, a=3', 'good']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'every key, newest value: no snapshot needed', 'good', {z: 20}))],
  },
  'intent-event': {
    hook: 'Say what happened, not what you did.',
    draw: (p) => p.rows([['"row deleted, row added"', 'why?', 'bad'], ['"student cancelled"', 'clear, useful later', 'good']], {m: 0}),
  },
  'event-sourcing-compaction': {
    hook: '"+1" needs the days before.',
    draw: (p) => p.rows([['CDC: a = 3', 'the last one is enough', 'good'], ['event: a + 1', 'you need all of them', 'bad']], {m: 0}),
  },
  'validate-command': {
    hook: 'Think before you speak.',
    draw: ({q, chain}) => [chain([['command', 'info', 0, {z: 21}], ['check:\nname free?', 'good', 1, {z: 21}], ['event in\nthe log', 'info', 0, {z: 21}], ['nobody can\nsay no', 'gray', 0, {z: 21}]], {y: 87, h: 80})],
  },
};

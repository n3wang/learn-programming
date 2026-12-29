import {box} from '../kit.js';

export default {
  'total-vs-partial': {
    hook: 'Numbers line up. Bags do not.',
    draw: (p) => p.rows([['5 and 13', '5 is smaller:\nalways known', 'good'], ['{a, b} and {b, c}', 'which is bigger? Nobody', 'bad']], {m: 0}),
  },
  'linear-no-concurrency': {
    hook: 'One line, everyone has a place.',
    draw: (p) => p.rows([['linearizable', 'one line, no branches', 'good'], ['causal', 'branches that join', 'info']], {m: 0}),
  },
  'causal-strongest': {
    hook: 'Strong, and it need not wait.',
    draw: (p) => p.rows([['linearizable', 'waits for the network', 'bad'], ['causal', 'no waiting,\nworks when cut', 'good']], {m: 0}),
  },
  'even-odd-counters': {
    hook: 'Two counters run at different speed.',
    draw: ({rows, q}) => [rows([['node A: 1 3 5 … 901', 'fast', 'info'], ['node B: 2 4 6', 'slow', 'info']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, '6 may be later than 901', 'bad', {z: 20}))],
  },
  'lamport-max': {
    hook: 'See a bigger number? Jump to it.',
    draw: ({q, chain}) => [chain([['my\ncounter: 3', 'info', 0, {z: 21}], ['message\nwith 10', 'gray', 0, {z: 21}], ['max: 10,\nthen + 1', 'good', 1, {z: 21}], ['11', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'vectors-vs-lamport': {
    hook: 'One says the order, one says "did not know".',
    draw: (p) => p.rows([['Lamport', 'only an order', 'info'], ['version vector', 'also: were they\nconcurrent?', 'good']], {m: 0}),
  },
  'order-too-late': {
    hook: 'You must decide now, not later.',
    draw: (p) => p.rows([['timestamps', 'order is known\nafter all came', 'bad'], ['total order broadcast', 'order is fixed now', 'good']], {m: 0}),
  },
  'broadcast-properties': {
    hook: 'All get it, all in one order.',
    draw: (p) => p.rows([['one node got it', 'all nodes get it', 'good'], ['the order', 'same on every node', 'good']], {m: 0}),
  },
  'broadcast-is-log': {
    hook: 'Say it to all is write it in the log.',
    draw: ({q, cells}) => [cells(['m1', 'm2', 'm3', 'm4'], {y: 55, h: 64, hit: [3], idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'delivered = added at the end', 'good', {z: 21}))],
  },
  'order-vs-recent': {
    hook: 'Same story, but maybe late.',
    draw: (p) => p.rows([['total order broadcast', 'fixed order, may lag', 'good'], ['linearizable', 'reads see the newest', 'good']], {m: 0}),
  },
  'username-by-log': {
    hook: 'First in the log wins.',
    draw: (p) => p.rows([['write a claim', 'all see the\nsame first one', 'good'], ['read from my copy', 'may be old', 'warn']], {m: 0}),
  },
  'no-gaps': {
    hook: '4, 6 … where is 5?',
    draw: (p) => p.rows([['increment-and-get', '4, 6: wait for 5', 'good'], ['Lamport', '4, 6: is there\na 5? Unknown', 'bad']], {m: 0}),
  },
};

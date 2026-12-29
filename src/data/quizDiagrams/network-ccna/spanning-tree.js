import {box} from '../kit.js';

export default {
  'no-ttl': {
    hook: 'No counter, no end.',
    draw: (p) => p.rows([['IP packet', 'TTL: it dies', 'good'], ['Ethernet frame', 'no TTL: round and round', 'bad']], {m: 0}),
  },
  'one-path': {
    hook: 'Close the spare road.',
    draw: (p) => p.rows([['2 links, no STP', 'loop', 'bad'], ['2 links, STP', '1 works, 1 is a spare', 'good']], {m: 0}),
  },
  'lowest-bid': {
    hook: 'The smallest number is king.',
    draw: ({steps}) => steps(['lowest priority', 'lowest MAC']),
  },
  'priority-4096': {
    hook: 'Only steps of 4096.',
    draw: (p) => p.rows([['20000', 'refused', 'bad'], ['20480 = 5 × 4096', 'ok', 'good', 'b']], {m: 1}),
  },
  'root-port-order': {
    hook: 'Cost, neighbor, neighbor\'s port.',
    draw: ({steps}) => steps(['lowest cost\nto root', 'lowest\nneighbor ID', 'lowest\nneighbor port']),
  },
  'far-port-tie': {
    hook: 'Look at the far end, not at yours.',
    draw: (p) => p.rows([['my G0/0 → far 128.2', 'loses', 'gray'], ['my G0/1 → far 128.1', 'wins', 'good']], {m: 0}),
  },
  'designated-port': {
    hook: 'The switch nearer to the root.',
    draw: ({steps}) => steps(['lower root cost', 'tie: lower switch ID']),
  },
  'port-states': {
    hook: 'Listen, learn, go.',
    draw: ({steps}) => steps(['listening', 'learning', 'forwarding']),
  },
  'fifty-seconds': {
    hook: '20 + 15 + 15.',
    draw: ({q, chain}) => [chain([['max age 20', 'info', 0, {z: 21}], ['listen 15', 'info', 1, {z: 21}], ['learn 15', 'info', 1, {z: 21}], ['50 s', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'portfast-guard': {
    hook: 'Quick door for PCs, with a guard.',
    draw: ({rows, q}) => [rows([['PortFast', 'PC is on at once', 'good'], ['BPDU Guard', 'a switch? port off', 'good']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'both, only on PC ports', 'good', {z: 20}))],
  },
};

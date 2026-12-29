import {t, box} from '../kit.js';

export default {
  'solicited-node': {
    hook: 'ff02::1:ff plus the last six.',
    draw: ({rows, q}) => [t(320, 32, '2001:db8:123::1', {b: 1, z: 19, w: 600, m: 1}), rows([['last 6 hex digits', '00:0001', 'good'], ['in front', 'ff02::1:ff', 'good']], {heads: ['', ''], low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'ff02::1:ff00:1', 'good', {m: 1, z: 20}))],
  },
  'ndp-ask': {
    hook: 'S asks, A answers. No shouting.',
    draw: (p) => p.rows([['R1 asks', 'NS, to a small group', 'good'], ['R2 answers', 'NA, only to R1', 'good']], {m: 0}),
  },
  'slaac': {
    hook: 'Ask the router, build the rest yourself.',
    draw: ({steps}) => steps(['RS: is there\na router?', 'RA: here is\nthe prefix', 'build my own ID']),
  },
  'dad': {
    hook: '"Is this seat taken?"',
    draw: (p) => p.rows([['new address', 'NS to myself', 'warn'], ['no answer', 'mine: use it', 'good'], ['an NA', 'taken: do not use it', 'bad']], {m: 0}),
  },
  'connected-local': {
    hook: 'One C, one L, and a wall for FF.',
    draw: (p) => p.rows([['each global address', 'C /64 and L /128', 'good'], ['link-local', 'no row', 'bad'], ['FF00::/8', 'Null0', 'good']], {m: 0}),
  },
  'local-128': {
    hook: 'The longest match is me.',
    draw: ({rows, q}) => [t(320, 32, 'to 2001:db8:1::1', {b: 1, z: 19, w: 600, m: 1}), rows([['C …/64', 'fits', 'gray'], ['L …/128', 'fits, longest', 'good']], {heads: ['', ''], low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'R1 keeps the packet', 'good', {z: 20}))],
  },
  'exit-only': {
    hook: 'Nobody answers for PC3 here.',
    draw: ({q, chain}) => [chain([['route by\ng0/0 only', 'info', 0, {z: 21}], ['R1 asks here\nfor PC3', 'warn', 1, {z: 21}], ['no answer', 'bad', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'the ping fails', 'bad', {z: 21}))],
  },
  'link-local-hop': {
    hook: 'fe80 is on every road: say which road.',
    draw: (p) => p.rows([['next hop fe80::1 alone', 'refused', 'bad'], ['+ the exit port', 'ok', 'good']], {m: 0}),
  },
  'host-route-full': {
    hook: 'One address, and both directions given.',
    draw: ({rows}) => [t(320, 32, '…::1/128  g0/1  fe80::2', {b: 1, z: 19, w: 600, m: 1}), rows([['/128', 'host route', 'good'], ['port + next hop', 'fully specified', 'good']], {heads: ['', ''], m: 0})],
  },
  'floating-default': {
    hook: 'The spare waits outside.',
    draw: ({rows}) => [t(320, 32, 'ipv6 route ::/0', {b: 1, z: 19, w: 600, m: 1}), rows([['AD 1', 'in the table', 'good'], ['AD 2', 'waits', 'gray']], {heads: ['', ''], m: 0})],
  },
};

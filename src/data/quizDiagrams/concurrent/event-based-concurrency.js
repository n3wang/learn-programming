import {box} from '../kit.js';

export default {
  'select-loop': {
    hook: 'Clear, mark, ask, serve.',
    draw: ({steps}) => steps(['FD_ZERO: clear the set', 'FD_SET: mark the sockets', 'select(): who is ready?', 'processFD on the ready ones']),
  },
  'aio-order': {
    hook: 'Write the order, hand it in, go on.',
    draw: ({steps}) => steps(['fill the aiocb', 'call aio_read', 'it returns at once', 'later: poll aio_error']),
  },
  'event-is-scheduling': {
    hook: 'You pick who is next.',
    draw: ({q, chain}) => [chain([['events A, B, C', 'info', 0, {z: 21}], ['which one\nfirst?', 'good', 1, {z: 21}], ['handler runs', 'info', 0, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'this is scheduling, in your hands', 'good', {z: 21}))],
  },
  'select-ready': {
    hook: 'Which phones are ringing?',
    draw: ({q, cells}) => [cells(['fd 3', 'fd 4', 'fd 5', 'fd 6'], {y: 55, h: 64, hit: [1, 3], idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'select(): 4 and 6 are ready', 'good', {z: 21}))],
  },
  'blocking-handler': {
    hook: 'One cook sleeps, the kitchen stops.',
    draw: ({q, chain}) => [chain([['handler\ncalls read()', 'info', 0, {z: 21}], ['waits for\nthe disk', 'bad', 1, {z: 21}], ['all other\nevents wait', 'bad', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'the whole server is blocked', 'bad', {z: 21}))],
  },
  'aio-returns': {
    hook: 'You get a ticket, not the food.',
    draw: ({q, chain}) => [chain([['aio_read', 'info', 0, {m: 1, z: 21}], ['returns\nat once', 'good', 1, {z: 21}], ['other\nevents', 'gray', 0, {z: 21}], ['check\nif done', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'continuation': {
    hook: 'Leave a note for the next one.',
    draw: ({q, chain}) => [chain([['read\nstarts', 'info', 0, {z: 21}], ['save sd\nunder fd', 'good', 1, {z: 21}], ['disk is\ndone', 'gray', 0, {z: 21}], ['look up fd,\nsend to sd', 'good', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'a continuation', 'good', {z: 21}))],
  },
  'multicore-events': {
    hook: 'More cooks, locks again.',
    draw: (p) => p.rows([['1 CPU, one handler', 'no locks', 'good'], ['many CPUs, many handlers', 'locks are back', 'warn']], {m: 0}),
  },
};

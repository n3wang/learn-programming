import {box} from '../kit.js';

export default {
  'what-is-event': {
    hook: 'A small note: this happened, at this time.',
    draw: (p) => p.rows([['batch', 'record', 'good'], ['stream', 'event: small, fixed,\nnever changed', 'good']], {m: 0}),
  },
  'polling-cost': {
    hook: '"Any mail?" "No." "Any mail?" "No."',
    draw: ({q, cells}) => [cells(['no', 'no', 'no', 'yes', 'no', 'no'], {y: 55, h: 64, hit: [3], idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'more often = more empty questions', 'bad', {z: 21}))],
  },
  'direct-messaging-loss': {
    hook: 'Nobody at home, letter lost.',
    draw: ({q, chain}) => [chain([['producer', 'info', 0, {z: 21}], ['direct', 'gray', 0, {z: 21}], ['consumer\nis offline', 'bad', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'the message is gone: your app must know', 'bad', {z: 21}))],
  },
  'balance-vs-fanout': {
    hook: 'One cook per order, or news for all.',
    draw: (p) => p.rows([['load balancing', 'each message to\none consumer', 'good'], ['fan-out', 'each message to\nevery consumer', 'good']], {m: 0}),
  },
  'redelivery-order': {
    hook: 'The dropped letter comes late.',
    draw: ({q, chain}) => [chain([['m3 to\nconsumer 2', 'info', 0, {z: 21}], ['crash', 'bad', 1, {z: 21}], ['consumer\n1 does m4', 'gray', 0, {z: 21}], ['then\ngets m3', 'warn', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'order: m4, m3', 'bad', {z: 21}))],
  },
  'one-offset': {
    hook: 'One bookmark is enough.',
    draw: ({q, cells}) => [cells(['0', '1', '2', '3', '4', '5'], {y: 55, h: 64, hit: [3]}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'below 3: read. From 3 on: not yet', 'good', {z: 21}))],
  },
  'slow-consumer': {
    hook: 'A slow reader does not stop the book.',
    draw: ({rows, q}) => [rows([['consumer A', 'at 980', 'good'], ['consumer B', 'at 120, slow', 'warn']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'own offsets: only B is late', 'good', {z: 20}))],
  },
  'replay-log': {
    hook: 'Reading does not eat the page.',
    draw: (p) => p.rows([['AMQP broker', 'read and acked: deleted', 'bad'], ['log broker', 'set the offset\nback, read again', 'good']], {m: 0}),
  },
};

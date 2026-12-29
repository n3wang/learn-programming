import {box} from '../kit.js';

export default {
  'lost-ack': {
    hook: 'Same number? I have it already.',
    draw: ({steps}) => steps(['sender sends,\nreceiver gets it', 'receiver acks: ack is lost', 'timeout: sender sends again', 'same number: ack,\ndo not deliver']),
  },
  'rpc-steps': {
    hook: 'Pack, send, unpack, and back.',
    draw: ({steps}) => steps(['client stub\npacks arguments', 'runtime\nsends, waits', 'server stub\nunpacks, calls', 'server stub\npacks the result', 'client stub\nunpacks, returns']),
  },
  'parts-fail': {
    hook: 'Some parts die, the service lives.',
    draw: ({rows, q}) => [rows([['machine 1', 'up', 'good'], ['machine 2', 'down', 'bad'], ['machine 3', 'up', 'good']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'the service still works', 'good', {z: 20}))],
  },
  'full-buffer': {
    hook: 'A full bucket spills.',
    draw: ({q, chain}) => [chain([['packets', 'info', 0, {z: 21}], ['router\nbuffer: full', 'gray', 0, {z: 21}], ['the rest\nis dropped', 'bad', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'even when every cable is perfect', 'good', {z: 21}))],
  },
  'exactly-once': {
    hook: 'The answer was lost, not the message.',
    draw: ({q, chain}) => [chain([['message\narrives', 'info', 0, {z: 21}], ['ack lost', 'bad', 1, {z: 21}], ['sent again', 'warn', 1, {z: 21}], ['done twice', 'bad', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'fix: sequence numbers', 'good', {z: 21}))],
  },
  'dsm-out': {
    hook: 'Shared memory, shared trouble.',
    draw: (p) => p.rows([['a machine dies', 'part of the\nmemory is gone', 'bad'], ['read a remote page', 'suddenly very slow', 'bad']], {m: 0}),
  },
  'rpc-udp': {
    hook: 'Do not say thanks twice.',
    draw: (p) => p.rows([['RPC over TCP', 'acks + reply:\nextra messages', 'warn'], ['RPC over UDP', 'the reply is the ack', 'good']], {m: 0}),
  },
  'end-to-end': {
    hook: 'Only the end can really check.',
    draw: ({q, chain}) => [chain([['app A', 'info', 0, {z: 21}], ['reliable links', 'gray', 0, {z: 21}], ['app B', 'info', 0, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'the last check belongs in the apps', 'good', {z: 21}))],
  },
};

import {box} from '../kit.js';

export default {
  'http-one-way': {
    hook: 'Do not call us. You must call.',
    draw: (p) => p.rows([['client → server', 'any time', 'good'], ['server → client', 'only if the client asks', 'bad']], {m: 0}),
  },
  'long-poll-wrong-server': {
    hook: 'Your letter is at the other post office.',
    draw: (p) => p.rows([['sender\'s message', 'on server 1', 'info'], ['receiver waits', 'on server 2', 'bad']], {m: 0}),
  },
  'websocket-firewall': {
    hook: 'It comes in the normal clothes.',
    draw: ({q, chain}) => [chain([['HTTP, port 443', 'info', 0, {z: 21}], ['upgrade', 'good', 1, {z: 21}], ['WebSocket: firewall\nlets it in', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'offline-message': {
    hook: 'The letter waits, the bell rings.',
    draw: ({q, chain}) => [chain([['A sends,\nB is off', 'info', 0, {z: 21}], ['saved in\nthe store', 'good', 1, {z: 21}], ['push to B', 'good', 1, {z: 21}], ['B reads\nlater', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'sync-cursor': {
    hook: 'What came after my bookmark?',
    draw: ({q, cells}) => [cells(['101', '102', '103', '104'], {y: 55, h: 64, hit: [2, 3], idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'cursor 102: give me all above', 'good', {z: 21}))],
  },
  'presence-heartbeat': {
    hook: 'A short tunnel is not goodbye.',
    draw: (p) => p.rows([['off at once', 'on, off, on, off', 'bad'], ['wait 30 s', 'stays "online"', 'good']], {m: 0}),
  },
  'group-inbox-copies': {
    hook: 'A copy for each is fine for a few.',
    draw: (p) => p.rows([['100 people', '99 copies', 'good'], ['100,000 people', '99,999 copies\nfor one message', 'bad']], {m: 0}),
  },
};

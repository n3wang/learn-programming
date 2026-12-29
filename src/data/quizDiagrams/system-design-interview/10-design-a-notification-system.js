import {box} from '../kit.js';

export default {
  'queue-per-channel': {
    hook: 'One line is blocked, the others move.',
    draw: (p) => p.rows([['push', 'goes on', 'good'], ['email', 'goes on', 'good'], ['SMS', 'waits in its own queue', 'bad']], {m: 0}),
  },
  'device-table': {
    hook: 'One person, three phones.',
    draw: (p) => p.rows([['user table', 'Ana', 'info'], ['device table', 'phone, tablet, watch', 'good']], {m: 0}),
  },
  'plug-provider': {
    hook: 'Change the plug, not the house.',
    draw: ({q, chain}) => [chain([['our worker', 'info', 0, {z: 21}], ['FCM or JPush', 'good', 1, {z: 21}], ['phone', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'retry-duplicate': {
    hook: 'The bell may ring twice.',
    draw: ({q, chain}) => [chain([['sent', 'info', 0, {z: 21}], ['crash', 'bad', 0, {z: 21}], ['sent again', 'bad', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'check the event ID: fewer doubles', 'good', {z: 21}))],
  },
  'notification-log': {
    hook: 'Write it down, then it is not lost.',
    draw: ({q, chain}) => [chain([['event', 'info', 0, {z: 21}], ['saved in\nthe log', 'good', 1, {z: 21}], ['sending\nfails', 'bad', 0, {z: 21}], ['try again', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'email-queue-grows': {
    hook: 'The line grows: open one more desk.',
    draw: ({q, chain}) => [chain([['email queue\ngrows', 'info', 0, {z: 21}], ['more email\nworkers', 'good', 1, {z: 21}], ['is the\nprovider ok?', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'send-flow': {
    hook: 'Call, look up, queue, worker, phone.',
    draw: ({steps}) => steps(['a service\ncalls the API', 'get user, devices', 'into the queue', 'worker calls\nthe provider', 'it reaches\nthe phone']),
  },
};

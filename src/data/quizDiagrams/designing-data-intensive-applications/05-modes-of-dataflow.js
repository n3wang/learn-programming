import {box} from '../kit.js';

export default {
  'db-both-ways': {
    hook: 'Old and new sit at the same table.',
    draw: (p) => p.rows([['old code reads new data', 'forward', 'good'], ['new code reads old data', 'backward', 'good']], {m: 0}),
  },
  'lost-unknown-field': {
    hook: 'Copy it by hand, lose a line.',
    draw: ({q, chain}) => [chain([['name, photo', 'info', 0, {z: 21}], ['old model knows\nonly name', 'gray', 0, {z: 21}], ['write back:\nphoto gone', 'bad', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'the fault is in the app code', 'bad', {z: 21}))],
  },
  'data-outlives-code': {
    hook: 'Code lives minutes, data lives years.',
    draw: (p) => p.rows([['code', 'new in minutes', 'good'], ['data', '5 years old, still there', 'good']], {m: 0}),
  },
  'rest-vs-soap': {
    hook: 'Use the road, or build a tunnel.',
    draw: (p) => p.rows([['REST', 'uses HTTP: URLs,\nverbs, cache', 'good'], ['SOAP', 'XML, own rules,\nhides HTTP', 'good']], {m: 0}),
  },
  'retry-risk': {
    hook: 'Did it happen? You cannot know.',
    draw: ({q, chain}) => [chain([['request', 'info', 0, {z: 21}], ['done', 'info', 0, {z: 21}], ['answer\nlost', 'bad', 1, {z: 21}], ['again:\ndone twice', 'warn', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'servers-first': {
    hook: 'Servers change first.',
    draw: (p) => p.rows([['request', 'new server reads\nold: backward', 'good'], ['response', 'old client reads\nnew: forward', 'good']], {m: 0}),
  },
  'broker-benefits': {
    hook: 'The post office keeps your letter.',
    draw: (p) => p.rows([['receiver is down', 'it waits', 'good'], ['receiver crashed', 'sent again', 'good'], ['who gets it?', 'sender need not know', 'good']], {m: 0}),
  },
  'one-way-messages': {
    hook: 'Throw it in the box and go.',
    draw: (p) => p.rows([['RPC', 'ask, wait, answer', 'info'], ['message', 'send, go on', 'good']], {m: 0}),
  },
  'actor-location': {
    hook: 'It never trusted the post anyway.',
    draw: (p) => p.rows([['RPC', 'acts as if the\nnetwork is safe', 'bad'], ['actors', 'a message may\nalways get lost', 'good']], {m: 0}),
  },
};

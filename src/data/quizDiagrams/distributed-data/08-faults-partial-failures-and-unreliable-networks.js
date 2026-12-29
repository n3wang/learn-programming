import {box} from '../kit.js';

export default {
  'computer-all-or-nothing': {
    hook: 'Better dead than wrong.',
    draw: (p) => p.rows([['memory error', 'crash, blue screen', 'good'], ['wrong result, no word', 'not wanted', 'bad']], {m: 0}),
  },
  'partial-failure': {
    hook: 'Half works, and you do not know which half.',
    draw: (p) => p.rows([['one computer', 'works, or not', 'info'], ['many computers', 'some work, some\nnot, by chance', 'bad']], {m: 0}),
  },
  'supercomputer-stop': {
    hook: 'One falls, all stop.',
    draw: ({q, chain}) => [chain([['one node\ndies', 'info', 0, {z: 21}], ['stop all', 'good', 1, {z: 21}], ['last\ncheckpoint', 'good', 1, {z: 21}], ['go on', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'no-response': {
    hook: 'Silence says nothing.',
    draw: ({rows, q}) => [rows([['request lost?', 'no answer', 'good'], ['node dead?', 'no answer', 'good'], ['answer lost?', 'no answer', 'good']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'you cannot know which', 'bad', {z: 20}))],
  },
  'tcp-ack': {
    hook: 'The letter is in the box. Did they read it?',
    draw: (p) => p.rows([['TCP ack', 'bytes arrived', 'good'], ['app answer', 'the work is done', 'good']], {m: 0}),
  },
  'redundant-network': {
    hook: 'Two cables, one tired human.',
    draw: (p) => p.rows([['cable breaks', 'second cable helps', 'good'], ['human sets it wrong', 'second cable\ndoes not help', 'bad']], {m: 0}),
  },
  'circuit-vs-packet': {
    hook: 'Your own lane, or the traffic jam.',
    draw: (p) => p.rows([['phone call', 'own lane: fixed delay', 'good'], ['internet', 'queue: delay\nhas no limit', 'bad']], {m: 0}),
  },
  'why-packet': {
    hook: 'The web comes in bursts.',
    draw: (p) => p.rows([['fixed lane', 'empty most of the time', 'bad'], ['packets', 'use what is free now', 'good']], {m: 0}),
  },
  'static-vs-dynamic': {
    hook: 'Always reserved, or shared.',
    draw: (p) => p.rows([['static', 'delay is sure,\nbut wasted', 'good'], ['dynamic', 'cheap and full,\nbut delay changes', 'good']], {m: 0}),
  },
};

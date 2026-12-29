import {box} from '../kit.js';

export default {
  'validity': {
    hook: 'You cannot elect somebody nobody named.',
    draw: (p) => p.rows([['always say "null"', 'all agree, but\nit is useless', 'bad'], ['validity', 'the value was proposed', 'good']], {m: 0}),
  },
  'termination-live': {
    hook: 'Late is not broken.',
    draw: (p) => p.rows([['agreement,\nintegrity, validity', 'safety', 'good'], ['termination', 'liveness', 'good']], {m: 0}),
  },
  'dictator': {
    hook: 'One decides, until it falls.',
    draw: ({q, chain}) => [chain([['one boss\nnode', 'info', 0, {z: 21}], ['all agree', 'info', 0, {z: 21}], ['it dies', 'bad', 1, {z: 21}], ['nothing\ngoes on', 'bad', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'termination fails', 'good', {z: 21}))],
  },
  'broadcast-rounds': {
    hook: 'What is next? Vote. What is next? Vote.',
    draw: ({q, chain}) => [chain([['round 1: m1', 'info', 0, {z: 21}], ['round 2: m2', 'good', 1, {z: 21}], ['round 3: m3', 'good', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'each round is one consensus', 'good', {z: 21}))],
  },
  'leader-chicken-egg': {
    hook: 'Which came first?',
    draw: (p) => p.rows([['problem', 'a leader needs consensus,\nconsensus needs a leader', 'bad'], ['answer', 'epoch number + two\nvotes of a majority', 'good']], {m: 0}),
  },
  'epoch-vs-2pc': {
    hook: 'Most say yes, or all say yes.',
    draw: (p) => p.rows([['consensus', 'elected leader, majority', 'good'], ['2PC', 'fixed coordinator,\neverybody', 'bad']], {m: 0}),
  },
  'zookeeper-one': {
    hook: 'Only one of the four is really hard.',
    draw: (p) => p.rows([['atomic operations', 'needs consensus', 'good'], ['total order,\nfailure watch, news', 'useful together', 'info']], {m: 0}),
  },
  'zookeeper-small': {
    hook: 'Five vote for five thousand.',
    draw: (p) => p.rows([['5,000 nodes vote', 'much too slow', 'bad'], ['5 nodes vote', 'fast, for all the others', 'good']], {m: 0}),
  },
  'service-discovery': {
    hook: 'An old phone book is mostly fine.',
    draw: (p) => p.rows([['who is the leader?', 'must be right: consensus', 'info'], ['where is the service?', 'a bit old is fine: DNS', 'good']], {m: 0}),
  },
};

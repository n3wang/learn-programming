import {box} from '../kit.js';

export default {
  'same-map': {
    hook: 'All hold the same map.',
    draw: (p) => p.rows([['shared by all', 'LSDB, the map', 'good'], ['each one alone', 'runs SPF', 'good'], ['process ID', 'only local', 'gray']], {m: 0}),
  },
  'cost-floor': {
    hook: 'Never less than 1.',
    draw: (p) => p.rows([['100 Mbps: 100 / 100', '1', 'good'], ['1 Gbps: 100 / 1000', '0.1, so 1', 'good']], {m: 0}),
  },
  'router-id-order': {
    hook: 'By hand, loopback, then a port.',
    draw: ({steps}) => steps(['router-id by hand', 'highest loopback', 'highest\nphysical port']),
  },
  'passive-interface': {
    hook: 'Tell about it, but do not say hello there.',
    draw: (p) => p.rows([['the prefix', 'still advertised', 'good'], ['hellos', 'not sent', 'bad']], {m: 0}),
  },
  'default-originate': {
    hook: 'You cannot share what you do not have.',
    draw: (p) => p.rows([['no default in the table', 'sends nothing', 'bad'], ['a default in the table', 'sends O*E2', 'good']], {m: 0}),
  },
  'two-way': {
    hook: 'Hello both ways, no map yet.',
    draw: (p) => p.rows([['Init', 'one side heard', 'info'], ['2-Way', 'both heard', 'good', 'b'], ['Full', 'maps are the same', 'info']], {m: 0}),
  },
  'dr-highest-rid': {
    hook: 'Priority tie? The highest ID.',
    draw: ({q, cells}) => [cells(['.2', '.3', '.5'], {y: 55, h: 64, hit: [2], idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, '.5 is the DR', 'good', {z: 21}))],
  },
  'point-to-point': {
    hook: 'Only two? No boss needed.',
    draw: (p) => p.rows([['broadcast', 'DR and BDR', 'good'], ['point-to-point', 'none: FULL/-', 'good']], {m: 0}),
  },
  'type-mismatch': {
    hook: 'Looks full, map is empty.',
    draw: (p) => p.rows([['area, timers', 'no neighbor', 'bad'], ['MTU', 'stuck in ExStart', 'bad'], ['network type', 'Full, but no routes', 'warn', 'b']], {m: 0}),
  },
  'lsa-types': {
    hook: '1 me, 2 the street, 5 from outside.',
    draw: (p) => p.rows([['type 1', 'each router\'s links', 'good'], ['type 2', 'DR: the segment', 'good'], ['type 5', 'ASBR: from outside', 'good']], {m: 0}),
  },
};

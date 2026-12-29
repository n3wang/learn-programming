import {t, box} from '../kit.js';

export default {
  'uuid-too-long': {
    hook: 'Too long for the box.',
    draw: (p) => p.rows([['the box', '64 bits', 'info'], ['UUID', '128 bits', 'bad']], {m: 0}),
  },
  'ticket-server': {
    hook: 'One desk gives all the numbers.',
    draw: (p) => p.rows([['1 ticket server', 'it dies: no IDs', 'bad'], ['2 ticket servers', 'must agree again', 'bad']], {m: 0}),
  },
  'multi-master-order': {
    hook: 'The busy one runs ahead.',
    draw: ({rows, q}) => [rows([['busy server, 10:00', '901', 'info'], ['quiet server, 10:05', '12', 'bad']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'later, but smaller', 'bad', {z: 20}))],
  },
  'timestamp-high-bits': {
    hook: 'The first digits decide.',
    draw: ({q, cells}) => [cells(['time', 'data center', 'machine', 'sequence'], {y: 55, h: 64, hit: [0], idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'later = bigger', 'good', {z: 21}))],
  },
  'epoch-overflow': {
    hook: 'Sixty-nine years from the start.',
    draw: ({q, chain}) => [t(320, 38, '41 bits of milliseconds', {b: 1, z: 21, w: 600}), chain([['2025', 'info', 0, {z: 21}], ['+ 69 years', 'good', 1, {z: 21}], ['about 2094', 'good', 1, {z: 21}]], {y: 105, h: 80})],
  },
  'trade-bits': {
    hook: 'Give from one pocket to the other.',
    draw: (p) => p.rows([['sequence: 12 bits', '7 bits, 128 per ms', 'good'], ['time: 41 bits', '46 bits, about\n2,200 years', 'good']], {m: 0}),
  },
  'clock-backwards': {
    hook: 'The clock went back? Wait.',
    draw: ({q, chain}) => [chain([['last ID\nat 105 ms', 'info', 0, {z: 21}], ['clock says 100', 'bad', 0, {z: 21}], ['no IDs until\n105 is over', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
};

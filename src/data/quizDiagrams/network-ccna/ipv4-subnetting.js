import {t, box} from '../kit.js';

export default {
  'cidr': {
    hook: 'Cut the cake where you want.',
    draw: (p) => p.rows([['classful', 'only /8, /16, /24', 'good'], ['CIDR', 'any cut: /23, /26, /28', 'good']], {m: 0}),
  },
  'borrow-bits': {
    hook: 'Each borrowed bit doubles the pieces.',
    draw: (p) => p.rows([['1 bit', '2 subnets', 'good'], ['2 bits', '4 subnets', 'good'], ['x bits', '2ˣ subnets', 'good']], {m: 0}),
  },
  'split-in-two': {
    hook: 'Half of 256 is 128.',
    draw: ({rows}) => [t(320, 32, '192.168.1.0/24, 1 bit borrowed', {b: 1, z: 19, w: 600, m: 1}), rows([['bit = 0', '.0/25: .0 – .127', 'good'], ['bit = 1', '.128/25: .128 – .255', 'good']], {heads: ['', ''], m: 0})],
  },
  'slash-26-end': {
    hook: 'Blocks of 64, minus both ends.',
    draw: ({rows}) => [t(320, 32, '192.168.1.64/26', {b: 1, z: 19, w: 600, m: 1}), rows([['broadcast', '64 + 63 = .127', 'good'], ['hosts', '64 − 2 = 62', 'good']], {heads: ['', ''], m: 0})],
  },
  'find-subnet': {
    hook: 'Set the host bits to zero.',
    draw: ({rows, q}) => [t(320, 32, '.27 in a /28', {b: 1, z: 19, w: 600, m: 1}), rows([['27', '0001 1011', 'good'], ['host bits to 0', '0001 0000', 'good']], {heads: ['', ''], low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, '172.16.20.16', 'good', {z: 20}))],
  },
  'mask-pairs': {
    hook: 'Count the ones.',
    draw: (p) => p.rows([['/18', '255.255.192.0', 'good'], ['/29', '255.255.255.248', 'good']], {m: 0, rm: 1}),
  },
  'slash-31': {
    hook: 'Two routers, two addresses.',
    draw: (p) => p.rows([['/30', '4 addresses, 2 used', 'good'], ['/31', '2 addresses, 2 used', 'good', 'b']], {m: 0}),
  },
  'flsm-four': {
    hook: 'Steps of 128.',
    draw: ({rows, q}) => [t(320, 32, '172.25.190.0/23 in 4 parts', {b: 1, z: 19, w: 600, m: 1}), rows([['part 1', '.190.0/25', 'good'], ['part 2', '.190.128/25', 'good'], ['parts 3, 4', '.191.0, .191.128', 'good']], {heads: ['', ''], low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'first host: .190.129', 'good', {z: 20}))],
  },
  'vlsm-largest': {
    hook: 'Big stones first.',
    draw: ({rows}) => [t(320, 32, '122, 59, 30, 11, 2 hosts', {b: 1, z: 19, w: 600}), rows([['122', '.0/25 (126 fit)', 'good'], ['59', '.128/26 (62 fit)', 'good']], {heads: ['', ''], m: 0})],
  },
  'slash-27-range': {
    hook: 'Blocks of 32, without the ends.',
    draw: ({rows}) => [t(320, 32, '10.23.24.128/27', {b: 1, z: 19, w: 600, m: 1}), rows([['network', '.128', 'good'], ['hosts', '.129 – .158', 'good'], ['broadcast', '.159', 'good']], {heads: ['', ''], m: 0})],
  },
};

import {t, box} from '../kit.js';

export default {
  'ipv6-size': {
    hook: 'Each bit doubles it.',
    draw: (p) => p.rows([['IPv4: 32 bits', '2³² addresses', 'good'], ['IPv6: 128 bits', '2¹²⁸ addresses', 'good']], {m: 0}),
  },
  'hextet': {
    hook: 'Four bits, one letter.',
    draw: (p) => p.rows([['1101', 'd', 'good'], ['1011', 'b', 'good'], ['0010', '2', 'good'], ['1111', 'f', 'good']], {m: 1, rm: 1}),
  },
  'short-form': {
    hook: 'Cut the front zeros, fold the long run.',
    draw: ({rows, q}) => [rows([['0db8, 0002, 0001', 'db8, 2, 1', 'good'], ['0000:0000:0000:0000', '::', 'good']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, '2001:db8::2:1', 'good', {m: 1, z: 20}))],
  },
  'double-colon-tie': {
    hook: 'A tie? Left wins.',
    draw: ({rows, q}) => [t(320, 32, '2001:db8:0:0:1:0:0:1', {b: 1, z: 19, w: 600, m: 1}), rows([['left zeros', '::', 'good'], ['right zeros', 'stay 0:0', 'gray']], {heads: ['', ''], low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, '2001:db8::1:0:0:1', 'good', {m: 1, z: 20}))],
  },
  'prefix-64': {
    hook: 'The first four groups stay.',
    draw: ({rows, q}) => [t(320, 32, '2001:db8:babe:cafe:2100:101:0:1', {b: 1, z: 19, w: 600, m: 1}), rows([['first 64 bits', '2001:db8:babe:cafe', 'good'], ['last 64 bits', 'all zero: ::', 'good']], {heads: ['', ''], low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, '2001:db8:babe:cafe::/64', 'good', {m: 1, z: 20}))],
  },
  'unicast-routing': {
    hook: 'Addresses are not enough: switch routing on.',
    draw: ({q, chain}) => [chain([['G0/0 address', 'info', 0, {z: 21}], ['ipv6\nunicast-routing', 'good', 1, {m: 1, z: 21}], ['G0/1 address', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'eui-64': {
    hook: 'Split, put fffe in, flip a bit.',
    draw: ({rows}) => [t(320, 32, '0060.2f62.b803', {b: 1, z: 19, w: 600, m: 1}), rows([['split', '0060:2f | 62:b803', 'good'], ['fffe in the middle', '0060:2fff:fe62:b803', 'good', 'b'], ['flip the 7th bit', '0260:2fff:fe62:b803', 'good', 'b']], {heads: ['', ''], m: 0})],
  },
  'second-address': {
    hook: 'IPv6 adds, IPv4 replaces.',
    draw: (p) => p.rows([['second IPv4 address', 'takes the place\nof the first', 'gray'], ['second IPv6 address', 'both stay', 'good']], {m: 0}),
  },
  'ipv6-ranges': {
    hook: 'fd inside, fe80 on the link, ff for many.',
    draw: (p) => p.rows([['ULA, private', 'fd00::/8', 'good'], ['link-local', 'fe80::/64', 'good'], ['multicast', 'ff…', 'good']], {m: 0, rm: 1}),
  },
  'anycast': {
    hook: 'Same address, nearest one answers.',
    draw: (p) => p.rows([['unicast', 'one host', 'good'], ['multicast', 'all in the group', 'good'], ['anycast', 'the closest of many', 'good']], {m: 0}),
  },
};

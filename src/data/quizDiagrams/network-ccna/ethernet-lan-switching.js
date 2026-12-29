import {t, box} from '../kit.js';

export default {
  'lan-definition': {
    hook: 'Inside the router\'s wall.',
    draw: ({q, chain}) => [chain([['PC', 'info', 0, {z: 21}], ['switch', 'info', 0, {z: 21}], ['switch', 'info', 0, {z: 21}], ['PC', 'info', 0, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'one LAN: no router between', 'good', {z: 21}))],
  },
  'preamble': {
    hook: '"Ready, set …" is not the message.',
    draw: (p) => p.rows([['preamble + SFD', 'Layer 1: sets the clock', 'good'], ['destination, source', 'Layer 2: the frame', 'good']], {m: 0}),
  },
  'mac-address': {
    hook: 'Half the maker, half the number.',
    draw: ({rows}) => [t(320, 32, '48 bits = 6 bytes', {b: 1, z: 19, w: 600}), rows([['first half', 'OUI, the maker', 'good'], ['second half', 'this card', 'good']], {heads: ['', ''], m: 0})],
  },
  'type-length': {
    hook: 'Small is a length, big is a type.',
    draw: (p) => p.rows([['up to 1500', 'length in bytes', 'good'], ['1536 or more', 'type (0x0800 = IPv4)', 'good']], {m: 0}),
  },
  'fcs': {
    hook: 'Count again. Different? Throw it away.',
    draw: (p) => p.rows([['same CRC', 'keep', 'good'], ['other CRC', 'drop', 'bad']], {m: 0}),
  },
  'learn-source': {
    hook: 'Learn from who speaks.',
    draw: ({q, chain}) => [chain([['frame comes in', 'info', 0, {z: 21}], ['read the\nsource MAC', 'good', 1, {z: 21}], ['MAC + port\nin the table', 'info', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'unknown-unicast': {
    hook: 'Not on the list? Ask everyone.',
    draw: ({q, chain}) => [chain([['MAC not in table', 'info', 0, {z: 21}], ['flood', 'warn', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'all ports but the one it came from', 'good', {z: 21}))],
  },
  'known-unicast': {
    hook: 'On the list? One door.',
    draw: ({q, chain}) => [chain([['MAC in table', 'info', 0, {z: 21}], ['only that port', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'mac-aging': {
    hook: 'Five quiet minutes and you are forgotten.',
    draw: ({q, chain}) => [chain([['no frame', 'info', 0, {z: 21}], ['5 minutes', 'warn', 1, {z: 21}], ['row deleted', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'arp-broadcast': {
    hook: '"Who has this IP?" to all.',
    draw: (p) => p.rows([['ARP request', 'ffff.ffff.ffff', 'good'], ['ARP reply', 'to one MAC', 'good']], {m: 0}),
  },
  'broadcast-domain': {
    hook: 'As far as a shout goes.',
    draw: ({rows, q}) => [rows([['switch', 'passes the shout on', 'good'], ['router', 'stops it', 'bad']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'broadcast domain = the LAN', 'good', {z: 20}))],
  },
  'ios-ping': {
    hook: 'Five calls: ! is yes, . is no.',
    draw: (p) => p.rows([['how many?', '5 echo requests', 'good'], ['!', 'reply', 'good'], ['.', 'timeout', 'bad']], {m: 0}),
  },
};

import {t, box} from '../kit.js';

export default {
  'ihl-total': {
    hook: 'The head, and the whole body.',
    draw: (p) => p.rows([['IHL', 'header only, × 4 bytes', 'good'], ['Total Length', 'whole packet, in bytes', 'good']], {m: 0}),
  },
  'ttl': {
    hook: 'Every router takes one life.',
    draw: ({q, chain}) => [chain([['64', 'info', 0, {z: 21}], ['63', 'info', 0, {z: 21}], ['…', 'info', 0, {z: 21}], ['0: drop', 'bad', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'stops endless loops', 'good', {z: 21}))],
  },
  'protocol-six': {
    hook: '1 ping, 6 TCP, 17 UDP.',
    draw: (p) => p.rows([['1', 'ICMP', 'good'], ['6', 'TCP', 'good'], ['17', 'UDP', 'good'], ['89', 'OSPF', 'good']], {m: 0}),
  },
  'octet-range': {
    hook: 'Eight ones make 255.',
    draw: (p) => p.rows([['00000000', '0', 'good'], ['11111111', '255', 'good']], {m: 1, rm: 1}),
  },
  'binary-47': {
    hook: 'Add the weights over the ones.',
    draw: ({q, cells}) => [t(320, 38, '0 0 1 0  1 1 1 1', {b: 1, z: 21, w: 600, m: 1}), cells(['128', '64', '32', '16', '8', '4', '2', '1'], {y: 72, h: 64, hit: [2, 4, 5, 6, 7], idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, '32 + 8 + 4 + 2 + 1 = 47', 'good', {z: 21}))],
  },
  'dotted-decimal': {
    hook: 'Four groups of eight.',
    draw: ({q, cells}) => [cells(['192', '168', '100', '100'], {y: 55, h: 64, idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, '4 × 8 bits = 32 bits', 'good', {z: 21}))],
  },
  'prefix-24': {
    hook: '24 bits: the street. The rest: the house.',
    draw: (p) => p.rows([['192.168.100', 'network, the\nsame for all', 'good'], ['.100', 'this host', 'good']], {m: 0}),
  },
  'mask-24': {
    hook: '24 ones, then 8 zeros.',
    draw: (p) => p.rows([['/8', '255.0.0.0', 'good'], ['/16', '255.255.0.0', 'good'], ['/24', '255.255.255.0', 'good']], {m: 0, rm: 1}),
  },
  'no-shutdown': {
    hook: 'A new router port sleeps. Wake it.',
    draw: ({q, chain}) => [chain([['ip address', 'info', 0, {m: 1, z: 21}], ['no shutdown', 'good', 1, {m: 1, z: 21}], ['up / up', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'show-ip-interface': {
    hook: 'Brief is short. No "brief", all the facts.',
    draw: (p) => p.rows([['show … brief', 'status only', 'good'], ['show ip interface', 'prefix, broadcast, MTU', 'good', 'b']], {m: 0}),
  },
  'usable-16': {
    hook: 'Cut off both ends.',
    draw: ({rows}) => [t(320, 32, '172.20.20.127/16', {b: 1, z: 19, w: 600, m: 1}), rows([['network', '172.20.0.0', 'good'], ['first – last', '172.20.0.1 – 172.20.255.254', 'good'], ['broadcast', '172.20.255.255', 'good']], {heads: ['', ''], m: 0, lw: 200, z: 18})],
  },
  'class-c': {
    hook: '192 to 223 is C.',
    draw: (p) => p.rows([['A: 1–126', '/8', 'good'], ['B: 128–191', '/16', 'good'], ['C: 192–223', '/24', 'good', 'b']], {m: 0}),
  },
};

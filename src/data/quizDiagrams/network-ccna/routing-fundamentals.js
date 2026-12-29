import {t, box} from '../kit.js';

export default {
  'same-prefix': {
    hook: 'Same street? Go yourself.',
    draw: ({q, chain}) => [chain([['.1.11', 'info', 0, {z: 21}], ['MAC of PC2', 'good', 1, {z: 21}], ['.1.12', 'info', 0, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'no router', 'good', {z: 21}))],
  },
  'other-prefix': {
    hook: 'Letter to the friend, bag to the gateway.',
    draw: (p) => p.rows([['IP to', '192.168.3.11', 'good'], ['MAC to', 'R1, the gateway', 'good']], {m: 0}),
  },
  'c-and-l': {
    hook: 'C for the street, L for my house.',
    draw: (p) => p.rows([['C', '192.168.1.0/24', 'good'], ['L', '192.168.1.1/32', 'good']], {m: 0}),
  },
  'host-route': {
    hook: '32 bits: just one address.',
    draw: (p) => p.rows([['/24', 'many addresses: network', 'good'], ['/32', 'one address: host route', 'good', 'b']], {m: 0}),
  },
  'longest-is-local': {
    hook: 'The longest match says: it is me.',
    draw: ({rows, q}) => [t(320, 32, 'to 192.168.1.1', {b: 1, z: 19, w: 600, m: 1}), rows([['C /24', 'fits', 'gray'], ['L /32', 'fits, longest', 'good']], {heads: ['', ''], low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'R1 keeps it', 'good', {z: 20}))],
  },
  'no-match-drop': {
    hook: 'No row, no road.',
    draw: (p) => p.rows([['switch, unknown', 'flood', 'good'], ['router, no route', 'drop', 'bad']], {m: 0}),
  },
  'recursive-static': {
    hook: 'Look up twice.',
    draw: ({q, chain}) => [chain([['.3.0/24', 'info', 0, {z: 21}], ['via .12.2', 'good', 1, {z: 21}], ['look again:\nG0/0', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'exit-interface': {
    hook: 'It asks for every far host itself.',
    draw: (p) => p.rows([['next hop given', '1 ARP: the neighbor', 'good'], ['only a port given', '1 ARP for each far host', 'bad']], {m: 0}),
  },
  'default-route': {
    hook: 'The last door.',
    draw: (p) => p.rows([['a longer prefix fits', 'that one', 'good'], ['nothing else fits', '0.0.0.0/0', 'good']], {m: 0}),
  },
  'fully-specified': {
    hook: 'Which door, and to whom.',
    draw: ({rows, q}) => [rows([['G0/1', 'exit port', 'good'], ['192.0.2.1', 'next hop', 'good']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'fully specified', 'good', {z: 20}))],
  },
};

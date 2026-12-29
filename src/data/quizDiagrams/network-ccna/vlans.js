import {t, box} from '../kit.js';

export default {
  'subnet-still-floods': {
    hook: 'The switch does not read IP.',
    draw: (p) => p.rows([['only subnets', 'broadcast goes to all', 'bad'], ['VLANs', 'broadcast stays inside', 'good']], {m: 0}),
  },
  'access-port': {
    hook: 'Access: one, no tag. Trunk: many, with tags.',
    draw: (p) => p.rows([['access', '1 VLAN, no tag', 'good'], ['trunk', 'many VLANs, tags', 'good']], {m: 0}),
  },
  'vlan-numbers': {
    hook: 'The middle hole is 1002 to 1005.',
    draw: (p) => p.rows([['0, 4095', 'reserved', 'bad'], ['1–1001', 'ok', 'good'], ['1002–1005', 'reserved', 'bad'], ['1006–4094', 'ok', 'good']], {m: 0}),
  },
  'twelve-bits': {
    hook: '12 bits make 4096.',
    draw: ({q, chain}) => [chain([['12 bits', 'info', 0, {z: 21}], ['2¹²', 'info', 0, {z: 21}], ['4096 VLAN IDs', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'allowed-replace': {
    hook: 'Without "add", you erase.',
    draw: ({rows}) => [t(320, 32, 'list: 10,20,30', {b: 1, z: 19, w: 600, m: 1}), rows([['allowed vlan 40', 'only 40', 'bad'], ['allowed vlan add 40', '10,20,30,40', 'good', 'b']], {heads: ['', ''], m: 1})],
  },
  'default-native': {
    hook: 'Default is the start, native has no tag.',
    draw: (p) => p.rows([['default VLAN', '1, cannot change', 'good'], ['native VLAN', 'no tag, can change', 'good']], {m: 0}),
  },
  'native-on-trunk': {
    hook: 'On a trunk, the access line sleeps.',
    draw: (p) => p.rows([['access vlan 5', 'not used', 'gray'], ['native vlan 10', 'VLAN 10', 'good']], {m: 0}),
  },
  'native-mismatch': {
    hook: 'No tag: each side reads its own number.',
    draw: ({q, chain}) => [chain([['VLAN 10', 'info', 0, {z: 21}], ['no tag', 'warn', 1, {z: 21}], ['SW2: VLAN 30', 'bad', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'PC10 never gets it', 'bad', {z: 21}))],
  },
  'dot1q-command': {
    hook: 'The command counts, .10 is only a name.',
    draw: (p) => p.rows([['G0/0.10', 'only a label', 'good'], ['encapsulation dot1q 10', 'binds VLAN 10', 'good', 'l']], {m: 0}),
  },
  'svi-up': {
    hook: 'The VLAN must live, and have an open port.',
    draw: (p) => p.rows([['VLAN 10', 'exists, not shut', 'good'], ['a port in it', 'up (access or trunk)', 'good'], ['the SVI', 'not shut', 'good']], {m: 0}),
  },
};

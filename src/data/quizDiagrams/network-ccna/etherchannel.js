import {t, box} from '../kit.js';

export default {
  'stp-blocks-spare': {
    hook: 'Four roads, three closed.',
    draw: ({q, cells}) => [cells(['link 1', 'link 2', 'link 3', 'link 4'], {y: 55, h: 64, hit: [0], idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'STP lets only one work', 'bad', {z: 21}))],
  },
  'bundle-flood': {
    hook: 'Do not send it back up the same pipe.',
    draw: (p) => p.rows([['local hosts', 'gets a copy', 'good'], ['other Po1 cables', 'no copy', 'bad']], {m: 0}),
  },
  'lacp-standard': {
    hook: 'LACP for all, PAgP for Cisco.',
    draw: (p) => p.rows([['PAgP', 'Cisco only', 'bad'], ['LACP', 'every brand', 'good', 'b']], {m: 0}),
  },
  'channel-pairs': {
    hook: 'Someone must ask.',
    draw: (p) => p.rows([['auto + auto', 'no', 'bad'], ['desirable + auto', 'yes', 'good', 'b'], ['active + desirable', 'no', 'bad']], {m: 0}),
  },
  'summary-flags': {
    hook: 'S U P: switch, used, packed.',
    draw: ({rows}) => [t(320, 32, 'Po1(SU)  Gi0/0(P)', {b: 1, z: 19, w: 600, m: 1}), rows([['S', 'Layer 2', 'good'], ['U', 'in use', 'good'], ['P', 'cable is in the bundle', 'good']], {heads: ['', ''], m: 0})],
  },
  'lacp-neighbor': {
    hook: 'Two passives never start.',
    draw: ({q, chain}) => [chain([['neighbor:\npassive', 'info', 0, {z: 21}], ['you: active', 'good', 1, {z: 21}], ['channel up', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'suspended-member': {
    hook: 'The odd one sits out.',
    draw: (p) => p.rows([['other members', 'same settings: P', 'good'], ['native VLAN changed', 'suspended (s)', 'bad']], {m: 0}),
  },
  'one-flow': {
    hook: 'More lanes, same speed limit.',
    draw: (p) => p.rows([['one TCP flow', 'one cable, max 1 Gbps', 'good'], ['many flows', 'up to 4 Gbps', 'good']], {m: 0}),
  },
  'change-on-po': {
    hook: 'Tell the bundle, not the cable.',
    draw: (p) => p.rows([['one cable', 'they differ: it flaps', 'bad', ''], ['port-channel', 'all change together', 'good', 'l']], {m: 0}),
  },
  'l3-channel': {
    hook: 'No switchport, one IP on top.',
    draw: ({steps}) => steps(['no switchport', 'channel-group', 'IP on the\nport-channel']),
  },
};

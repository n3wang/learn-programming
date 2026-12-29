import {box} from '../kit.js';

export default {
  'ieee-output': {
    hook: 'ieee is the old one.',
    draw: (p) => p.rows([['protocol ieee', 'PVST+', 'good'], ['protocol rstp', 'rapid-pvst', 'good']], {m: 0}),
  },
  'same-tree': {
    hook: 'Same tree, new names, more speed.',
    draw: (p) => p.rows([['root, RP, DP', 'the same rules', 'good'], ['left-over ports', 'alternate, backup', 'good']], {m: 0}),
  },
  'long-cost': {
    hook: 'Ten times slower, ten times dearer.',
    draw: (p) => p.rows([['10 Gbps', '2,000', 'good'], ['1 Gbps', '20,000', 'good']], {m: 0}),
  },
  'three-states': {
    hook: 'Three now, not four.',
    draw: (p) => p.rows([['blocking, listening', 'discarding', 'good'], ['learning', 'stays learning', 'good'], ['forwarding', 'forwarding', 'good']], {m: 0}),
  },
  'backup-port': {
    hook: 'Backup: my own second cable to the hub.',
    draw: (p) => p.rows([['alternate', 'faces another switch', 'good'], ['backup', 'faces my own\nswitch (hub)', 'good']], {m: 0}),
  },
  'three-hellos': {
    hook: 'Three missed hellos, then go.',
    draw: ({q, chain}) => [chain([['3 × 2 s', 'info', 0, {z: 21}], ['6 s', 'warn', 1, {z: 21}], ['sync, forward', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'link-types': {
    hook: 'Full, half, or a PC.',
    draw: (p) => p.rows([['P2p', 'full duplex: fast sync', 'good'], ['Shared', 'half duplex: no sync', 'good'], ['Edge', 'PortFast', 'good']], {m: 0}),
  },
  'root-guard': {
    hook: 'Nobody else may be king here.',
    draw: ({q, chain}) => [chain([['better\nBPDU comes', 'info', 0, {z: 21}], ['port blocked:\nROOT_Inc', 'bad', 1, {z: 21}], ['stops: port\nis back', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'loop-guard': {
    hook: 'Silence is not permission.',
    draw: ({q, chain}) => [chain([['BPDUs stop', 'info', 0, {z: 21}], ['port blocked:\nloop-inc.', 'bad', 1, {z: 21}], ['BPDUs back:\nport back', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'bpdu-filter': {
    hook: 'Ears and mouth closed.',
    draw: ({rows, q}) => [rows([['sends BPDUs', 'no', 'bad'], ['listens to BPDUs', 'no', 'bad']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'STP is off here: a loop can come', 'bad', {z: 20}))],
  },
};

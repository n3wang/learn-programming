import {box} from '../kit.js';

export default {
  'admin-operational': {
    hook: 'What you ask, and what you get.',
    draw: (p) => p.rows([['administrative', 'what you typed', 'good'], ['operational', 'what it became', 'good']], {m: 0}),
  },
  'auto-auto': {
    hook: 'Two shy ports: nobody asks.',
    draw: ({q, chain}) => [chain([['dynamic auto', 'info', 0, {z: 21}], ['nobody asks', 'bad', 1, {z: 21}], ['dynamic auto', 'info', 0, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'access, no trunk', 'good', {z: 21}))],
  },
  'desirable-auto': {
    hook: 'One asks, one says yes.',
    draw: ({q, chain}) => [chain([['desirable', 'info', 0, {z: 21}], ['"trunk?" "yes"', 'good', 1, {z: 21}], ['auto', 'info', 0, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'trunk', 'good', {z: 21}))],
  },
  'dtp-messages': {
    hook: 'Only nonegotiate is always silent.',
    draw: (p) => p.rows([['trunk', 'still sends DTP', 'warn'], ['access', 'sends none', 'good'], ['nonegotiate', 'sends none, in any mode', 'good']], {m: 0}),
  },
  'trunk-to-router': {
    hook: 'Routers do not speak DTP.',
    draw: ({q, chain}) => [chain([['switch', 'info', 0, {z: 21}], ['DTP: no answer', 'bad', 1, {z: 21}], ['router', 'info', 0, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'switchport mode trunk', 'good', {m: 1, z: 21}))],
  },
  'dtp-attack': {
    hook: 'Do not let a guest open the big door.',
    draw: ({q, chain}) => [chain([['bad PC\nspeaks DTP', 'info', 0, {z: 21}], ['port becomes\na trunk', 'warn', 1, {z: 21}], ['sees every VLAN', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'vtp-null': {
    hook: 'No name, no talk. Trunks only.',
    draw: (p) => p.rows([['which ports?', 'trunks only', 'good'], ['domain is empty', 'sends nothing', 'bad']], {m: 0}),
  },
  'vtp-modes': {
    hook: 'Copy, pass on, or ignore.',
    draw: (p) => p.rows([['client', 'copies, cannot edit', 'good'], ['transparent', 'own list, passes on', 'good'], ['off', 'passes nothing', 'bad']], {m: 0}),
  },
  'vtp-three': {
    hook: 'Version 3 has one boss.',
    draw: (p) => p.rows([['who may change?', 'primary server', 'good'], ['VLAN numbers', '1006–4094 too', 'good'], ['off mode', 'a real one', 'good']], {m: 0}),
  },
  'vtp-revision': {
    hook: 'The highest number wins, even if it is wrong.',
    draw: ({rows, q}) => [rows([['LAN', 'revision 5', 'good'], ['old lab switch', 'revision 50\nwipes the LAN', 'bad']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'set it to 0 before you plug in', 'good', {z: 20}))],
  },
};

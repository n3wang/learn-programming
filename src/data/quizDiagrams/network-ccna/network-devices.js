import {box} from '../kit.js';

export default {
  'network-meaning': {
    hook: 'Nodes that share.',
    draw: ({q, chain}) => [chain([['node', 'info', 0, {z: 21}], ['shares\nresources', 'good', 1, {z: 21}], ['node', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'lan-wan': {
    hook: 'L is local, W is wide.',
    draw: (p) => p.rows([['two floors, one building', 'LAN', 'good'], ['two cities', 'WAN', 'good']], {m: 0}),
  },
  'shared-printer': {
    hook: 'If all can use it, it is a resource.',
    draw: ({q, chain}) => [chain([['PCs', 'info', 0, {z: 21}], ['network', 'info', 0, {z: 21}], ['printer', 'info', 0, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'a resource', 'good', {z: 21}))],
  },
  'client-server-role': {
    hook: 'A role, not a machine.',
    draw: (p) => p.rows([['sends the video', 'server', 'good'], ['opens a website', 'client', 'good']], {m: 0}),
  },
  'many-ports': {
    hook: 'Many PCs, many holes.',
    draw: ({q, chain}) => [chain([['24–48 ports', 'info', 0, {z: 21}], ['many PCs in one LAN', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'router-edge': {
    hook: 'The router stands at the door.',
    draw: ({q, chain}) => [chain([['LAN', 'info', 0, {z: 21}], ['router', 'good', 1, {z: 21}], ['internet', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'home-router': {
    hook: 'Four boxes in one.',
    draw: ({q, cells}) => [cells(['router', 'switch', 'access point', 'firewall'], {y: 55, h: 64, hide: [0, 1, 2, 3], idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'one home box (SOHO)', 'good', {z: 21}))],
  },
  'network-firewall': {
    hook: 'Guard of the gate, or of one room.',
    draw: (p) => p.rows([['host firewall', 'one machine', 'good'], ['network firewall', 'all traffic, in and out', 'good']], {m: 0}),
  },
};

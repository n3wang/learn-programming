import {t, box} from '../kit.js';

export default {
  'gateway-dies': {
    hook: 'A second door helps only if you know it.',
    draw: ({rows, q}) => [rows([['R1 = 10.0.0.1', 'dead', 'bad'], ['R2 = 10.0.0.2', 'alive, but nobody asks', 'good']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'the PCs still send to R1', 'bad', {z: 20}))],
  },
  'vip-stays': {
    hook: 'New guard, same name tag.',
    draw: (p) => p.rows([['PC\'s ARP row', 'stays the same', 'good'], ['switch\'s MAC table', 'learns the new\nport (GARP)', 'good']], {m: 0}),
  },
  'hsrp-v1-values': {
    hook: 'HSRP v1: .2 and 07.ac.',
    draw: (p) => p.rows([['hello goes to', '224.0.0.2', 'good'], ['virtual MAC, group 1', '0000.0c07.ac01', 'good']], {m: 0, rm: 1}),
  },
  'vrrp-standard': {
    hook: 'V for "various" brands.',
    draw: (p) => p.rows([['HSRP', 'Cisco only', 'bad'], ['GLBP', 'Cisco only', 'bad'], ['VRRP', 'all brands', 'good', 'b']], {m: 0}),
  },
  'preempt-default': {
    hook: 'Only HSRP must be told.',
    draw: (p) => p.rows([['HSRP', 'off', 'bad'], ['VRRP', 'on', 'good'], ['GLBP', 'AVG off, AVF on', 'good']], {m: 0}),
  },
  'glbp-balance': {
    hook: 'One name, many workers.',
    draw: ({q, chain}) => [chain([['PCs ask for\nthe VIP', 'info', 0, {z: 21}], ['AVG gives\ndifferent MACs', 'good', 1, {z: 21}], ['R1 and R2\nboth work', 'good', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'GLBP', 'good', {z: 21}))],
  },
  'hsrp-election': {
    hook: 'Priority, then the higher IP.',
    draw: ({steps}) => steps(['highest priority', 'highest IP']),
  },
  'hsrp-mac-15': {
    hook: '15 is 0f in hex.',
    draw: ({q, chain}) => [t(320, 38, '0000.0c07.ac??', {b: 1, z: 21, w: 600, m: 1}), chain([['group 15', 'info', 0, {z: 21}], ['hex 0f', 'info', 1, {z: 21}], ['0000.0c07.ac0f', 'good', 1, {z: 21}]], {y: 105, h: 80})],
  },
  'version-mismatch': {
    hook: 'Two versions do not talk.',
    draw: ({rows, q}) => [rows([['R1', 'version 2', 'good'], ['R2', 'version 1', 'good']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'no group', 'bad', {z: 20}))],
  },
  'standby-brief': {
    hook: 'P means "I take it back".',
    draw: ({rows}) => [t(320, 32, 'Active  local  10.0.0.3  105 P', {b: 1, z: 19, w: 600, m: 1}), rows([['local', 'R1 is active', 'good'], ['10.0.0.3', 'R2 is standby', 'good'], ['P', 'preempt is on', 'good']], {heads: ['', ''], m: 0})],
  },
};

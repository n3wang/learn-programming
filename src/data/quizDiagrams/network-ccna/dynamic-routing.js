import {t, box} from '../kit.js';

export default {
  'static-blind': {
    hook: 'A static route cannot see far.',
    draw: ({q, chain}) => [chain([['R1', 'info', 0, {z: 21}], ['R2, still up', 'info', 0, {z: 21}], ['R2–R3 broken', 'bad', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'R1 still sends, R2 drops', 'bad', {z: 21}))],
  },
  'routing-families': {
    hook: 'Rumor, map, path.',
    draw: (p) => p.rows([['distance-vector', 'rumor (RIP, EIGRP)', 'good'], ['link-state', 'map (OSPF, IS-IS)', 'good'], ['BGP', 'path between ASes', 'good']], {m: 0}),
  },
  'lowest-metric': {
    hook: 'Same protocol: the cheap one wins.',
    draw: (p) => p.rows([['OSPF, cost 2', 'in the table', 'good'], ['OSPF, cost 4', 'waits outside', 'gray']], {m: 0}),
  },
  'ad-first': {
    hook: 'First who you trust, then the cost.',
    draw: (p) => p.rows([['EIGRP [90/3584]', '90 is lower: in', 'good'], ['OSPF [110/4]', 'out', 'bad']], {m: 0}),
  },
  'ad-table': {
    hook: 'Low number, high trust.',
    draw: (p) => p.rows([['connected, static', '0, 1', 'good'], ['eBGP, EIGRP', '20, 90', 'good'], ['OSPF, RIP', '110, 120', 'good'], ['iBGP, never', '200, 255', 'good']], {m: 0}),
  },
  'floating-static': {
    hook: 'One step behind OSPF.',
    draw: ({rows, q}) => [rows([['OSPF', 'AD 110', 'good'], ['spare static route', 'AD 111', 'good']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'sleeps until OSPF is gone', 'good', {z: 20}))],
  },
  'four-prefixes': {
    hook: 'Different length, different place.',
    draw: (p) => p.rows([['/24 static', 'in', 'good'], ['/25 RIP', 'in', 'good'], ['/26 EIGRP', 'in', 'good'], ['/27 OSPF', 'in', 'good']], {m: 0}),
  },
  'longest-match-65': {
    hook: 'The longest one that still fits.',
    draw: ({rows}) => [t(320, 32, 'to 203.0.113.65', {b: 1, z: 19, w: 600, m: 1}), rows([['/24: .0–.255', 'fits', 'good'], ['/25: .0–.127', 'fits, and longer', 'good'], ['/26: .0–.63', 'misses', 'bad'], ['/27: .0–.31', 'misses', 'bad']], {heads: ['', ''], m: 0})],
  },
  'network-host': {
    hook: 'Point at the port, send its whole network.',
    draw: ({rows}) => [t(320, 32, 'network 192.168.2.1 0.0.0.0', {b: 1, z: 19, w: 600, m: 1}), rows([['which port?', 'the one with 192.168.2.1', 'good'], ['what is sent?', 'its prefix,\n192.168.2.0/24', 'good']], {heads: ['', ''], m: 0})],
  },
  'wildcard-seven': {
    hook: '0.0.0.7 covers eight addresses.',
    draw: ({rows}) => [t(320, 32, '192.168.1.0 0.0.0.7 = .0 to .7', {b: 1, z: 19, w: 600, m: 1}), rows([['port .1/30', 'on, sends .0/30', 'good'], ['port .5/30', 'on, sends .4/30', 'good']], {heads: ['', ''], m: 0})],
  },
};

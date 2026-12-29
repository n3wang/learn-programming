import {t, box} from '../kit.js';

export default {
  'first-frame': {
    hook: 'Far away? Give it to the gateway.',
    draw: (p) => p.rows([['IP to', '192.168.3.11', 'good'], ['MAC to', 'R1, the gateway', 'good']], {m: 0}),
  },
  'arp-gateway': {
    hook: 'Ask for the door, not for the far house.',
    draw: (p) => p.rows([['who has?', '192.168.1.1, the gateway', 'good'], ['sent to', 'ffff.ffff.ffff', 'good']], {m: 0}),
  },
  'switch-floods': {
    hook: 'A shout goes to every room.',
    draw: ({q, chain}) => [chain([['MAC ffff…', 'info', 0, {z: 21}], ['all ports\nbut one', 'warn', 1, {z: 21}], ['PC2 drops it', 'gray', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'two-tables': {
    hook: 'Switch: which door? Host: which name?',
    draw: (p) => p.rows([['MAC table', 'MAC → port', 'good'], ['ARP table', 'IP → MAC', 'good']], {m: 0}),
  },
  'router-receives': {
    hook: 'Open the box, read the IP.',
    draw: ({q, chain}) => [chain([['MAC is mine', 'info', 0, {z: 21}], ['open the frame', 'good', 1, {z: 21}], ['look up the IP', 'good', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'longest prefix wins', 'good', {z: 21}))],
  },
  'static-match': {
    hook: 'Only one row fits.',
    draw: ({rows, q}) => [t(320, 32, 'to 192.168.3.11', {b: 1, z: 19, w: 600, m: 1}), rows([['C 192.168.1.0/24', 'does not fit', 'bad'], ['S 192.168.3.0/24', 'fits', 'good']], {heads: ['', ''], low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'via 192.168.12.2', 'good', {z: 20}))],
  },
  'next-hop-mac': {
    hook: 'You need the next door\'s name.',
    draw: ({q, chain}) => [chain([['next hop IP', 'info', 0, {z: 21}], ['ARP', 'good', 1, {z: 21}], ['R2\'s MAC', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'rewrite-macs': {
    hook: 'New envelope, same letter.',
    draw: (p) => p.rows([['MACs', 'R1 → R2', 'good'], ['IPs', '.1.11 → .3.11, the same', 'good']], {m: 0}),
  },
  'last-hop-arp': {
    hook: 'At the last street, ask for the house.',
    draw: ({q, chain}) => [chain([['R3: connected', 'info', 0, {z: 21}], ['ARP for .3.11', 'good', 1, {z: 21}], ['frame to PC3', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'reply-is-fast': {
    hook: 'The way back is already known.',
    draw: (p) => p.rows([['first packet', 'ARP, flood', 'good'], ['the reply', 'all in the tables', 'good']], {m: 0}),
  },
  'ip-stays': {
    hook: 'The address stays, the bus changes.',
    draw: (p) => p.rows([['destination IP', 'the same all the way', 'good'], ['destination MAC', 'new at each hop', 'good']], {m: 0}),
  },
  'arp-learns': {
    hook: 'Who asks also tells you their name.',
    draw: ({q, chain}) => [chain([['"I am PC1. Who is .1?"', 'info', 0, {z: 21}], ['R1 answers', 'good', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'R1 also writes down PC1\'s IP and MAC', 'good', {z: 21}))],
  },
};

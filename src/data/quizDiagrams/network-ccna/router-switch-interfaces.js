import {t, box} from '../kit.js';

export default {
  'port-defaults': {
    hook: 'Router sleeps, switch is awake.',
    draw: (p) => p.rows([['router port', 'shutdown', 'bad'], ['switch port', 'on', 'good']], {m: 0}),
  },
  'unused-ports': {
    hook: 'Lock the empty rooms.',
    draw: ({q, chain}) => [chain([['empty port', 'info', 0, {z: 21}], ['shutdown', 'good', 1, {m: 1, z: 21}]], {y: 87, h: 80})],
  },
  'interface-range': {
    hook: 'Dash is "to", comma is "and".',
    draw: ({rows}) => [t(320, 32, 'f0/3-8, g0/2', {b: 1, z: 19, w: 600, m: 1}), rows([['f0/3-8', 'F0/3 to F0/8', 'good'], [', g0/2', 'and G0/2', 'good']], {heads: ['', ''], m: 0})],
  },
  'interfaces-status': {
    hook: 'One table, switches only.',
    draw: (p) => p.rows([['works on', 'switches only', 'good'], ['shows', 'name, status, speed', 'good'], ['a-', 'autoneg', 'good']], {m: 0}),
  },
  'hidden-defaults': {
    hook: 'The file shows only what is special.',
    draw: (p) => p.rows([['speed auto', 'on, but hidden', 'good'], ['speed 100', 'shown', 'good']], {m: 0}),
  },
  'hub-switch': {
    hook: 'Hub: one room. Switch: a room for each.',
    draw: (p) => p.rows([['hub', 'one shared domain, half', 'bad'], ['switch', 'one per port, full', 'good']], {m: 0}),
  },
  'csma-cd': {
    hook: 'Listen, talk, crash? Wait.',
    draw: ({steps}) => steps(['listen', 'send if quiet', 'crash: jam', 'wait a random time']),
  },
  'auto-both': {
    hook: 'The best both can do.',
    draw: ({q, cells}) => [cells(['10', '100', '1000'], {y: 55, h: 64, hit: [2], idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'a-1000, a-full', 'good', {z: 21}))],
  },
  'half-by-guess': {
    hook: 'It feels the speed, but guesses half.',
    draw: ({rows, q}) => [rows([['speed', 'sensed: 100', 'good'], ['duplex', 'guessed: half', 'bad']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'mismatch, but still up/up', 'warn', {z: 20}))],
  },
  'speed-mismatch': {
    hook: 'Wrong speed: dead, and you see it.',
    draw: ({q, chain}) => [chain([['100', 'info', 0, {z: 21}], ['down / down', 'bad', 1, {z: 21}], ['1000', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'duplex-mismatch': {
    hook: 'Wrong duplex: alive, but sick.',
    draw: (p) => p.rows([['line', 'up / up', 'good'], ['half side', 'late collisions', 'bad'], ['full side', 'runts, CRC errors', 'bad']], {m: 0}),
  },
  'late-collision': {
    hook: 'After byte 64 is too late.',
    draw: (p) => p.rows([['first 64 bytes', 'normal on a hub', 'info'], ['after byte 64', 'duplex mismatch', 'bad']], {m: 0}),
  },
};

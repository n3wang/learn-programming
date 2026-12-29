import {t, box} from '../kit.js';

export default {
  'seek-phases': {
    hook: 'Like a car: go, roll, brake, park.',
    draw: ({steps}) => steps(['accelerate', 'coast', 'decelerate', 'settle']),
  },
  'disk-request': {
    hook: 'Go to the track, wait, read.',
    draw: ({steps}) => steps(['issue the request', 'seek to the track', 'rotate to the sector', 'transfer']),
  },
  'sector-atomic': {
    hook: 'One sector: all or nothing.',
    draw: (p) => p.rows([['1 sector (512 B)', 'all or nothing', 'good'], ['many sectors', 'may be torn in half', 'warn']], {m: 0}),
  },
  'tio': {
    hook: 'Move, turn, read.',
    draw: ({q, chain}) => [t(320, 38, 'T(I/O) =', {b: 1, z: 21, w: 600, m: 1}), chain([['seek', 'good', 1, {z: 21}], ['rotation', 'good', 1, {z: 21}], ['transfer', 'good', 1, {z: 21}]], {y: 105, h: 80})],
  },
  'random-vs-sequential': {
    hook: 'Do not make the arm run.',
    draw: (p) => p.rows([['sequential, big', 'about 100 MB/s', 'good'], ['random, 4 KB', 'less than 1 MB/s', 'bad']], {m: 0}),
  },
  'track-skew': {
    hook: 'Leave time to step over.',
    draw: (p) => p.rows([['no skew', 'sector 12 has\npassed: a full turn', 'bad'], ['skew', 'sector 12 is just coming', 'good']], {m: 0}),
  },
  'sstf-starve': {
    hook: 'The near ones always win.',
    draw: ({rows, q}) => [rows([['near tracks, always new', 'served', 'good'], ['far track', 'starves', 'bad']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'SCAN sweeps to everyone', 'good', {z: 20}))],
  },
  'sptf-rotation': {
    hook: 'Near is not always soon.',
    draw: (p) => p.rows([['SSTF', 'seek only', 'info'], ['SPTF', 'seek + rotation', 'good']], {m: 0}),
  },
};

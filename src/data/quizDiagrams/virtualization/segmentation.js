import {box} from '../kit.js';

export default {
  'segment-steps': {
    hook: 'Which one, how far, allowed, add.',
    draw: ({steps}) => steps(['top bits: segment', 'low bits: offset', 'offset inside the bounds?', 'base + offset']),
  },
  'no-gap-mapped': {
    hook: 'Do not pay for the empty middle.',
    draw: (p) => p.rows([['one base/bounds', 'the gap takes RAM too', 'bad'], ['segments', 'only code, heap, stack', 'good']], {m: 0}),
  },
  'heap-offset': {
    hook: 'Subtract the start.',
    draw: ({q, chain}) => [chain([['4200', 'info', 0, {m: 1, z: 21}], ['- 4096', 'gray', 0, {z: 21}], ['104', 'good', 1, {m: 1, z: 21}]], {y: 87, h: 80})],
  },
  'segfault': {
    hook: 'Over the edge.',
    draw: ({q, chain}) => [chain([['address', 'info', 0, {z: 21}], ['in no segment', 'gray', 0, {z: 21}], ['segmentation\nfault', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'top-bits': {
    hook: 'The first bits name the segment.',
    draw: (p) => p.rows([['00 …', 'code', 'good'], ['01 …', 'heap', 'good'], ['11 …', 'stack', 'good']], {m: 1}),
  },
  'share-code': {
    hook: 'Look, do not touch.',
    draw: (p) => p.rows([['code: read, execute', 'can be shared', 'good'], ['heap: read, write', 'cannot', 'bad']], {m: 0}),
  },
  'external-holes': {
    hook: 'Holes everywhere, none big enough.',
    draw: ({q, cells}) => [cells(['free 8', 'used', 'free 8', 'used', 'free 8'], {y: 55, h: 64, idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, '24 KB free, but 20 KB does not fit', 'bad', {z: 21}))],
  },
};

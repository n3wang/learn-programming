import {box} from '../kit.js';

export default {
  'count-subgames': {
    hook: 'The whole, and the part after "In".',
    draw: ({rows, q}) => [rows([['the whole game', '1', 'good'], ['after entry', '1', 'good']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, '2', 'good', {z: 20}))],
  },
  'nash-not-perfect': {
    hook: 'The plan is bad where nobody goes.',
    draw: (p) => p.rows([['Out', 'fine against Fight', 'good'], ['after entry: Soft', 'Fight is not\nthe best answer', 'bad']], {m: 0}),
  },
  'spe-backward': {
    hook: 'See all? Then start at the end.',
    draw: ({q, chain}) => [chain([['perfect\ninformation', 'info', 0, {z: 21}], ['SPE =', 'gray', 0, {z: 21}], ['backward\ninduction', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
};

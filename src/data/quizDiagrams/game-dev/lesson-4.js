import {box} from '../kit.js';

export default {
  'gdd-limit': {
    hook: 'Short: people must read it.',
    draw: ({q, chain}) => [chain([['GDD outline', 'info', 0, {z: 21}], ['2,000 words, no more', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'finish-over-perfect': {
    hook: 'Done is better than perfect.',
    draw: ({q, chain}) => [chain([['points', 'info', 0, {z: 21}], ['write what\nyou can', 'good', 1, {z: 21}], ['edit', 'good', 1, {z: 21}], ['done', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'pitch-content': {
    hook: 'What, why, where, who am I?',
    draw: (p) => p.rows([['what do I do?', 'the play', 'good'], ['why?', 'the goal', 'good'], ['where, as who?', 'place and dream', 'good']], {m: 0}),
  },
  'slides-graphics': {
    hook: 'Show it, do not read it.',
    draw: ({rows, q}) => [rows([['a wall of text', 'nobody reads', 'bad'], ['big pictures', 'all see it', 'good']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'Kenney art is free: CC0', 'good', {z: 20}))],
  },
};

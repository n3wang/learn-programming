import {box} from '../kit.js';

export default {
  'policy-rs-target': {
    hook: 'Every Monday, fill it up.',
    draw: ({rows, q}) => [rows([['when?', 'every R', 'good'], ['how much?', 'up to S', 'good']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, '(R, S)', 'good', {m: 1, z: 20}))],
  },
  'policy-rsq': {
    hook: 'Every Friday, if low, one fixed lot.',
    draw: (p) => p.rows([['when?', 'every R', 'good'], ['only if', 'at or below s', 'good'], ['how much?', 'always Q', 'good']], {m: 0}),
  },
  'position-42': {
    hook: 'Have, plus coming, minus promised.',
    draw: ({q, chain}) => [chain([['30', 'info', 0, {z: 21}], ['+ 20', 'gray', 0, {z: 21}], ['− 8', 'gray', 0, {z: 21}], ['42', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'rsq-rule': {
    hook: 'Look on the day. Low? Order Q.',
    draw: (p) => p.rows([['at s or below', 'order Q', 'good'], ['above s', 'nothing', 'info']], {m: 0}),
  },
  'rsq-steps': {
    hook: 'Read, count, compare, order.',
    draw: ({steps}) => steps(['read the stock', 'count the position', 'at or below s?', 'yes: order Q']),
  },
  'order-up-to-steps': {
    hook: 'Read, count, subtract, order.',
    draw: ({steps}) => steps(['read the stock', 'count the position', 'S − position', 'order it, if > 0']),
  },
};

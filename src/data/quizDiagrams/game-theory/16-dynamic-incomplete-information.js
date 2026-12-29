import {t, box} from '../kit.js';

export default {
  'beer-quiche-belief': {
    hook: '"Quiche? You must be weak."',
    draw: ({q, chain}) => [chain([['sees Quiche', 'info', 0, {z: 21}], ['weak: 1/2\nor more', 'good', 1, {z: 21}], ['duel', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'bayes-zero': {
    hook: 'You cannot divide by nothing.',
    draw: ({rows}) => [t(320, 32, 'P(weak | quiche)', {b: 1, z: 19, w: 600, m: 1}), rows([['who eats quiche?', 'nobody', 'info'], ['Bayes', '0 / 0', 'bad']], {heads: ['', ''], m: 0})],
  },
  'quiche-implausible': {
    hook: 'Who would want beer? Only the strong.',
    draw: ({rows, q}) => [rows([['weak, changes to beer', 'loses in any case', 'bad'], ['strong, changes to beer', 'could gain', 'good']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'so beer means strong', 'good', {z: 20}))],
  },
};

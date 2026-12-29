import {box} from '../kit.js';

export default {
  'protection-seven': {
    hook: 'Until the next look, and then the trip.',
    draw: ({q, chain}) => [chain([['R = 3', 'info', 0, {z: 21}], ['+', 'gray', 0, {z: 21}], ['L = 4', 'info', 0, {z: 21}], ['7', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'position-37': {
    hook: 'Have, plus coming, minus promised.',
    draw: ({q, chain}) => [chain([['30', 'info', 0, {z: 21}], ['+ 12', 'gray', 0, {z: 21}], ['− 5', 'gray', 0, {z: 21}], ['37', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'arrives-period-four': {
    hook: 'End of 2, all of 3, start of 4.',
    draw: ({q, cells}) => [cells(['1', '2', '3', '4'], {y: 55, h: 64, hit: [3], idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'ordered at the end of 2, L = 1', 'good', {z: 21}))],
  },
  'lost-sales': {
    hook: 'They do not come back.',
    draw: ({q, chain}) => [chain([['want 10, have 7', 'info', 0, {z: 21}], ['3 are lost', 'bad', 1, {z: 21}], ['next week\nstarts at 0', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'pipeline-counts': {
    hook: 'The parcel is already on the way.',
    draw: (p) => p.rows([['without the pipeline', 'you order it twice', 'bad'], ['with the pipeline', 'you order once', 'good']], {m: 0}),
  },
  'simulation-steps': {
    hook: 'Get, sell, empty?, order, send.',
    draw: ({steps}) => steps(['shipment comes in', 'sell', 'was it empty?', 'review: how much?', 'plan the arrival']),
  },
};

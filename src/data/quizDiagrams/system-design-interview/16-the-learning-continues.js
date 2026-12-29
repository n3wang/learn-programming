import {box} from '../kit.js';

export default {
  'reading-dynamo': {
    hook: 'Amazon\'s cart that never says no.',
    draw: ({q, chain}) => [chain([['vector clocks,\nhinted handoff', 'info', 0, {z: 21}], ['Dynamo, by Amazon', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'reading-timelines': {
    hook: 'Twitter and its stars.',
    draw: ({q, chain}) => [chain([['celebrity fanout', 'info', 0, {z: 21}], ['Timelines at Scale', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'reading-memcache': {
    hook: 'Facebook and its big cache.',
    draw: ({q, chain}) => [chain([['cache = database?', 'info', 0, {z: 21}], ['Scaling Memcache\nat Facebook', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'reading-snowflake': {
    hook: 'Every flake is different.',
    draw: ({q, cells}) => [cells(['time', 'machine', 'sequence'], {y: 55, h: 64, idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'Announcing Snowflake', 'good', {z: 21}))],
  },
};

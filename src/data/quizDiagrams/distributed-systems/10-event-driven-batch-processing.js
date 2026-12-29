import {box} from '../kit.js';

export default {
  'splitter-vs-filter': {
    hook: 'Throw away, or send left and right.',
    draw: (p) => p.rows([['filter', 'some items are dropped', 'bad'], ['splitter', 'each item goes\nto a queue', 'good']], {m: 0}),
  },
  'shard-zones': {
    hook: 'Not all eggs in one city.',
    draw: (p) => p.rows([['zone A', 'bad update: broken', 'bad'], ['zones B, C', 'go on, help A', 'good']], {m: 0}),
  },
  'merger': {
    hook: 'Many rivers, one lake.',
    draw: ({q, chain}) => [chain([['repo 1, 2, 3', 'info', 0, {z: 21}], ['merger', 'good', 1, {z: 21}], ['one CI queue', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'steal-back': {
    hook: 'Take from the end, not from the plate.',
    draw: ({q, cells}) => [cells(['in work', '2', '3', '4'], {y: 55, h: 64, hit: [3], idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'the front one is already taken', 'good', {z: 21}))],
  },
  'retry-queue': {
    hook: 'Old failures go to another line.',
    draw: (p) => p.rows([['new items', 'their own line, fast', 'good'], ['retry items', 'a second line, slow', 'good']], {m: 0}),
  },
  'at-least-once-worker': {
    hook: 'The slow one was not dead.',
    draw: ({q, chain}) => [chain([['worker 1\nis slow', 'info', 0, {z: 21}], ['timeout', 'gray', 0, {z: 21}], ['worker 2\ngets it', 'warn', 1, {z: 21}], ['both\nfinish', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
};

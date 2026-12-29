import {box} from '../kit.js';

export default {
  'write-path-to-user': {
    hook: 'The news walks to your phone.',
    draw: ({q, chain}) => [chain([['write', 'info', 0, {z: 21}], ['view\nchanges', 'info', 0, {z: 21}], ['server\npushes', 'good', 1, {z: 21}], ['your\nscreen', 'info', 0, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'no more polling', 'good', {z: 21}))],
  },
  'read-as-join': {
    hook: 'Ask once, or stay and listen.',
    draw: (p) => p.rows([['one read', 'join once, then forget', 'good'], ['subscribe', 'join that goes on', 'good']], {m: 0}),
  },
  'twitter-reach': {
    hook: 'Everyone\'s friends, all over the place.',
    draw: ({q, chain}) => [chain([['who tweeted it?', 'info', 0, {z: 21}], ['their followers,\non many\npartitions', 'good', 1, {z: 21}], ['union, count', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
};

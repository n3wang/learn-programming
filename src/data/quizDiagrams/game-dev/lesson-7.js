import {box} from '../kit.js';

export default {
  'three-artefacts': {
    hook: 'Homework, a game, and how to work.',
    draw: ({q, chain}) => [chain([['the assignment', 'good', 1, {z: 21}], ['your card game', 'good', 1, {z: 21}], ['practice\nin design', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'keep-going-loop': {
    hook: 'Add, play, tune, write, again.',
    draw: ({q, chain}) => [chain([['add', 'info', 0, {z: 21}], ['playtest', 'good', 1, {z: 21}], ['balance', 'good', 1, {z: 21}], ['write\ndown', 'good', 1, {z: 21}], ['again', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'share-discord': {
    hook: 'Show it to the class.',
    draw: ({q, chain}) => [chain([['your game', 'info', 0, {z: 21}], ['Discord of\nthe course', 'good', 1, {z: 21}], ['feedback', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'browser-storage': {
    hook: 'The notes stay on this machine.',
    draw: ({rows, q}) => [rows([['this browser, this device', 'they are here', 'good', 'l'], ['another computer', 'not there', 'bad', '']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'export them to keep them', 'good', {z: 20}))],
  },
};

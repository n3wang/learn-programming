import {t, box, arrow, curve, dot, INK, BLUE, AMBER} from '../kit.js';

export default {
  'fast-two': {
    hook: 'The turtle walks 1, the hare jumps 2.',
    draw: (p) => p.rows([['slow', '1 step', 'info'], ['fast', '2 steps', 'good']], {z: 25}),
  },
  'meet-means-cycle': {
    hook: 'You meet again only on a round track.',
    draw: (p) => p.rows([['road with an end', 'fast reaches null', 'gray'], ['they meet', 'there is a cycle', 'good']], {m: 0, z: 22}),
  },
  'find-entry': {
    hook: 'One goes home, then both walk slowly.',
    draw: ({q}) => [box(20, 90, 90, 56, 'head', 'gray', {z: 19}), arrow(114, 118, 206, 118), t(160, 100, 'a', {b: 1, z: 21}), curve('M330 118A60 60 0 1 1 210 118A60 60 0 1 1 330 118', INK, {plain: 1}), dot(210, 118, BLUE, 11), t(236, 125, 'C', {b: 1, z: 20}), dot(312, 160, AMBER, 11), t(338, 178, 'G', {b: 1, z: 20}), q(380, 60, 240, 130, box(380, 60, 240, 130, 'slow back to head,\nboth +1:\nthey meet at C', 'good', {z: 20}))],
  },
  'floyd-memory': {
    hook: 'Two fingers, no notebook.',
    draw: (p) => p.rows([['remember all\nvisited nodes', 'O(n)', 'gray'], ['two pointers', 'O(1)', 'good']], {m: 0, z: 22}),
  },
};

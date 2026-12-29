import {t, box, line, dot, INK, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  'centroid': {
    hook: 'Take it out, and no piece is bigger than half.',
    draw: ({q}) => [t(320, 34, '9 nodes', {b: 1, z: 20}), ...[[120, 110], [120, 180], [200, 145], [520, 110], [520, 180], [440, 145], [320, 220], [380, 220]].map(([x, y]) => dot(x, y, BLUE, 13)), line(120, 110, 200, 145), line(120, 180, 200, 145), line(520, 110, 440, 145), line(520, 180, 440, 145), line(200, 145, 320, 130), line(440, 145, 320, 130), line(320, 130, 320, 220), line(320, 220, 380, 220), dot(320, 130, INK, 15), q(265, 60, 110, 95, dot(320, 130, GREEN, 18), t(320, 95, 'centroid', {b: 1, z: 19, c: GREEN})), q(20, 60, 75, 170, t(57, 150, '3', {b: 1, z: 30, c: GREEN})), q(550, 60, 75, 170, t(587, 150, '3', {b: 1, z: 30, c: GREEN})), q(405, 195, 90, 45, t(450, 228, '2', {b: 1, z: 30, c: GREEN}))],
  },
  'centroid-count': {
    hook: 'One heart, or two that touch.',
    draw: ({q}) => [t(160, 40, '3 nodes', {b: 1, z: 20}), t(480, 40, '4 nodes', {b: 1, z: 20}), line(60, 110, 260, 110), ...[60, 160, 260].map((x) => dot(x, 110, BLUE, 16)), line(360, 110, 600, 110), ...[360, 440, 520, 600].map((x) => dot(x, 110, BLUE, 16)), q(40, 150, 240, 70, box(40, 150, 240, 70, '1 centroid', 'good', {z: 22})), q(360, 150, 240, 70, box(360, 150, 240, 70, '2, side by side', 'good', {z: 22}))],
  },
  'centroid-depth': {
    hook: 'Half each time: log N floors.',
    draw: ({q, chain}) => [chain([['N', 'info', 0, {z: 21}], ['≤ N/2', 'good', 1, {z: 21}], ['≤ N/4', 'good', 1, {z: 21}], ['… 1', 'good', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'O(log N) levels', 'good', {z: 21}))],
  },
  'walk-heavy': {
    hook: 'Walk to the heavy side.',
    draw: ({rows}) => [t(320, 32, 'N = 10, half = 5', {b: 1, z: 19, w: 600}), rows([['child with size 2', 'no', 'gray'], ['child with size 7', 'go there: 7 > 5', 'good']], {heads: ['', ''], m: 0, z: 22})],
  },
  'path-through-centroid': {
    hook: 'Every road goes through some town center.',
    draw: ({q, chain}) => [chain([['any path', 'info', 0, {z: 21}], ['goes through\na centroid', 'good', 1, {z: 21}], ['counted once', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'different-children': {
    hook: 'Through the center: from one side to another side.',
    draw: ({q}) => [line(320, 60, 150, 170), line(320, 60, 490, 170), line(150, 170, 90, 215), line(150, 170, 210, 215), dot(320, 60, AMBER, 20), t(320, 67, 'c', {b: 1, z: 20, c: '#fff'}), ...[[150, 170], [90, 215], [210, 215], [490, 170]].map(([x, y]) => dot(x, y, BLUE, 14)), q(230, 95, 180, 110, t(320, 130, 'one end here,', {b: 1, z: 20, c: GREEN}), t(320, 160, 'one end there', {b: 1, z: 20, c: GREEN})), q(410, 20, 210, 60, box(410, 20, 210, 60, 'different children', 'good', {z: 20}))],
  },
  'centroid-total': {
    hook: 'N nodes on log N floors.',
    draw: ({q, chain}) => [chain([['N nodes', 'info', 0, {z: 21}], ['× levels: log N', 'gray', 0, {z: 21}], ['O(N log N)', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'count-before-merge': {
    hook: 'Ask first, then add yourself to the list.',
    draw: ({q, chain}) => [chain([['distances of\nthe child', 'info', 1, {z: 21}], ['count pairs\nwith older ones', 'good', 1, {z: 21}], ['then add\nthem', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
};

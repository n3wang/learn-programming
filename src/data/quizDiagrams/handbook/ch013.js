import {AMBER, BLUE, GRAY, GREEN, INK, RED, curve} from '../kit.js';
import {arrow, box, circle, dot, ground, label, line, path} from './common.js';

const wheel = (x, y, r) => [circle(x, y, r, '#eff6ff', INK, 5), dot(x, y, INK, 6), line(x - r, y, x + r, y, GRAY, {w: 2}), line(x, y - r, x, y + r, GRAY, {w: 2})];

export default {
  ferris: {
    hook: 'No line turns, paths are curves: curvilinear translation.',
    draw: ({back}) => [
      circle(210, 125, 90, 'none', GRAY, 4),
      [[210, 35], [300, 125], [210, 215], [120, 125]].map(([x, y]) => [dot(x, y, INK, 5), box(x - 24, y + 6, 48, 28, '', 'info')]).join(''),
      curve('M300 60A110 110 0 0 1 320 105', AMBER, {w: 4}),
      back(label(470, 110, 'every floor stays level', GREEN, 20), label(470, 140, 'no rotation', GRAY, 16)),
    ],
  },
  rolling: {
    hook: 'The contact point is momentarily at rest: the centre of rotation.',
    draw: ({back}) => [
      ground(150, 500, 214),
      wheel(300, 134, 80),
      arrow(300, 134, 390, 134, BLUE, {w: 5}),
      label(412, 134, 'v', BLUE, 22),
      back(dot(300, 214, RED, 12), label(196, 196, 'IC', RED, 24), arrow(300, 54, 460, 54, BLUE, {w: 5}), label(484, 54, '2v', BLUE, 22)),
    ],
  },
  dof: {
    hook: 'Three to place it, three to turn it.',
    draw: ({q, back}) => [
      box(250, 90, 100, 60, 'body', 'info'),
      back(
        arrow(360, 120, 450, 120, BLUE, {w: 5}),
        arrow(300, 80, 300, 16, BLUE, {w: 5}),
        arrow(240, 150, 170, 210, BLUE, {w: 5}),
        curve('M420 96A24 24 0 1 1 421 140', RED, {w: 4}),
        curve('M276 36A24 24 0 1 0 322 38', RED, {w: 4}),
        curve('M196 160A24 24 0 1 0 214 204', RED, {w: 4}),
      ),
      q(480, 180, 120, 56, box(480, 180, 120, 56, '3 + 3', 'good', {z: 24})),
    ],
  },
  balance: {
    hook: 'At rest they cancel; spinning they form a couple.',
    draw: ({back}) => [
      line(80, 125, 560, 125, GRAY, {w: 12}),
      box(70, 105, 20, 40, '', 'dark'),
      box(550, 105, 20, 40, '', 'dark'),
      line(200, 125, 200, 70, INK, {w: 5}),
      dot(200, 66, AMBER, 18),
      line(440, 125, 440, 180, INK, {w: 5}),
      dot(440, 184, AMBER, 18),
      back(arrow(200, 46, 200, 10, RED, {w: 6}), arrow(440, 204, 440, 240, RED, {w: 6}), label(320, 40, 'rotating couple', RED, 20)),
    ],
  },
  race: {
    hook: 'Mass near the rim soaks up energy: the hoop loses.',
    draw: ({back}) => [
      path('M40 60L560 220H40Z', '#f3f4f6', GRAY),
      circle(130, 56, 30, '#93c5fd', INK, 3),
      circle(230, 87, 29, 'none', AMBER, 9),
      label(130, 112, 'solid', BLUE, 17),
      label(248, 146, 'hoop', AMBER, 17),
      back(label(440, 90, 'v² = 2gh / (1 + k)', GREEN, 22), label(440, 122, 'k = ½ beats k = 1', GRAY, 17)),
    ],
  },
  top: {
    hook: 'The couple turns the spin axis sideways: precession.',
    draw: ({back}) => [
      ground(200, 440, 220),
      path('M320 220L350 120L440 90L400 160Z', '#dbeafe', BLUE),
      arrow(320, 220, 450, 60, INK, {w: 4}),
      label(470, 52, 'spin', INK, 18),
      arrow(385, 135, 385, 205, RED, {w: 5}),
      label(410, 196, 'W', RED, 20),
      back(curve('M260 90C300 40 370 30 420 46', GREEN, {w: 6}), label(210, 70, 'precession', GREEN, 20)),
    ],
  },
};

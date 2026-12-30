import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, axes, box, circle, dot, ground, label, line, path, plot} from './common.js';

const grains = (pts, rad, c) => pts.map(([x, y]) => dot(x, y, c, rad));
const tank = () => path('M200 30 V180 L320 215 L440 180 V30', '#eff6ff', INK, 4);

export default {
  hindered: {
    hook: 'They fall as a crowd.',
    draw: ({back}) => [
      tank(),
      ...grains([220, 250, 280, 310, 340, 370, 400, 420].flatMap((x, i) => [[x, 100 + (i % 2) * 8], [x + 10, 130], [x, 160 - (i % 2) * 6]]), 7, '#78350f'),
      arrow(480, 80, 480, 170, INK, {w: 6}),
      back(label(100, 100, 'concentration', GREEN, 26), label(100, 130, 'sets the speed', GREEN, 22)),
    ],
  },
  cyclone: {
    hook: 'Down the wall and out.',
    draw: ({back}) => [
      path('M250 40 H390 V90 L332 200 H308 L250 90 Z', '#f3f4f6', INK, 4),
      arrow(170, 60, 248, 60, BLUE, {w: 6}),
      arrow(320, 60, 320, 12, BLUE, {w: 4}),
      line(320, 202, 320, 222, AMBER, {w: 8}),
      back(label(440, 205, 'solids out below', AMBER, 26)),
    ],
  },
  bubble: {
    hook: 'Shy of water, fond of air.',
    draw: ({back}) => [
      `<rect x="150" y="40" width="340" height="175" fill="#dbeafe"/>`,
      circle(320, 140, 45, '#fff', BLUE, 4),
      ...grains([[283, 170], [320, 192], [357, 170]], 11, '#78350f'),
      arrow(420, 180, 420, 70, INK, {w: 6}),
      back(label(235, 75, 'hydrophobic', GREEN, 26)),
    ],
  },
  bed: {
    hook: 'Caught on the way through.',
    draw: ({back}) => [
      ...grains([0, 1, 2, 3].flatMap((row) => [0, 1, 2, 3, 4, 5].map((c) => [220 + c * 40 + (row % 2) * 20, 70 + row * 40])), 17, '#d6d3d1'),
      ...grains([[240, 90], [320, 130], [280, 170], [380, 95]], 5, RED),
      arrow(140, 40, 140, 200, BLUE, {w: 8}),
      back(label(540, 120, 'deep bed', GREEN, 28)),
    ],
  },
  cake: {
    hook: 'The pile becomes the filter.',
    draw: ({back}) => [
      `<rect x="180" y="170" width="280" height="18" fill="#9ca3af" stroke="${INK}" stroke-width="2"/>`,
      ...grains([0, 1, 2, 3].flatMap((row) => [...Array(12)].map((_, c) => [194 + c * 23, 158 - row * 17])), 9, '#a16207'),
      arrow(320, 25, 320, 80, BLUE, {w: 6}),
      arrow(320, 190, 320, 220, BLUE, {w: 6}),
      back(label(110, 130, 'cake', GREEN, 32)),
    ],
  },
  cross: {
    hook: 'Scour it clean.',
    draw: ({back}) => [
      `<rect x="120" y="150" width="400" height="18" fill="#9ca3af" stroke="${INK}" stroke-width="2"/>`,
      arrow(120, 90, 520, 90, BLUE, {w: 10}),
      ...grains([[180, 143], [260, 138], [400, 143]], 7, '#a16207'),
      arrow(320, 170, 320, 215, BLUE, {w: 4}),
      back(label(320, 45, 'shear sweeps the cake', GREEN, 28)),
    ],
  },
  slope: {
    hook: 'Rise per cubic metre.',
    draw: ({back}) => [
      axes(140, 25, 360, 170, 'V', 't/V'),
      line(140, 165, 470, 55, BLUE, {w: 6}),
      dot(140, 165, AMBER, 9),
      back(label(380, 140, 'slope Kc/2', GREEN, 28), label(80, 165, '1/q₀', AMBER, 26)),
    ],
  },
};

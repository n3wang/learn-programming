import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, axes, box, circle, dot, ground, label, line, path, plot} from './common.js';

const wall = (x = 320, w = 16) => `<rect x="${x - w / 2}" y="40" width="${w}" height="170" fill="#d1d5db" stroke="${INK}" stroke-width="2"/>`;
const dots = (pts, c) => pts.map(([x, y]) => dot(x, y, c, 9));

export default {
  dialysis: {
    hook: 'Crowded side to empty side.',
    draw: ({back}) => [
      wall(),
      ...dots([[180, 70], [230, 100], [170, 140], [240, 170], [200, 185], [260, 75]], AMBER),
      ...dots([[450, 120]], AMBER),
      arrow(270, 125, 390, 125, INK, {w: 6}),
      back(label(480, 60, 'concentration difference', GREEN, 26)),
    ],
  },
  limit: {
    hook: 'The slowest layer rules.',
    draw: ({back}) => [
      `<rect x="200" y="40" width="112" height="170" fill="#dbeafe"/>`,
      `<rect x="328" y="40" width="112" height="170" fill="#dcfce7"/>`,
      wall(),
      label(256, 70, 'still layer', BLUE, 20),
      label(384, 70, 'still layer', GREEN, 20),
      arrow(120, 130, 520, 130, AMBER, {w: 5}),
      back(label(320, 25, 'layers limit the flux', RED, 26)),
    ],
  },
  rejection: {
    hook: 'Push water, not salt.',
    draw: ({back}) => [
      wall(),
      ...dots([[170, 80], [230, 150], [190, 190], [260, 100]], AMBER),
      arrow(200, 120, 440, 120, BLUE, {w: 12}),
      arrow(260, 180, 380, 180, AMBER, {w: 3}),
      label(480, 100, 'water', BLUE, 24),
      label(440, 185, 'salt', AMBER, 22),
      back(label(480, 50, 'only water grows', GREEN, 26)),
    ],
  },
  stack: {
    hook: 'Ions march to the poles.',
    draw: ({back}) => [
      box(60, 50, 40, 160, '−', 'info'),
      box(540, 50, 40, 160, '+', 'bad'),
      ...[180, 270, 370, 460].map((x, i) => line(x, 45, x, 215, i % 2 ? AMBER : GREEN, {w: 6, dash: true})),
      arrow(320, 100, 230, 100, INK, {w: 4}),
      arrow(320, 160, 410, 160, INK, {w: 4}),
      back(label(320, 28, 'dilute feeds only', GREEN, 26)),
    ],
  },
  ds: {
    hook: 'Dissolve, then wander.',
    draw: ({back}) => [
      `<rect x="220" y="50" width="200" height="150" fill="#f3f4f6" stroke="${INK}" stroke-width="3"/>`,
      path('M140 120 L220 120 q30 -40 60 0 t60 0 t60 0 L500 120', 'none', BLUE, 5),
      dot(140, 120, AMBER, 12),
      dot(500, 120, AMBER, 12),
      back(label(220, 30, 'solubility', AMBER, 24), label(400, 30, 'diffusivity', BLUE, 24)),
    ],
  },
  fouling: {
    hook: 'Easy to open and scrub.',
    draw: ({back}) => [
      ...[60, 115, 170].map((y) => `<rect x="160" y="${y}" width="320" height="14" fill="#d1d5db" stroke="${INK}" stroke-width="2"/>`),
      ...[[200, 110], [250, 108], [330, 111], [400, 109], [220, 54], [380, 165]].map(([x, y]) => dot(x, y, '#78350f', 7)),
      back(label(320, 30, 'flat sheets, wide gaps', GREEN, 26)),
    ],
  },
  polar: {
    hook: 'Sweep the crowd away.',
    draw: ({back}) => [
      wall(470),
      path('M120 90 H340 C 420 90 440 170 462 185', 'none', BLUE, 5),
      label(180, 70, 'bulk concentration', BLUE, 22),
      label(380, 205, 'depleted', AMBER, 22),
      back(arrow(130, 140, 330, 140, GREEN, {w: 8}), label(230, 175, 'faster flow', GREEN, 26)),
    ],
  },
};

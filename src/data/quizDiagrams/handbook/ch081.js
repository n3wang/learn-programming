import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, axes, box, circle, dot, label, line, path} from './common.js';

const rect = (x, y, w, h, fill, stroke = INK) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}" stroke-width="3"/>`;

export default {
  voids: {
    hook: 'Half void: as much void as solid.',
    draw: ({back}) => [
      rect(230, 30, 180, 90, '#bae6fd'),
      rect(230, 120, 180, 90, '#d6b48a'),
      label(320, 82, 'voids', INK, 28),
      label(320, 172, 'solids', INK, 28),
      label(520, 125, 'n = 0.5, e = ?', AMBER, 28),
      back(label(120, 125, 'e = 1.0', GREEN, 36)),
    ],
  },
  effective: {
    hook: 'Total minus water.',
    draw: ({back}) => [
      box(40, 80, 160, 80, 'total 200', 'info'),
      label(235, 135, '−', INK, 44),
      box(275, 80, 160, 80, 'water 80', 'info'),
      label(480, 135, '= ?', AMBER, 40),
      back(label(320, 205, 'effective 120 kPa', GREEN, 32)),
    ],
  },
  instant: {
    hook: 'Water takes the first hit.',
    draw: ({back}) => [
      rect(200, 90, 240, 120, '#d6d3d1'),
      ...[240, 280, 320, 360, 400].map((x) => arrow(x, 30, x, 85, RED, {w: 5})),
      ...[[240, 130], [300, 165], [360, 125], [400, 175], [260, 185], [330, 110]].map(([a, b]) => circle(a, b, 15, '#d6b48a', INK, 2)),
      label(540, 60, 'who carries it?', INK, 26),
      back(label(100, 150, 'pore water', BLUE, 30)),
    ],
  },
  drainage: {
    hook: 'Half the path, quarter the time.',
    draw: ({back}) => [
      rect(70, 60, 180, 130, '#d6d3d1'),
      arrow(160, 180, 160, 68, BLUE, {w: 6}),
      label(160, 220, 'one face', INK, 24),
      rect(390, 60, 180, 130, '#d6d3d1'),
      arrow(480, 122, 480, 68, BLUE, {w: 6}),
      arrow(480, 128, 480, 182, BLUE, {w: 6}),
      label(480, 220, 'two faces', INK, 24),
      label(320, 40, 'how much faster?', AMBER, 26),
      back(label(320, 135, '4×', GREEN, 40)),
    ],
  },
  preload: {
    hook: 'Gentle slope until the old peak.',
    draw: ({back}) => [
      axes(150, 20, 340, 175, 'log stress', 'e'),
      path('M160 45 L330 70 L470 180', 'none', BLUE, 5),
      line(330, 70, 330, 195, AMBER, {w: 3, d: 1}),
      label(350, 215, 'p_c', AMBER, 22),
      label(560, 70, 'slope here?', INK, 26),
      back(label(245, 45, 'C_s', GREEN, 30), label(440, 110, 'C_c', GRAY, 30)),
    ],
  },
  flow: {
    hook: 'Finer soil, slower water.',
    draw: ({back}) => [
      ...[['gravel', 90, 26], ['coarse sand', 245, 17], ['silt', 400, 9], ['clay', 545, 4]].map(([name, x, rad]) => [
        ...[0, 1, 2].flatMap((i) => [0, 1, 2].map((j) => circle(x - 2 * rad + i * 2 * rad, 100 - 2 * rad + j * 2 * rad, rad, '#d6b48a', INK, 1))),
        label(x, 200, name, INK, 20),
      ]),
      back(label(545, 45, 'slowest', RED, 28)),
    ],
  },
  strength: {
    hook: 'Water pressure floats grains apart.',
    draw: ({back}) => [
      axes(150, 20, 340, 175, 'σ′', 's'),
      path('M150 195 L470 45', 'none', BLUE, 5),
      dot(380, 87, AMBER, 9),
      label(550, 90, 'u rises: ?', AMBER, 28),
      back(arrow(370, 92, 250, 148, RED, {w: 5}), dot(240, 153, RED, 9), label(320, 165, 'weaker', RED, 28)),
    ],
  },
};

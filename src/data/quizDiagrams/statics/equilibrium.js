import {AMBER, BLUE, GRAY, GREEN, INK, RED, arrow, box, curve, dot, line, t} from '../kit.js';

// Small drawing helpers for statics pictures.
const force = (x1, y1, x2, y2, c = RED, w = 5) => arrow(x1, y1, x2, y2, c, {w});
const dashed = (x1, y1, x2, y2, c = GRAY) => line(x1, y1, x2, y2, c, {w: 2, d: 1});
const label = (x, y, s, c = INK, z = 18, a = 'middle') => t(x, y, s, {c, z, b: 1, a});
const beam = (x1, x2, y) => box(x1, y, x2 - x1, 14, '', 'gray');
const pin = (x, y) => `<path d="M${x} ${y}l-16 26h32z" fill="#d1d5db" stroke="${INK}" stroke-width="2"/>` + dot(x, y, INK, 6);
const roller = (x, y) =>
  `<circle cx="${x}" cy="${y + 10}" r="10" fill="#d1d5db" stroke="${INK}" stroke-width="2"/>` + line(x - 22, y + 22, x + 22, y + 22, INK, {w: 3});
const wall = (x, y1, y2) =>
  line(x, y1, x, y2, INK, {w: 5}) +
  Array.from({length: Math.floor((y2 - y1) / 16)}, (_, i) => line(x - 14, y1 + i * 16 + 16, x, y1 + i * 16 + 2, INK, {w: 2})).join('');
/** A turning-moment arc around (x, y); ccw by default. */
const turn = (x, y, r, c = RED, ccw = true) =>
  ccw
    ? curve(`M${x + r} ${y}A${r} ${r} 0 1 0 ${x} ${y + r}`, c, {w: 4})
    : curve(`M${x - r} ${y}A${r} ${r} 0 1 1 ${x} ${y + r}`, c, {w: 4});

export default {
  // ---- forces
  'right-angle': {
    hook: '3-4-5: forces of 30 and 40 at right angles give 50.',
    draw: ({q}) => [
      force(150, 210, 330, 210, BLUE), label(240, 236, '30 N', BLUE),
      force(150, 210, 150, 30, GREEN), label(104, 120, '40 N', GREEN),
      dashed(330, 210, 330, 30), dashed(150, 30, 330, 30),
      force(150, 210, 328, 32),
      q(360, 80, 210, 70, box(360, 80, 210, 70, 'F_R = 50 N', 'good', {z: 26})),
    ],
  },
  component: {
    hook: 'Cos goes with the side that touches the angle.',
    draw: ({q}) => [
      force(100, 200, 395, 30), label(220, 92, 'F = 100 N', RED),
      force(100, 200, 395, 200, BLUE), dashed(395, 30, 395, 200),
      curve('M170 200A70 70 0 0 0 161 165', INK, {w: 2, plain: 1}), label(200, 190, '30°'),
      label(248, 232, 'F_x = ?', BLUE),
      q(430, 80, 190, 70, box(430, 80, 190, 70, '100 cos 30°\n= 86.6 N', 'good', {z: 20})),
    ],
  },
  'angle-max': {
    hook: 'Same direction: add. Opposite: subtract. In between: in between.',
    draw: ({q, back}) => [
      label(110, 40, 'θ = 0°'), force(30, 120, 110, 120, BLUE), force(110, 120, 200, 120, GREEN),
      label(320, 40, 'θ = 90°'), force(280, 150, 360, 150, BLUE), force(280, 150, 280, 70, GREEN), force(280, 150, 358, 72),
      label(530, 40, 'θ = 180°'), force(530, 120, 600, 120, BLUE), force(530, 120, 450, 120, GREEN),
      q(40, 175, 150, 50, box(40, 175, 150, 50, 'largest', 'good', {z: 20})),
      back(label(530, 205, 'smallest', RED)),
    ],
  },
  // ---- moments and couples
  perpendicular: {
    hook: 'M = F × perpendicular distance, not the bar length.',
    draw: ({q, back}) => [
      box(100, 94, 330, 12, '', 'gray'), dot(100, 100, INK, 10), label(72, 106, 'O'),
      force(430, 100, 543, 35), label(556, 42, '200 N', RED, 18, 'start'),
      dashed(170, 250, 430, 100), label(265, 84, '3 m'),
      curve('M490 100A60 60 0 0 0 482 70', INK, {w: 2, plain: 1}), label(510, 90, '30°', INK, 16),
      back(line(100, 100, 182, 242, AMBER, {w: 4}), label(112, 190, 'd', AMBER, 22)),
      q(330, 150, 280, 80, box(330, 150, 280, 80, 'd = 3 sin 30° = 1.5 m\nM = 300 N·m', 'good', {z: 19})),
    ],
  },
  transmissibility: {
    hook: 'Slide along the line: same effect. Step off the line: new moment.',
    draw: ({q, back}) => [
      box(120, 40, 400, 170, '', 'gray'),
      dashed(230, 20, 230, 240),
      dot(230, 80, INK, 7), label(212, 86, 'A'), dot(230, 175, INK, 7), label(212, 181, 'B'),
      force(230, 20, 230, 74), label(252, 34, 'F', RED),
      force(440, 20, 440, 100), label(462, 34, 'F', RED), dot(440, 106, INK, 7), label(462, 112, 'C'),
      q(260, 130, 160, 56, box(260, 130, 160, 56, 'A → B:\nnothing changes', 'good', {z: 15})),
      back(dashed(232, 106, 438, 106, AMBER), label(335, 98, 'd', AMBER)),
    ],
  },
  couple: {
    hook: 'A couple has the same moment about every point: F × d.',
    draw: ({q}) => [
      beam(170, 330, 118),
      force(180, 120, 180, 40, BLUE), label(146, 60, '50 N', BLUE),
      force(320, 130, 320, 210, BLUE), label(356, 196, '50 N', BLUE),
      dashed(180, 225, 320, 225, AMBER), label(250, 244, '0.4 m', AMBER, 16),
      dot(580, 125, INK, 9), label(580, 100, 'P, 10 m away', INK, 16),
      q(390, 140, 230, 60, box(390, 140, 230, 60, 'still 50 × 0.4 = 20 N·m', 'good', {z: 17})),
    ],
  },
  'right-hand': {
    hook: 'Fingers from r to F: the thumb is the moment. r along x, F along y: z.',
    draw: ({q}) => [
      force(150, 200, 400, 200, BLUE, 4), label(420, 206, 'x: r', BLUE, 18, 'start'),
      force(150, 200, 150, 40, GREEN, 4), label(150, 28, 'y: F', GREEN),
      dot(150, 200, INK, 8), label(128, 220, 'O'),
      label(70, 130, 'z points\nat you', GRAY, 14),
      q(300, 60, 290, 90, turn(360, 105, 34), label(510, 100, 'M points out', RED, 18), label(510, 126, 'of the page (+z)', RED, 18)),
    ],
  },
  // ---- systems and distributed loads
  'move-force': {
    hook: 'Move a force off its line and pay for it with a couple F·d.',
    draw: ({q}) => [
      label(150, 30, 'before'), beam(50, 260, 150), force(230, 60, 230, 146), label(250, 80, 'F', RED),
      dot(80, 157, INK, 7), label(80, 195, 'O'), dashed(82, 205, 230, 205, AMBER), label(155, 228, 'd', AMBER),
      arrow(285, 130, 345, 130, INK, {w: 4}),
      label(480, 30, 'after: F moved to O'), beam(390, 600, 150), force(420, 60, 420, 146), label(440, 80, 'F', RED), dot(420, 157, INK, 7),
      q(465, 66, 150, 78, turn(500, 108, 28, AMBER, false), label(575, 113, '+ F·d', AMBER, 22)),
    ],
  },
  wrench: {
    hook: 'Wrench: a push and a twist along the same line, like a screwdriver.',
    draw: ({q}) => [
      label(130, 30, 'any system'), box(50, 60, 160, 150, '', 'gray'),
      force(90, 110, 70, 50, RED, 4), force(160, 90, 215, 55, RED, 4), force(110, 180, 40, 215, RED, 4), turn(150, 165, 18, AMBER),
      arrow(235, 135, 320, 135, INK, {w: 4}),
      q(360, 30, 240, 200, line(480, 210, 480, 40, GRAY, {w: 2, d: 1}), force(480, 200, 480, 50), turn(480, 130, 34, AMBER), label(540, 70, 'F_R', RED), label(546, 135, 'M along F_R', AMBER, 16)),
    ],
  },
  'uniform-load': {
    hook: 'Uniform load: area of a rectangle, in the middle.',
    draw: ({q}) => [
      line(120, 90, 520, 90, BLUE, {w: 3}),
      Array.from({length: 11}, (_, i) => force(120 + i * 40, 90, 120 + i * 40, 154, BLUE, 3)),
      beam(120, 520, 156), label(320, 76, '400 N/m', BLUE), label(320, 196, '4 m'),
      q(200, 5, 240, 50, box(200, 5, 240, 50, '1600 N at 2 m', 'good', {z: 22})),
      q(215, 205, 210, 40, box(215, 205, 210, 40, 'area = 400 × 4', 'info', {z: 17})),
    ],
  },
  'triangle-load': {
    hook: 'Triangle: half the rectangle, one third from the tall end.',
    draw: ({q, back}) => [
      line(120, 60, 520, 160, BLUE, {w: 3}),
      Array.from({length: 9}, (_, i) => force(120 + i * 44, 60 + i * 11, 120 + i * 44, 162, BLUE, 3)),
      beam(120, 530, 164), label(96, 62, '400 N/m', BLUE, 18, 'end'), label(320, 200, '3 m'),
      label(120, 200, 'B'),
      q(350, 20, 240, 60, box(350, 20, 240, 60, '600 N, 1 m from B', 'good', {z: 20})),
      back(force(253, 30, 253, 160)),
    ],
  },
  // ---- equilibrium
  'solve-order': {
    hook: 'Choose, isolate, dimension, write, solve and check the signs.',
    draw: (p) =>
      p.steps([
        ['Choose the body\nand the axes', 'search'],
        ['Draw its free-body\ndiagram', 'edit'],
        ['Add the needed\ndimensions', 'tag'],
        ['Write ΣF = 0\nand ΣM = 0', 'list'],
        ['Solve, then\ncheck signs', 'check'],
      ]),
  },
  'moment-point': {
    hook: 'Take moments where the most unknowns pass through.',
    draw: ({q}) => [
      beam(100, 480, 130), pin(100, 144), roller(480, 144),
      force(30, 138, 96, 138, GREEN), label(45, 118, 'A_x', GREEN), force(100, 232, 100, 170, GREEN), label(132, 225, 'A_y', GREEN),
      force(480, 232, 480, 170, GREEN), label(512, 225, 'N_B', GREEN), force(300, 50, 260, 126), label(328, 56, '500 N', RED),
      label(100, 110, 'A'), label(480, 110, 'B'),
      q(380, 20, 240, 60, box(380, 20, 240, 60, 'ΣM_A: only N_B unknown', 'good', {z: 17})),
    ],
  },
  'coplanar-count': {
    hook: 'Flat problem: two force directions and one rotation.',
    draw: ({q}) => [
      force(80, 180, 230, 180, BLUE), label(155, 210, 'x', BLUE), force(80, 180, 80, 40, GREEN), label(58, 100, 'y', GREEN),
      turn(80, 180, 46, AMBER),
      q(300, 30, 300, 190, box(330, 40, 240, 48, 'ΣF_x = 0', 'info', {z: 22}), box(330, 102, 240, 48, 'ΣF_y = 0', 'good', {z: 22}), box(330, 164, 240, 48, 'ΣM_O = 0', 'warn', {z: 22})),
    ],
  },
  'beam-share': {
    hook: 'The load sits closer to A, so A carries more: 4/6 of it.',
    draw: ({q}) => [
      beam(100, 540, 110), pin(100, 124), roller(540, 124),
      force(247, 30, 247, 106), label(247, 22, '300 N', RED),
      dashed(100, 180, 247, 180, AMBER), label(173, 204, '2 m', AMBER), dashed(100, 222, 540, 222), label(320, 244, '6 m', GRAY),
      label(70, 100, 'A'), label(570, 100, 'B'),
      q(330, 14, 240, 56, box(330, 14, 240, 56, 'A_y = 200 N, B_y = 100 N', 'good', {z: 18})),
    ],
  },
  // ---- supports and friction
  'roller-reaction': {
    hook: 'A roller only stops you sinking: one force, normal to the surface.',
    draw: ({q}) => [
      beam(120, 340, 90), roller(280, 104), line(180, 128, 400, 128, INK, {w: 3}),
      force(150, 50, 215, 50, GRAY, 3), label(182, 36, 'free to roll', GRAY, 15),
      q(390, 40, 220, 180, force(280, 215, 280, 148, GREEN), label(500, 90, 'one force,', GREEN, 20), label(500, 118, 'perpendicular to', GREEN, 20), label(500, 146, 'the surface', GREEN, 20)),
    ],
  },
  'fixed-reaction': {
    hook: 'Fixed: blocks x, blocks y, blocks turning. So Ax, Ay, MA.',
    draw: ({q}) => [
      wall(140, 50, 210), beam(140, 420, 123), force(400, 40, 400, 119), label(420, 56, 'F', RED),
      q(440, 130, 180, 100, box(440, 130, 180, 100, 'A_x, A_y\nand M_A', 'good', {z: 24})),
      q(20, 20, 100, 210, force(30, 130, 132, 130, GREEN), force(155, 215, 155, 145, GREEN), turn(140, 130, 46, GREEN)),
    ],
  },
  'friction-below': {
    hook: 'F ≤ μN is a ceiling. Below it friction only matches the push.',
    draw: ({q}) => [
      line(60, 190, 580, 190, INK, {w: 4}), box(230, 110, 150, 80, '100 N block', 'gray', {z: 18}),
      force(120, 150, 226, 150), label(130, 130, 'push 30 N', RED),
      label(320, 40, 'μ_s = 0.4, so the ceiling is 40 N'),
      q(390, 130, 220, 56, force(496, 172, 390, 172, AMBER), label(505, 152, 'friction 30 N', AMBER, 18)),
    ],
  },
  'friction-graph': {
    hook: 'Static climbs with the push, then drops to kinetic once it slides.',
    draw: ({q, back}) => [
      force(90, 210, 590, 210, INK, 3), force(90, 210, 90, 20, INK, 3),
      label(520, 238, 'push', INK, 16), label(60, 40, 'F', INK, 18),
      line(90, 210, 300, 60, BLUE, {w: 5}), dot(300, 60, RED, 8), label(300, 40, 'slip impends: μ_s N', RED, 16),
      q(305, 60, 260, 110, line(300, 60, 320, 100, BLUE, {w: 5}), line(320, 100, 560, 100, BLUE, {w: 5}), label(440, 128, 'sliding: μ_k N', BLUE, 18)),
      back(dashed(90, 100, 320, 100, AMBER)),
    ],
  },
  // ---- constraints and internal loads
  indeterminate: {
    hook: 'More unknowns than equations: statically indeterminate.',
    draw: ({q}) => [
      wall(120, 60, 190), beam(120, 500, 118), roller(486, 132), force(320, 40, 320, 114), label(340, 56, 'F', RED),
      label(230, 225, 'fixed: 3 unknowns', GRAY, 16), label(490, 200, 'roller: 1', GRAY, 16),
      q(390, 20, 230, 60, box(390, 20, 230, 60, '4 unknowns > 3 equations', 'warn', {z: 16})),
    ],
  },
  'parallel-reactions': {
    hook: 'All reactions parallel: nothing stops a sideways push.',
    draw: ({q}) => [
      beam(80, 560, 100), roller(110, 114), roller(320, 114), roller(530, 114),
      force(110, 200, 110, 140, GREEN), force(320, 200, 320, 140, GREEN), force(530, 200, 530, 140, GREEN),
      force(10, 107, 76, 107), label(40, 82, 'P', RED),
      q(170, 20, 300, 56, box(170, 20, 300, 56, 'ΣF_x ≠ 0: it rolls away', 'bad', {z: 19})),
    ],
  },
  'cut-section': {
    hook: 'A flat cut carries three things: Normal, Shear, Moment.',
    draw: ({q}) => [
      box(60, 90, 260, 70, '', 'gray'), force(100, 30, 130, 86, BLUE, 4), force(120, 225, 160, 164, BLUE, 4),
      line(320, 50, 320, 200, INK, {w: 3, d: 1}), label(320, 36, 'cut', GRAY, 15),
      q(340, 40, 270, 180, force(326, 125, 450, 125, RED), label(478, 131, 'N', RED, 22), force(340, 180, 340, 70, GREEN), label(362, 74, 'V', GREEN, 22), turn(400, 125, 40, AMBER), label(455, 190, 'M', AMBER, 22)),
    ],
  },
};

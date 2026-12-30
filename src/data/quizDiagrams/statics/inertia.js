import {AMBER, BLUE, GRAY, GREEN, INK, RED, arrow, box, curve, dot, line, t} from '../kit.js';

// Pictures for the moment-of-inertia questions of the statics chapter 3 lesson.
const label = (x, y, s, c = INK, z = 18, a = 'middle') => t(x, y, s, {c, z, b: 1, a});
const dashed = (x1, y1, x2, y2, c = GRAY) => line(x1, y1, x2, y2, c, {w: 2, d: 1});
const circle = (x, y, r, fill = 'none', stroke = BLUE, w = 3) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
const rect = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#dbeafe" stroke="${BLUE}" stroke-width="3"/>`;
const blob = (d) => `<path d="${d}" fill="#dbeafe" stroke="${BLUE}" stroke-width="3"/>`;

export default {
  'second-moment': {
    hook: 'Area × distance²: the unit is length to the fourth.',
    draw: ({q}) => [
      dashed(80, 210, 440, 210, INK),
      label(460, 216, 'x', INK, 18),
      blob('M150 60C230 20 360 50 350 110S230 180 170 150S100 90 150 60Z'),
      box(268, 76, 26, 26, '', 'warn'),
      label(322, 82, 'dA', AMBER),
      arrow(281, 204, 281, 108, INK, {w: 2}),
      label(296, 192, 'y'),
      q(430, 70, 180, 90, box(430, 70, 180, 90, 'y² dA\n→ m⁴', 'good', {z: 24})),
    ],
  },
  'product-sign': {
    hook: 'x y can be negative; x² and y² cannot.',
    draw: ({q, back}) => [
      arrow(120, 125, 520, 125, INK, {w: 2}),
      arrow(320, 240, 320, 14, INK, {w: 2}),
      label(540, 131, 'x'),
      label(336, 26, 'y'),
      q(400, 40, 90, 60, box(400, 40, 90, 60, 'xy > 0', 'good', {z: 20})),
      q(150, 40, 90, 60, box(150, 40, 90, 60, 'xy < 0', 'bad', {z: 20})),
      q(150, 150, 90, 60, box(150, 150, 90, 60, 'xy > 0', 'good', {z: 20})),
      q(400, 150, 90, 60, box(400, 150, 90, 60, 'xy < 0', 'bad', {z: 20})),
      back(label(590, 210, 'can cancel', GRAY, 15)),
    ],
  },
  polar: {
    hook: 'r² = x² + y², so Iz = Ix + Iy.',
    draw: ({q}) => [
      arrow(120, 210, 420, 210, INK, {w: 2}),
      arrow(120, 210, 120, 20, INK, {w: 2}),
      label(100, 230, 'O'),
      line(120, 210, 300, 80, RED, {w: 3}),
      box(288, 66, 24, 24, '', 'warn'),
      dashed(300, 80, 300, 210),
      dashed(120, 80, 300, 80),
      label(200, 72, 'x'),
      label(314, 150, 'y'),
      label(196, 138, 'r', RED, 22),
      q(400, 80, 210, 60, box(400, 80, 210, 60, 'Iz = Ix + Iy', 'good', {z: 24})),
    ],
  },
  'height-cubed': {
    hook: 'Height is cubed: twice as deep is eight times as stiff.',
    draw: ({q}) => [
      rect(90, 115, 90, 50),
      dashed(60, 140, 210, 140, RED),
      label(135, 195, 'height h'),
      label(135, 222, 'I', BLUE, 22),
      rect(330, 90, 90, 100),
      dashed(300, 140, 450, 140, RED),
      label(375, 216, 'height 2h'),
      q(470, 110, 130, 60, box(470, 110, 130, 60, '8 I', 'good', {z: 28})),
    ],
  },
  'radius-gyration': {
    hook: 'k: where you could put all the area and keep the same I.',
    draw: ({q, back}) => [
      dashed(40, 200, 600, 200, INK),
      blob('M90 60C150 30 220 60 210 110S130 170 90 140S50 80 90 60Z'),
      label(140, 105, 'A', BLUE, 24),
      label(300, 110, '≡', INK, 40),
      q(
        370, 36, 225, 164,
        rect(380, 70, 200, 18),
        label(480, 55, 'all of A', BLUE, 16),
        arrow(560, 145, 560, 92, AMBER, {w: 2}),
        arrow(560, 145, 560, 196, AMBER, {w: 2}),
        label(530, 151, 'k', AMBER, 26),
      ),
      back(label(200, 236, 'I = k² A', GRAY, 18)),
    ],
  },
  'parallel-axis': {
    hook: 'Start from the centroidal axis, then add A d².',
    draw: ({q}) => [
      rect(200, 40, 200, 90),
      dot(300, 85, INK, 7),
      dashed(130, 85, 470, 85, INK),
      label(500, 90, 'centroid', INK, 16),
      line(130, 200, 470, 200, RED, {w: 3}),
      label(498, 206, 'new', RED, 16),
      arrow(160, 142, 160, 90, AMBER, {w: 2}),
      arrow(160, 142, 160, 196, AMBER, {w: 2}),
      label(140, 148, 'd', AMBER, 22),
      q(190, 140, 230, 48, box(190, 140, 230, 48, 'I = Ī + A d²', 'good', {z: 22})),
    ],
  },
  'i-beam': {
    hook: 'Put material far from the neutral axis.',
    draw: ({q}) => [
      rect(70, 80, 100, 90),
      dashed(40, 125, 200, 125, RED),
      label(120, 215, 'solid square'),
      rect(360, 30, 120, 22),
      rect(408, 52, 24, 146),
      rect(360, 198, 120, 22),
      dashed(320, 125, 520, 125, RED),
      label(420, 244, 'same area, I-shaped', INK, 16),
      q(190, 40, 150, 60, box(190, 40, 150, 60, 'much larger I', 'good', {z: 18})),
      curve('M344 70Q356 40 358 42', GREEN, {w: 3}),
    ],
  },
  principal: {
    hook: 'Principal axes: the product of inertia is zero there.',
    draw: ({q}) => [
      blob('M170 190C140 150 260 70 350 50S470 60 440 100S300 190 230 210S190 215 170 190Z'),
      dashed(130, 224, 490, 40, RED),
      dashed(250, 40, 370, 222, RED),
      label(520, 44, 'axis 1', RED, 16),
      label(240, 36, 'axis 2', RED, 16),
      q(440, 150, 170, 70, box(440, 150, 170, 70, 'Ixy = 0\nI max, I min', 'good', {z: 18})),
    ],
  },
  'sum-invariant': {
    hook: 'Rotating the axes moves I between x and y; the sum stays.',
    draw: ({q}) => [
      arrow(60, 190, 220, 190, INK, {w: 2}),
      arrow(60, 190, 60, 50, INK, {w: 2}),
      label(140, 222, 'x, y axes'),
      label(300, 130, 'rotate', AMBER),
      curve('M268 150Q300 180 334 150', AMBER),
      arrow(400, 190, 545, 122, INK, {w: 2}),
      arrow(400, 190, 332, 62, INK, {w: 2}),
      q(440, 170, 180, 58, box(440, 170, 180, 58, 'same sum', 'good', {z: 22})),
    ],
  },
  'hoop-disk': {
    hook: 'Same mass, further out: the hoop is harder to spin.',
    draw: ({q}) => [
      circle(160, 110, 72, 'none', BLUE, 14),
      dot(160, 110, INK, 6),
      label(160, 222, 'thin hoop'),
      circle(440, 110, 79, '#dbeafe'),
      dot(440, 110, INK, 6),
      label(440, 222, 'solid disc'),
      q(250, 40, 100, 56, box(250, 40, 100, 56, 'm r²', 'good', {z: 22})),
      q(530, 40, 90, 56, box(530, 40, 90, 56, '½ m r²', 'info', {z: 20})),
    ],
  },
  'rod-end': {
    hook: 'Rod: 1/12 about the middle, 1/3 about an end: four times more.',
    draw: ({q}) => [
      box(70, 70, 200, 18, '', 'info'),
      dashed(170, 30, 170, 130, RED),
      label(170, 160, 'centre'),
      box(370, 70, 200, 18, '', 'info'),
      dashed(370, 30, 370, 130, RED),
      label(470, 160, 'end'),
      q(100, 180, 140, 56, box(100, 180, 140, 56, 'm l²/12', 'info', {z: 20})),
      q(400, 180, 140, 56, box(400, 180, 140, 56, 'm l²/3', 'good', {z: 20})),
    ],
  },
  'through-mass-centre': {
    hook: 'Transfer only to or from the axis through the mass centre.',
    draw: ({q, back}) => [
      blob('M200 60C280 20 440 60 420 130S300 200 230 180S150 90 200 60Z'),
      dot(300, 112, INK, 7),
      label(318, 108, 'G'),
      dashed(300, 20, 300, 230, INK),
      line(520, 20, 520, 230, RED, {w: 3}),
      arrow(410, 216, 304, 216, AMBER, {w: 2}),
      arrow(410, 216, 516, 216, AMBER, {w: 2}),
      label(410, 206, 'd', AMBER, 22),
      q(30, 90, 130, 60, box(30, 90, 130, 60, 'I = Ī + md²', 'good', {z: 18})),
      back(label(95, 180, 'Ī is about G', GRAY, 15)),
    ],
  },
  'flat-plate': {
    hook: 'Thin flat plate only: Izz = Ixx + Iyy.',
    draw: ({q}) => [
      `<path d="M160 170L300 90L500 130L360 210Z" fill="#dbeafe" stroke="${BLUE}" stroke-width="3"/>`,
      arrow(330, 150, 330, 30, INK, {w: 3}),
      arrow(330, 150, 520, 185, INK, {w: 3}),
      arrow(330, 150, 200, 222, INK, {w: 3}),
      label(350, 40, 'z'),
      label(540, 196, 'x'),
      label(184, 236, 'y'),
      q(400, 40, 210, 60, box(400, 40, 210, 60, 'Izz = Ixx + Iyy', 'good', {z: 20})),
    ],
  },
};

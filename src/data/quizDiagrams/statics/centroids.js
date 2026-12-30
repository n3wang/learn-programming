import {AMBER, BLUE, GRAY, GREEN, INK, RED, arrow, box, curve, dot, line, t} from '../kit.js';

// Pictures for the centroid questions of the statics chapter 2 lesson.
const label = (x, y, s, c = INK, z = 18, a = 'middle') => t(x, y, s, {c, z, b: 1, a});
const dashed = (x1, y1, x2, y2, c = GRAY) => line(x1, y1, x2, y2, c, {w: 2, d: 1});
const beam = (x1, x2, y) => box(x1, y, x2 - x1, 14, '', 'gray');
const shape = (d, fill = '#dbeafe', stroke = BLUE) => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="3"/>`;
const circle = (x, y, r, fill = '#ffffff', stroke = BLUE) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="3"/>`;
/** The quartered disc used to mark a centroid. */
const cg = (x, y, r = 10) =>
  circle(x, y, r, '#ffffff', INK) +
  `<path d="M${x} ${y}L${x} ${y - r}A${r} ${r} 0 0 1 ${x + r} ${y}ZM${x} ${y}L${x} ${y + r}A${r} ${r} 0 0 1 ${x - r} ${y}Z" fill="${INK}"/>`;
/** Downward load arrows from the outline y = top(x) to the beam. */
const load = (x1, x2, base, top) =>
  Array.from({length: Math.floor((x2 - x1) / 36) + 1}, (_, i) => x1 + i * 36)
    .filter((x) => base - top(x) > 14)
    .map((x) => arrow(x, top(x), x, base, BLUE, {w: 2}))
    .join('');

export default {
  'load-centroid': {
    hook: 'One force, the size of the area, through the centroid of the area.',
    draw: ({q}) => [
      shape('M90 170L90 120C160 40 240 90 300 80C380 66 440 150 520 140L520 170Z'),
      beam(70, 540, 170),
      q(320, 14, 230, 56, box(320, 14, 230, 56, 'acts through C', 'good', {z: 20})),
      q(252, 12, 56, 132, arrow(290, 24, 290, 116, RED, {w: 6}), cg(290, 128), label(270, 44, 'R', RED, 22)),
      label(305, 224, 'R = area under p(x)', INK, 18),
    ],
  },
  'triangular-load': {
    hook: 'Triangle load: half of w times L, two thirds along from the thin end.',
    draw: ({q}) => [
      shape('M90 170L500 60L500 170Z'),
      load(126, 500, 170, (x) => 170 - ((x - 90) * 110) / 410),
      beam(80, 510, 170),
      label(90, 212, '0'),
      label(530, 70, 'w', BLUE, 22),
      dashed(90, 232, 500, 232),
      label(300, 246, 'L', GRAY, 16),
      q(130, 20, 250, 62, box(130, 20, 250, 62, 'R = wL/2\nat 2L/3', 'good', {z: 20})),
    ],
  },
  'triangle-third': {
    hook: 'A triangle’s centroid sits one third of the height above its base.',
    draw: ({q}) => [
      shape('M160 220L320 30L480 220Z'),
      dashed(320, 157, 560, 157),
      cg(320, 157),
      arrow(520, 188, 520, 162, INK, {w: 2}),
      arrow(520, 188, 520, 218, INK, {w: 2}),
      line(100, 220, 560, 220, INK, {w: 2}),
      arrow(120, 125, 120, 34, INK, {w: 2}),
      arrow(120, 125, 120, 216, INK, {w: 2}),
      label(100, 130, 'h'),
      q(524, 164, 80, 50, box(524, 164, 80, 50, 'h/3', 'good', {z: 24})),
    ],
  },
  'three-centres': {
    hook: 'Uniform body + uniform gravity: centroid, mass centre and CG coincide.',
    draw: ({q, back}) => [
      label(150, 34, 'same material'),
      box(60, 60, 180, 110, '', 'info'),
      cg(150, 115),
      label(150, 205, 'one point', GREEN),
      label(470, 34, 'half steel, half foam'),
      box(380, 60, 90, 110, '', 'dark'),
      box(470, 60, 90, 110, '', 'plain'),
      dot(470, 115, AMBER, 7),
      label(490, 120, 'C', AMBER, 18, 'start'),
      q(360, 185, 220, 50, box(360, 185, 220, 50, 'mass centre ≠ C', 'bad', {z: 18})),
      back(dot(440, 115, RED, 7)),
    ],
  },
  'hole-negative': {
    hook: 'A hole is a part with negative area.',
    draw: ({q}) => [
      box(60, 50, 240, 150, '', 'info'),
      circle(230, 125, 42),
      label(120, 130, 'plate', BLUE, 18),
      label(230, 132, 'hole', INK, 16),
      q(350, 60, 240, 60, box(350, 60, 240, 60, 'plate: +A', 'good', {z: 22})),
      q(350, 135, 240, 60, box(350, 135, 240, 60, 'hole: −A', 'bad', {z: 22})),
    ],
  },
  'two-axes': {
    hook: 'The centroid lies on every axis of symmetry.',
    draw: ({q}) => [
      shape('M230 50H410V90H340V170H410V210H230V170H300V90H230Z'),
      dashed(320, 20, 320, 240, RED),
      dashed(180, 130, 460, 130, RED),
      q(306, 116, 28, 28, cg(320, 130)),
      label(150, 135, 'two axes', RED),
    ],
  },
  'outside-material': {
    hook: 'A centroid is a point of the shape’s geometry; it need not touch the material.',
    draw: ({q, back}) => [
      shape('M220 30H260V180H420V220H220Z'),
      q(350, 40, 250, 60, box(350, 40, 250, 60, 'can be in empty space', 'good', {z: 18})),
      back(cg(286, 154), curve('M380 104Q350 150 300 154', AMBER, {w: 3})),
    ],
  },
  'pappus-surface': {
    hook: 'Surface = angle × centroid’s radius × curve length.',
    draw: ({q, back}) => [
      arrow(150, 230, 150, 20, INK, {w: 2}),
      label(132, 32, 'y'),
      curve('M330 60Q260 130 340 200', BLUE, {w: 5, plain: 1}),
      label(362, 66, 'length l', BLUE, 18, 'start'),
      dot(300, 130, AMBER, 7),
      arrow(150, 130, 292, 130, AMBER, {w: 2}),
      label(222, 120, 'x̄', AMBER, 20),
      curve('M118 205A40 14 0 1 0 184 204', RED, {w: 3}),
      label(90, 214, 'φ', RED, 22),
      q(410, 100, 200, 60, box(410, 100, 200, 60, 'S = φ x̄ l', 'good', {z: 24})),
      back(label(510, 190, 'full turn: φ = 2π', GRAY, 16)),
    ],
  },
  torus: {
    hook: 'Volume of a ring = area of the section × distance its centroid travels.',
    draw: ({q}) => [
      dashed(320, 20, 320, 230),
      circle(170, 110, 46, '#dbeafe'),
      circle(470, 110, 46, '#dbeafe'),
      dot(170, 110, INK, 5),
      dot(470, 110, INK, 5),
      label(186, 98, 'a', INK, 18),
      line(170, 110, 204, 79, INK, {w: 2}),
      arrow(320, 180, 466, 180, INK, {w: 2}),
      label(395, 204, 'R'),
      q(30, 180, 250, 58, box(30, 180, 250, 58, 'V = 2πR · πa²', 'good', {z: 22})),
    ],
  },
  'arc-centroid': {
    hook: 'Run Pappus backwards: a known sphere area gives the arc’s centroid.',
    draw: ({q, back}) => [
      arrow(160, 236, 160, 14, INK, {w: 2}),
      curve('M160 40A90 90 0 0 1 160 220', BLUE, {w: 5, plain: 1}),
      dot(217, 130, AMBER, 8),
      arrow(160, 130, 208, 130, AMBER, {w: 2}),
      line(160, 130, 224, 66, GRAY, {w: 2, d: 1}),
      label(204, 92, 'r', GRAY),
      q(188, 140, 90, 48, box(188, 140, 90, 48, '2r/π', 'good', {z: 22})),
      label(450, 80, 'spin the arc → sphere'),
      back(label(450, 130, '4πr² = 2π x̄ · πr', GREEN, 22)),
    ],
  },
  'frustum-subtract': {
    hook: 'Frustum = big cone minus small cone.',
    draw: ({q}) => [
      shape('M100 40L40 210H160Z'),
      label(100, 232, 'big cone', BLUE, 16),
      label(208, 140, '−', RED, 44),
      shape('M290 40L260 125H320Z', '#fee2e2', RED),
      label(290, 160, 'small cone', RED, 16),
      label(370, 140, '=', INK, 44),
      q(420, 110, 190, 110, box(420, 110, 190, 110, '', 'good'), shape('M485 125H545L575 210H455Z')),
    ],
  },
};

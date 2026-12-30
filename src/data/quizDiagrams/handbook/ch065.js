import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, axes, box, circle, dot, ground, label, line, path, plot} from './common.js';

export default {
  phases: {
    hook: 'Skip the puddle.',
    draw: ({back}) => [
      box(80, 140, 150, 70, 'solid', 'plain'),
      box(410, 140, 150, 70, 'vapour', 'info'),
      box(245, 20, 150, 60, 'liquid', 'gray'),
      arrow(408, 175, 234, 175, AMBER, {w: 8}),
      back(label(320, 130, 'no liquid step', GREEN, 28)),
    ],
  },
  holes: {
    hook: 'One at a time.',
    draw: ({back}) => [
      ...[30, 90, 150, 210].map((y) => `<rect x="305" y="${y - 10}" width="30" height="42" fill="#9ca3af" stroke="${INK}" stroke-width="2"/>`),
      ...[[140, 60], [200, 120], [120, 180], [240, 190]].map(([x, y]) => dot(x, y, BLUE, 9)),
      arrow(250, 135, 400, 135, BLUE, {w: 4}),
      back(label(480, 60, 'tiny holes', GREEN, 26), label(480, 90, 'no collisions inside', GREEN, 20)),
    ],
  },
  rotor: {
    hook: 'To the fourth.',
    draw: ({back}) => [
      `<rect x="270" y="30" width="100" height="175" rx="20" fill="#e5e7eb" stroke="${INK}" stroke-width="4"/>`,
      path('M230 60 q90 -50 180 0', 'none', AMBER, 6),
      arrow(395, 50, 412, 64, AMBER, {w: 6}),
      label(480, 100, '2 × speed', AMBER, 28),
      back(label(130, 120, '16 × capacity', GREEN, 30)),
    ],
  },
  dep: {
    hook: 'A gradient tugs the dipole.',
    draw: ({back}) => [
      line(120, 30, 120, 210, INK, {w: 10}),
      dot(520, 120, INK, 14),
      ...[-70, -35, 0, 35, 70].map((dy) => line(125, 120 + dy * 1.2, 510, 120, GRAY, {w: 2, dash: true})),
      circle(300, 120, 28, '#fde68a', AMBER, 4),
      back(label(285, 127, '−', INK, 26), label(316, 127, '+', INK, 26), arrow(340, 185, 430, 185, GREEN, {w: 6})),
    ],
  },
  froth: {
    hook: 'Rocks ride bubbles.',
    draw: ({back}) => [
      `<rect x="180" y="70" width="280" height="140" fill="#dbeafe" stroke="${INK}" stroke-width="3"/>`,
      ...[...Array(10)].map((_, i) => circle(194 + i * 28, 62, 14, '#fff', BLUE, 2)),
      ...[[250, 170], [330, 130], [390, 180]].map(([x, y]) => `${circle(x, y, 17, '#fff', BLUE, 3)}${dot(x, y + 17, '#78350f', 8)}`),
      back(label(550, 120, 'ore froth', GREEN, 28)),
    ],
  },
  leak: {
    hook: 'Crowding opens the door.',
    draw: ({back}) => [
      axes(130, 25, 380, 170, 'concentration', 'transport number'),
      back(path('M140 45 C 260 55 360 100 490 150', 'none', BLUE, 6), label(400, 70, 'falls', GREEN, 28)),
    ],
  },
};

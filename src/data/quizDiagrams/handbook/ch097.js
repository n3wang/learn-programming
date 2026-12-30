import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, dot, label, line, path} from './common.js';

const rect = (x, y, w, h, fill, stroke = 'none') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}" stroke-width="3"/>`;

export default {
  dam: {
    hook: 'Hungry water digs.',
    draw: ({back}) => [
      path('M250 60 L290 60 L330 160 L230 160 Z', '#9ca3af', INK, 4),
      path('M40 80 L250 70 L233 150 L40 150 Z', '#93c5fd', 'none', 0),
      line(40, 160, 600, 160, INK, {w: 4}),
      line(320, 140, 600, 150, BLUE, {w: 5}),
      label(460, 110, 'bed here?', AMBER, 30),
      back(path('M340 160 C400 200 470 190 540 160 Z', '#ffffff', RED, 4), rect(370, 85, 190, 50, '#ffffff'), label(465, 110, 'scours', GREEN, 34), arrow(450, 165, 450, 205, RED, {w: 5})),
    ],
  },
  braid: {
    hook: 'Steep rivers split.',
    draw: ({back}) => [
      label(320, 50, 'S Q^¼ > 0.01', INK, 32),
      label(320, 130, 'planform?', AMBER, 34),
      back(
        rect(180, 95, 280, 110, '#ffffff'),
        path('M80 130 C180 90 280 170 380 120 S520 150 580 130', 'none', BLUE, 7),
        path('M80 135 C200 190 300 100 400 160 S520 110 580 135', 'none', BLUE, 6),
        label(320, 208, 'braided', GREEN, 30),
      ),
    ],
  },
  load: {
    hook: 'Washed in, washed through.',
    draw: ({back}) => [
      rect(60, 40, 400, 140, '#dbeafe', INK),
      dot(120, 70, '#92400e', 4),
      dot(210, 100, '#92400e', 4),
      dot(300, 65, '#92400e', 4),
      dot(390, 110, '#92400e', 4),
      dot(150, 168, '#a16207', 12),
      dot(330, 168, '#a16207', 12),
      label(545, 80, 'fines up', INK, 26),
      label(545, 125, 'called?', AMBER, 28),
      back(rect(470, 102, 160, 46, '#ffffff'), label(550, 125, 'washload', GREEN, 30)),
    ],
  },
  grain: {
    hook: 'Cube root of size.',
    draw: ({back}) => [
      line(40, 170, 600, 170, INK, {w: 4}),
      dot(150, 156, '#a16207', 14),
      dot(350, 138, '#a16207', 32),
      arrow(60, 70, 240, 70, BLUE, {w: 7}),
      label(520, 100, 'Vc ∝ D^?', AMBER, 34),
      back(rect(440, 75, 165, 50, '#ffffff'), label(520, 100, 'D^⅓', GREEN, 40)),
    ],
  },
  bed: {
    hook: 'Fast flow irons the dunes out.',
    draw: ({back}) => [
      line(40, 60, 600, 60, BLUE, {w: 5}),
      arrow(90, 100, 360, 100, BLUE, {w: 8}),
      label(460, 100, 'upper regime', INK, 26),
      label(320, 185, 'bed shape?', AMBER, 30),
      back(rect(60, 145, 520, 65, '#ffffff'), line(60, 165, 580, 165, INK, {w: 5}), label(320, 195, 'plane bed or antidunes', GREEN, 28)),
    ],
  },
  sampler: {
    hook: 'The nozzle stops short.',
    draw: ({back}) => [
      rect(60, 30, 360, 160, '#dbeafe', 'none'),
      line(60, 190, 420, 190, INK, {w: 6}),
      line(230, 20, 230, 140, INK, {w: 6}),
      rect(195, 130, 90, 26, '#9ca3af', INK),
      label(520, 110, 'misses?', AMBER, 30),
      back(rect(62, 160, 356, 27, 'rgba(220,38,38,0.35)'), rect(440, 85, 180, 50, '#ffffff'), label(525, 110, 'near the bed', GREEN, 28)),
    ],
  },
  trap: {
    hook: 'What goes in and stays in.',
    draw: ({back}) => [
      path('M430 40 L460 40 L500 180 L400 180 Z', '#9ca3af', INK, 4),
      path('M60 90 L430 60 L404 180 L60 110 Z', '#dbeafe', BLUE, 2),
      arrow(40, 60, 150, 92, '#92400e', {w: 7}),
      label(110, 35, '100 t in', INK, 24),
      label(560, 80, '10 t out', INK, 24),
      label(220, 200, 'trap efficiency?', AMBER, 28),
      back(rect(110, 176, 230, 48, '#ffffff'), label(225, 200, '90 %', GREEN, 36)),
    ],
  },
};

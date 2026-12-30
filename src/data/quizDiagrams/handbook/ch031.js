import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, axes, box, circle, dot, ground, label, line, path, plot} from './common.js';

export default {
  layers: {
    hook: 'Put the good wood where the stress is.',
    draw: ({back}) => [
      [0, 1, 2, 3, 4, 5].map((i) => box(120, 30 + i * 30, 240, 30, '', 'gray')).join(''),
      line(420, 120, 560, 120, GRAY, {w: 2, dash: 1}),
      path('M440 30 L540 210 M490 30 V210', 'none', INK, 3),
      back(box(120, 30, 240, 30, '', 'good'), box(120, 180, 240, 30, '', 'good'), label(240, 228, 'high grade outside', GREEN, 22)),
    ],
  },
  char: {
    hook: 'The char protects what is inside.',
    draw: ({back}) => [
      box(230, 50, 180, 150, '', 'gray'),
      [260, 320, 380].map((x) => path(`M${x} 232 q-18 -14 0 -26 q4 10 12 8 q10 8 -12 18`, AMBER, RED, 2)).join(''),
      back(path('M230 50 H410 V200 H230 Z', 'none', INK, 22), label(320, 125, 'sound core', GREEN, 22), label(520, 70, 'char', INK, 24)),
    ],
  },
  duration: {
    hook: 'Short loads, higher allowable stress.',
    draw: ({back}) => [
      axes(90, 30, 470, 170, '', ''),
      label(150, 222, 'impact', INK, 16),
      label(500, 222, 'permanent', INK, 16),
      back(path('M140 50 Q230 160 540 172', 'none', GREEN, 5), label(180, 48, 'CD 2.0', RED, 20), label(505, 152, 'CD 0.9', RED, 20)),
    ],
  },
  path: {
    hook: 'Diaphragm spans between shearwalls.',
    draw: ({back}) => [
      box(160, 60, 320, 130, '', 'gray'),
      line(160, 60, 160, 190, INK, {w: 10}),
      line(480, 60, 480, 190, INK, {w: 10}),
      [200, 260, 320, 380, 440].map((x) => arrow(x, 10, x, 54, BLUE, {w: 4})).join(''),
      label(320, 222, 'plan view of roof', GRAY, 18),
      back(path('M165 80 Q320 170 475 80', 'none', AMBER, 3), arrow(160, 120, 160, 186, RED, {w: 7}), arrow(480, 120, 480, 186, RED, {w: 7}), label(90, 130, 'wall', RED, 22), label(550, 130, 'wall', RED, 22)),
    ],
  },
  moisture: {
    hook: 'Based on the dry weight.',
    draw: ({back}) => [
      box(120, 40, 160, 150, '600 g wet', 'info', {z: 22}),
      box(360, 65, 160, 125, '500 g dry', 'gray', {z: 22}),
      back(label(320, 224, '100 / 500 = 20 %', GREEN, 28)),
    ],
  },
};

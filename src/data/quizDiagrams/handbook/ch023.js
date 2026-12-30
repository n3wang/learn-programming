import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, axes, box, circle, dot, label, line, path, plot} from './common.js';

const ring = (cx, dy, r = 70) => [circle(cx, 120, r + 8, '#fff', INK, 5), circle(cx, 120 + dy, r - 16, '#e5e7eb', GRAY, 4)].join('');

export default {
  start: {
    hook: 'At rest the journal lies on the shell.',
    draw: ({back}) => [
      ring(200, 22),
      label(200, 224, 'stopped', GRAY, 17),
      ring(440, 6),
      label(440, 224, 'running', GRAY, 17),
      back(label(200, 24, 'contact!', RED, 24), label(440, 24, 'oil film', GREEN, 24)),
    ],
  },
  layers: {
    hook: 'The soft overlay embeds grit.',
    draw: ({back}) => [
      box(160, 50, 320, 34, 'A', 'warn', {z: 20}),
      box(160, 86, 320, 56, 'B', 'info', {z: 20}),
      box(160, 144, 320, 70, 'C', 'gray', {z: 20}),
      dot(250, 46, INK, 7),
      dot(380, 44, INK, 6),
      label(320, 22, 'grit', INK, 18),
      back(label(560, 66, 'overlay', GREEN, 20), label(560, 114, 'liner', GRAY, 18), label(560, 178, 'steel', GRAY, 18)),
    ],
  },
  eps: {
    hook: 'h_min = c(1 − ε).',
    draw: ({back}) => [
      ring(200, 8),
      label(200, 224, 'ε = 0.5', INK, 20),
      ring(440, 14),
      label(440, 224, 'ε = 0.9', INK, 20),
      back(label(200, 24, '0.5 c', BLUE, 22), label(440, 24, '0.1 c', RED, 24)),
    ],
  },
  leak: {
    hook: 'Ends at ambient pressure cut the lobe down.',
    draw: ({back}) => [
      axes(80, 30, 480, 170, '', 'P'),
      line(140, 200, 140, 40, GRAY, {w: 2, dash: 1}),
      line(500, 200, 500, 40, GRAY, {w: 2, dash: 1}),
      line(140, 70, 500, 70, GRAY, {w: 4, dash: 1}),
      label(320, 52, 'infinitely long', GRAY, 17),
      back(path('M140 200 Q320 20 500 200', 'none', BLUE, 5), label(320, 160, 'real', BLUE, 24), arrow(140, 215, 90, 215, RED, {w: 4}), arrow(500, 215, 550, 215, RED, {w: 4})),
    ],
  },
};

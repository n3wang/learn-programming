import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, axes, box, circle, dot, ground, label, line, path, plot} from './common.js';

export default {
  rod: {
    hook: 'Big shape change, elastic material.',
    draw: ({back}) => [
      line(120, 40, 120, 210, INK, {w: 8}),
      line(120, 90, 460, 90, GRAY, {w: 3, dash: 1}),
      path('M120 90 Q330 90 420 200', 'none', BLUE, 8),
      arrow(420, 150, 420, 192, RED, {w: 5}),
      back(label(520, 110, 'geometry', GREEN, 28)),
    ],
  },
  frequency: {
    hook: 'Softer means slower.',
    draw: ({back}) => [
      axes(70, 30, 500, 180, 'time', 'u'),
      plot(70, 30, 500, 180, (u) => 0.3 - 0.22 * Math.cos(u * 6 * Math.PI), GRAY, 3),
      label(510, 60, 'linear', GRAY, 18),
      back(plot(70, 30, 500, 180, (u) => 0.45 - 0.38 * Math.cos(u * 4 * Math.PI), RED, 4), label(510, 36, 'softening', RED, 20)),
    ],
  },
  unload: {
    hook: 'Unload parallel to the elastic slope.',
    draw: ({back}) => [
      axes(100, 30, 440, 180, 'strain', 'stress'),
      path('M100 210 L220 90 Q260 60 420 56', 'none', INK, 4),
      dot(420, 56, INK, 8),
      back(line(420, 56, 266, 210, RED, {w: 4, dash: 1}), label(440, 150, 'permanent strain', RED, 20)),
    ],
  },
  elastic: {
    hook: 'Back to where it started.',
    draw: ({back}) => [
      axes(100, 30, 440, 180, 'strain', 'stress'),
      path('M100 210 Q190 60 470 50', 'none', BLUE, 4),
      back(arrow(300, 76, 200, 108, GREEN, {w: 4}), arrow(150, 150, 110, 196, GREEN, {w: 4}), label(400, 140, 'same curve back', GREEN, 22)),
    ],
  },
};

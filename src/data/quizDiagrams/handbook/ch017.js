import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, axes, box, circle, dot, label, line, path, plot} from './common.js';

const tr = (b, z) => Math.hypot(1, 2 * z * b) / Math.hypot(1 - b * b, 2 * z * b);
const X = (b) => 70 + (b / 4) * 480;
const Y = (v) => 200 - (Math.min(v, 3) / 3) * 170;
const curveFor = (z, c) => plot(70, 30, 480, 170, (u) => Math.min(tr(4 * u, z), 3) / 3, c, 3);
const frame = [axes(70, 30, 480, 170, 'f / fn', 'T'), line(70, Y(1), 550, Y(1), GRAY, {w: 2, dash: 1})];

export default {
  crossover: {
    hook: 'Every curve passes through 1 at √2.',
    draw: ({back}) => [
      frame,
      curveFor(0.2, BLUE),
      back(dot(X(Math.SQRT2), Y(1), RED, 9), label(X(Math.SQRT2) + 36, Y(1) - 18, '√2', RED, 22), label(430, 190, 'isolation', GREEN, 20), label(130, 46, 'gain', RED, 20)),
    ],
  },
  damping: {
    hook: 'Damping helps at resonance, hurts isolation.',
    draw: ({back}) => [
      frame,
      curveFor(0.1, BLUE),
      curveFor(1, AMBER),
      label(440, 80, 'light', BLUE, 18),
      label(520, 80, 'heavy', AMBER, 18),
      back(arrow(470, 188, 470, 162, RED, {w: 4}), label(470, 40, 'heavy passes more', RED, 20)),
    ],
  },
  pulse: {
    hook: 'A short pulse is just a velocity kick.',
    draw: ({back}) => [
      axes(60, 40, 220, 160, 't', 'ÿ'),
      path('M90 200C120 40 130 40 160 200Z', '#fecaca', RED),
      label(125, 222, 'TP', INK, 16),
      back(arrow(300, 120, 370, 120, INK, {w: 4}), axes(400, 40, 180, 160, 't', 'v'), path('M400 180H430V90H580', 'none', BLUE, 4), label(505, 70, 'ΔV = area', BLUE, 20)),
    ],
  },
  unbalance: {
    hook: 'Double the speed, four times the force.',
    draw: ({back}) => [
      circle(200, 125, 80, '#f3f4f6', GRAY, 4),
      dot(200, 125, INK, 8),
      line(200, 125, 254, 71, INK, {w: 4}),
      dot(260, 65, AMBER, 16),
      arrow(272, 53, 330, 4, RED, {w: 5}),
      back(label(450, 100, 'F = m r ω²', RED, 28), label(450, 150, '2ω → 4F', INK, 22)),
    ],
  },
  rayleigh: {
    hook: 'C = aM + bK keeps the modes separate.',
    draw: ({back}) => [
      box(60, 80, 110, 90, '[M]', 'info', {z: 28}),
      label(200, 125, '+', INK, 30),
      box(230, 80, 110, 90, '[K]', 'info', {z: 28}),
      back(arrow(360, 125, 430, 125, INK, {w: 4}), [0, 1, 2].map((i) => box(450, 40 + i * 62, 150, 46, `mode ${i + 1}`, 'good', {z: 20})).join('')),
    ],
  },
};

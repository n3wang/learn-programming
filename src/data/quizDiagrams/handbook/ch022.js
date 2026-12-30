import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, axes, box, circle, dot, label, line, path, plot, spring} from './common.js';

const joint = (gap = 0) => [
  box(220, 70 - gap, 200, 45, 'member', 'gray', {z: 17}),
  box(220, 115, 200, 45, 'member', 'gray', {z: 17}),
  box(300, 52 - gap, 40, 20, '', 'dark'),
  box(300, 158, 40, 20, '', 'dark'),
].join('');

export default {
  share: {
    hook: 'Stiff members, compliant bolt.',
    draw: ({back}) => [
      spring(100, 300, 70, BLUE, 7),
      spring(100, 300, 170, GRAY, 12),
      label(200, 40, 'bolt kb', BLUE, 20),
      label(200, 140, 'members km', GRAY, 20),
      arrow(320, 120, 400, 120, INK, {w: 4}),
      label(372, 100, 'P', INK, 24),
      back(label(520, 100, 'bolt share', GREEN, 22), label(520, 135, 'kb/(kb+km)', GREEN, 24)),
    ],
  },
  open: {
    hook: 'Once separated, the bolt carries everything.',
    draw: ({back}) => [
      joint(26),
      arrow(320, 40, 320, 6, RED, {w: 5}),
      arrow(320, 188, 320, 222, RED, {w: 5}),
      label(360, 22, 'P', RED, 24),
      back(label(130, 110, 'gap', RED, 24), label(540, 110, 'bolt: all of P', GREEN, 22)),
    ],
  },
  pressure: {
    hook: 'p × r is constant, so p is highest inside.',
    draw: ({back}) => [
      axes(120, 30, 420, 170, 'radius', 'p'),
      line(180, 200, 180, 210, GRAY, {w: 2}),
      label(190, 224, 'inner', GRAY, 16),
      label(440, 224, 'outer', GRAY, 16),
      back(plot(180, 40, 310, 160, (u) => 0.9 / (1 + 1.4 * u), BLUE, 4), label(300, 70, 'p ∝ 1/r', BLUE, 24)),
    ],
  },
  cone: {
    hook: 'Small angle, strong wedge: hard to pull apart.',
    draw: ({back}) => [
      path('M180 50 L400 85 L400 155 L180 190', 'none', INK, 5),
      path('M230 70 L400 97 L400 143 L230 170 Z', '#dbeafe', BLUE, 3),
      line(150, 120, 460, 120, GRAY, {w: 2, dash: 1}),
      label(455, 70, 'α small', INK, 20),
      arrow(230, 120, 150, 120, AMBER, {w: 4}),
      back(label(550, 160, 'sticks', RED, 26), label(110, 100, 'large pull', AMBER, 18)),
    ],
  },
};

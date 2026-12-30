import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, axes, box, circle, dot, ground, label, line, path, plot} from './common.js';

const cyl = (x) => `${path(`M${x - 40} 60 V200 M${x + 40} 60 V200 M${x - 40} 60 H${x + 40}`, 'none', INK, 4)}<rect x="${x - 36}" y="120" width="72" height="30" fill="#9ca3af" stroke="${INK}" stroke-width="2"/>`;

export default {
  revs: {
    hook: 'Suck, squeeze, bang, blow.',
    draw: ({back}) => [
      ...[110, 250, 390, 530].map((x) => cyl(x)),
      ...['intake', 'compression', 'power', 'exhaust'].map((s, i) => label(110 + i * 140, 40, s, i === 2 ? RED : INK, 22)),
      back(label(320, 228, 'two crank turns', GREEN, 26)),
    ],
  },
  knock: {
    hook: 'The far corner jumps the queue.',
    draw: ({back}) => [
      `<rect x="160" y="60" width="320" height="140" fill="#eff6ff" stroke="${INK}" stroke-width="4"/>`,
      path('M162 62 H290 C 330 100 330 160 290 198 H162 Z', '#fed7aa', AMBER, 3),
      dot(166, 130, INK, 9),
      label(225, 45, 'flame front', AMBER, 22),
      back(path('M430 110 l15 -30 8 25 25 -10 -18 27 25 15 -32 2 -5 28 -14 -25 -26 12 14 -26 -22 -15 z', '#ef4444', RED, 2), label(430, 45, 'autoignition', RED, 24)),
    ],
  },
  window: {
    hook: 'Just enough oxygen.',
    draw: ({back}) => [
      line(80, 150, 560, 150, INK, {w: 4}),
      label(110, 185, 'lean', BLUE, 24),
      label(530, 185, 'rich', AMBER, 24),
      line(320, 135, 320, 165, INK, {w: 4}),
      label(320, 195, 'φ = 1', INK, 22),
      box(250, 40, 140, 60, '3-way', 'gray'),
      back(`<rect x="300" y="138" width="40" height="24" fill="#86efac" opacity="0.8"/>`, arrow(320, 102, 320, 132, GREEN, {w: 6})),
    ],
  },
  throttle: {
    hook: 'Full breath, measured sip.',
    draw: ({back}) => [
      cyl(320),
      arrow(150, 90, 275, 90, BLUE, {w: 10}),
      label(150, 70, 'full air', BLUE, 24),
      back(path('M320 62 l-22 40 M320 62 l0 46 M320 62 l22 40', 'none', AMBER, 4), label(470, 90, 'meter the fuel', GREEN, 26)),
    ],
  },
  delay: {
    hook: 'Ready to light.',
    draw: ({back}) => [
      axes(100, 25, 440, 165, 'crank angle', 'burn rate'),
      line(200, 30, 200, 190, AMBER, {w: 3, dash: true}),
      path('M100 188 H290 L310 50 L325 130 C 350 70 390 90 470 185', 'none', INK, 4),
      label(250, 22, 'injection', AMBER, 20),
      back(arrow(204, 160, 286, 160, GREEN, {w: 4}), label(245, 148, 'delay', GREEN, 24)),
    ],
  },
  lag: {
    hook: 'Spin first, boost later.',
    draw: ({back}) => [
      circle(220, 120, 55, '#fee2e2', RED, 4),
      circle(420, 120, 55, '#dbeafe', BLUE, 4),
      line(275, 120, 365, 120, INK, {w: 10}),
      arrow(80, 120, 160, 120, RED, {w: 6}),
      arrow(480, 120, 560, 120, BLUE, {w: 6}),
      label(220, 45, 'turbine', RED, 22),
      label(420, 45, 'compressor', BLUE, 22),
      back(label(320, 215, 'inertia must be spun up', GREEN, 26)),
    ],
  },
  heat: {
    hook: 'A third goes to the radiator.',
    draw: ({back}) => [
      box(80, 80, 150, 80, 'fuel energy', 'warn'),
      arrow(232, 120, 330, 55, INK, {w: 5}),
      arrow(232, 120, 330, 120, INK, {w: 5}),
      arrow(232, 120, 330, 185, INK, {w: 5}),
      label(420, 60, 'work', INK, 24),
      label(420, 127, 'exhaust, other', INK, 24),
      label(420, 192, 'coolant', BLUE, 24),
      back(label(540, 192, '≈ 1/3', GREEN, 30)),
    ],
  },
};

import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, axes, box, circle, dot, ground, label, line, path, plot} from './common.js';

const cascade = () => `${path('M150 60 L250 100 V60 Z M150 120 L250 160 V120 Z', '#9ca3af', INK, 3)}${[55, 100, 145].map((y) => path(`M330 ${y} q55 20 0 55 q30 -28 0 -55 Z`, '#fde68a', AMBER, 3)).join('')}`;

export default {
  impulse: {
    hook: 'Nozzle drops, bucket turns.',
    draw: ({back}) => [cascade(), label(200, 40, 'fixed', INK, 24), label(370, 40, 'moving', AMBER, 24), back(label(200, 210, 'Δp here', GREEN, 30), arrow(260, 110, 320, 130, BLUE, {w: 7}))],
  },
  blade: {
    hook: 'Longer blade, slower spin.',
    draw: ({back}) => [
      circle(180, 130, 20, '#9ca3af', INK, 3),
      line(180, 110, 180, 65, INK, {w: 10}),
      circle(440, 130, 20, '#9ca3af', INK, 3),
      line(440, 110, 440, 25, INK, {w: 14}),
      label(180, 195, '3600', INK, 30),
      back(label(440, 195, '1800', GREEN, 32), label(540, 60, 'tip stress', RED, 24)),
    ],
  },
  mollier: {
    hook: 'Real line leans right.',
    draw: ({back}) => [
      axes(160, 25, 320, 170, 'entropy', 'enthalpy'),
      dot(270, 45, INK, 8),
      arrow(270, 45, 270, 170, GRAY, {w: 4}),
      back(arrow(270, 45, 350, 145, RED, {w: 5}), label(440, 110, 'used', RED, 28), label(215, 110, 'ideal', GREEN, 28)),
    ],
  },
  arc: {
    hook: 'One valve at a time.',
    draw: ({back}) => [
      ...[170, 270, 370, 470].map((x) => `${line(x, 60, x, 180, INK, {w: 10})}`),
      ...[170, 270].map((x) => circle(x, 110, 22, '#86efac', INK, 4)),
      circle(370, 110, 22, '#fde68a', INK, 4),
      circle(470, 110, 22, '#9ca3af', INK, 4),
      label(320, 40, 'partial arc', INK, 26),
      back(label(320, 220, 'only one throttles', GREEN, 28)),
    ],
  },
  poles: {
    hook: 'Half speed, double poles.',
    draw: ({back}) => [
      circle(220, 120, 75, '#f3f4f6', INK, 5),
      label(440, 100, '1800 rpm', INK, 30),
      label(440, 140, '60 Hz', INK, 30),
      back(...[0, 1, 2, 3].map((i) => dot(220 + 52 * Math.cos((i * Math.PI) / 2), 120 + 52 * Math.sin((i * Math.PI) / 2), i % 2 ? RED : BLUE, 15)), label(440, 190, '4 poles', GREEN, 34)),
    ],
  },
  h2: {
    hook: 'Light gas, great cooler.',
    draw: ({back}) => [
      `<rect x="140" y="60" width="360" height="120" rx="20" fill="#f3f4f6" stroke="${INK}" stroke-width="4"/>`,
      `<rect x="200" y="100" width="240" height="40" fill="#9ca3af"/>`,
      line(90, 120, 200, 120, INK, {w: 12}),
      label(320, 45, 'which gas?', AMBER, 28),
      back(label(320, 88, 'H₂', GREEN, 30), label(320, 215, 'better heat removal', GREEN, 26)),
    ],
  },
  bow: {
    hook: 'Keep it rolling while it cools.',
    draw: ({back}) => [
      path('M100 90 Q 320 150 540 90', 'none', RED, 16),
      circle(100, 90, 16, '#fff', INK, 4),
      circle(540, 90, 16, '#fff', INK, 4),
      label(320, 180, 'hot and still', INK, 26),
      back(line(100, 90, 540, 90, GREEN, {w: 8}), label(320, 60, '3–5 rpm keeps it straight', GREEN, 26)),
    ],
  },
};

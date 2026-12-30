import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, axes, box, circle, dot, ground, label, line, path, plot} from './common.js';

export default {
  age: {
    hook: 'Older, blacker, richer.',
    draw: ({back}) => [
      box(40, 110, 130, 70, 'lignite', 'warn'),
      box(255, 110, 130, 70, 'bituminous', 'gray'),
      box(470, 110, 130, 70, 'anthracite', 'dark'),
      arrow(172, 145, 252, 145, INK, {w: 6}),
      arrow(387, 145, 467, 145, INK, {w: 6}),
      back(label(320, 55, 'carbon up, oxygen down', GREEN, 28)),
    ],
  },
  rank: {
    hook: 'Young coal: weigh its heat.',
    draw: ({back}) => [
      box(120, 60, 180, 80, 'high rank', 'gray'),
      box(340, 60, 180, 80, 'low rank', 'warn'),
      label(210, 180, 'fixed carbon', INK, 24),
      label(430, 180, '?', AMBER, 40),
      back(`<rect x="370" y="142" width="120" height="53" fill="#fff"/>`, label(430, 180, 'heating value', GREEN, 24)),
    ],
  },
  water: {
    hook: 'Steam carries heat away.',
    draw: ({back}) => [
      box(120, 140, 160, 70, 'fuel + air', 'plain'),
      path('M200 138 C 170 110 230 90 200 60 S 230 30 210 15', 'none', BLUE, 6),
      label(300, 45, 'water vapour', BLUE, 24),
      back(label(470, 130, 'HHV − LHV =', GREEN, 24), label(470, 162, 'its latent heat', GREEN, 24)),
    ],
  },
  air: {
    hook: 'Count the atoms.',
    draw: ({back}) => [
      ...['C', 'H', 'S', 'O', 'N'].map((e, i) => `${circle(120 + i * 100, 80, 30, '#fef3c7', AMBER, 4)}${label(120 + i * 100, 90, e, INK, 28)}`),
      arrow(320, 130, 320, 170, BLUE, {w: 6}),
      label(320, 205, 'O₂ needed', BLUE, 24),
      back(label(320, 28, 'ultimate analysis', GREEN, 26)),
    ],
  },
  float: {
    hook: 'Light oils score high.',
    draw: ({back}) => [
      `<rect x="180" y="110" width="280" height="100" fill="#dbeafe" stroke="${INK}" stroke-width="3"/>`,
      `<rect x="180" y="70" width="280" height="40" fill="#fde68a" stroke="${INK}" stroke-width="3"/>`,
      label(320, 165, 'water: 10 °API', BLUE, 24),
      back(label(320, 45, 'oil on top: above 10 °API', GREEN, 26)),
    ],
  },
  flash: {
    hook: 'A blink of flame.',
    draw: ({back}) => [
      `<rect x="220" y="140" width="200" height="70" fill="#fde68a" stroke="${INK}" stroke-width="3"/>`,
      ...[260, 300, 340, 380].map((x) => path(`M${x} 130 c -10 -15 10 -25 0 -40`, 'none', GRAY, 3)),
      path('M450 90 q20 -30 0 -60 q-5 20 -15 25 q-10 20 15 35', '#f97316', RED, 2),
      back(label(130, 90, 'vapour', GREEN, 26), label(130, 122, 'flashes', GREEN, 26)),
    ],
  },
  gas: {
    hook: 'One carbon, four hydrogens.',
    draw: ({back}) => [
      path('M160 60 H480 V200 H160 Z', '#eff6ff', INK, 4),
      label(320, 45, 'gas reservoir', INK, 22),
      back(
        circle(320, 130, 30, '#9ca3af', INK, 3),
        ...[[250, 130], [390, 130], [320, 75], [320, 185]].map(([x, y]) => `${line(320, 130, x, y, INK, {w: 4})}${circle(x, y, 14, '#fff', BLUE, 3)}`),
        circle(320, 130, 30, '#9ca3af', INK, 3),
      ),
    ],
  },
};

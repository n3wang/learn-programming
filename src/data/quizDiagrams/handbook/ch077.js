import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, axes, box, circle, dot, label, line, path} from './common.js';

const rect = (x, y, w, h, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" stroke="${INK}" stroke-width="3"/>`;
const cell = () => [rect(170, 60, 70, 140, '#9ca3af'), rect(285, 60, 70, 140, '#fde68a'), rect(400, 60, 70, 140, '#9ca3af'), label(205, 225, 'anode', INK, 24), label(435, 225, 'cathode', INK, 24), label(100, 135, 'H₂', BLUE, 32), label(540, 135, 'O₂', RED, 32)];

export default {
  pem: {
    hook: 'Protons through, electrons around.',
    draw: ({back}) => [...cell(), label(320, 45, '?', INK, 34), back(arrow(245, 130, 395, 130, GREEN, {w: 9}), label(320, 115, 'H⁺', GREEN, 32))],
  },
  temps: {
    hook: 'Ceramic likes it hot.',
    draw: ({back}) => [
      ...['AFC', 'PEM', 'PAFC', 'MCFC', 'SOFC'].map((n, i) => `${rect(80 + i * 105, 155, 60, 35, '#d1d5db')}${label(110 + i * 105, 222, n, INK, 22)}`),
      label(320, 45, 'O²⁻ near 1000 °C?', AMBER, 30),
      back(...[40, 30, 70, 120, 165].map((h, i) => rect(80 + i * 105, 190 - h, 60, h, i === 4 ? '#86efac' : '#93c5fd'))),
    ],
  },
  gibbs: {
    hook: 'Free energy over heat.',
    draw: ({back}) => [
      rect(120, 50, 400, 55, '#d1d5db'),
      label(320, 88, 'heat of reaction 286', INK, 26),
      rect(120, 130, 332, 55, '#93c5fd'),
      label(286, 168, 'free energy 237', INK, 26),
      back(label(540, 168, '83 %', GREEN, 34)),
    ],
  },
  cathode: {
    hook: 'Oxygen is the slow one.',
    draw: ({back}) => [...cell(), label(320, 40, 'which side is slow?', AMBER, 28), back(rect(400, 60, 70, 140, '#fca5a5'), label(435, 138, 'slow', INK, 28))],
  },
  water: {
    hook: 'Keep the membrane wet.',
    draw: ({back}) => [
      rect(285, 40, 70, 160, '#fde68a'),
      label(320, 225, 'membrane', INK, 24),
      label(140, 80, '120 °C ?', RED, 34),
      back(...[70, 105, 140, 175].map((y) => dot(320, y, BLUE, 9)), label(490, 130, 'needs water', GREEN, 28)),
    ],
  },
  reform: {
    hook: 'Steam brings extra hydrogen.',
    draw: ({back}) => [
      label(150, 55, 'hydrogen share', INK, 24),
      rect(150, 70, 75, 45, '#93c5fd'),
      rect(150, 140, 125, 45, '#93c5fd'),
      label(110, 100, 'A', INK, 28),
      label(110, 172, 'B', INK, 28),
      label(450, 135, 'which uses steam?', AMBER, 26),
      back(label(350, 172, 'B: steam', GREEN, 28)),
    ],
  },
  co: {
    hook: 'CO sits on the seats.',
    draw: ({back}) => [
      rect(120, 150, 400, 40, '#9ca3af'),
      label(320, 220, 'platinum', INK, 26),
      ...[170, 270, 370, 470].map((x) => circle(x, 66, 20, '#93c5fd', INK, 3)),
      label(320, 35, 'H₂ arriving', BLUE, 26),
      back(...[170, 270, 370, 470].map((x) => `${circle(x, 132, 18, '#fca5a5', INK, 3)}${label(x, 139, 'CO', INK, 18)}`), label(320, 112, 'blocked', RED, 26)),
    ],
  },
  util: {
    hook: 'Used over fed.',
    draw: ({back}) => [
      rect(140, 70, 360, 55, '#d1d5db'),
      label(320, 55, 'fed 1.5', INK, 28),
      line(380, 70, 380, 125, INK, {w: 5}),
      label(260, 160, 'used 1.0', INK, 28),
      back(rect(140, 70, 240, 55, '#86efac'), label(320, 215, '67 %', GREEN, 34)),
    ],
  },
};

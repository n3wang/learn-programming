import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, box, circle, dot, label, line, path} from './common.js';

const rect = (x, y, w, h, fill, stroke = 'none') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}" stroke-width="3"/>`;
const wave = (shift, c) => path(
  Array.from({length: 61}, (_, k) => `${k ? 'L' : 'M'}${60 + k * 6} ${100 - 60 * Math.sin((k * 6 * Math.PI) / 180 + shift)}`).join(' '),
  'none', c, 4,
);
const answer = (y, text) => [rect(440, y - 34, 190, 68, '#ffffff'), label(535, y, text, GREEN, 34)];

export default {
  omega: {
    hook: 'Two pi per cycle.',
    draw: ({back}) => [
      wave(0, BLUE),
      label(535, 60, '60 Hz', INK, 34),
      label(535, 130, 'ω = ?', AMBER, 38),
      back(answer(130, '377 rad/s')),
    ],
  },
  lead: {
    hook: 'Earlier means ahead.',
    draw: ({back}) => [
      line(50, 100, 420, 100, GRAY, {w: 2}),
      wave(0, GRAY),
      wave(0.9, BLUE),
      label(535, 100, 'blue ?', AMBER, 36),
      back(answer(100, 'leads')),
    ],
  },
  coil: {
    hook: 'ELI: voltage first.',
    draw: ({back}) => [
      arrow(120, 70, 320, 70, BLUE, {w: 6}),
      label(345, 70, 'V', BLUE, 30),
      label(490, 130, 'coil: I = ?', AMBER, 32),
      back(arrow(120, 70, 120, 195, AMBER, {w: 6}), label(150, 185, 'I', AMBER, 30), rect(370, 96, 260, 68, '#ffffff'), label(500, 130, 'lags 90°', GREEN, 34)),
    ],
  },
  cap: {
    hook: 'ICE: current first.',
    draw: ({back}) => [
      arrow(120, 160, 320, 160, BLUE, {w: 6}),
      label(330, 185, 'V', BLUE, 30),
      label(480, 100, 'cap: I = ?', AMBER, 32),
      back(arrow(120, 160, 120, 30, AMBER, {w: 6}), label(150, 40, 'I', AMBER, 30), rect(370, 66, 260, 68, '#ffffff'), label(500, 100, 'leads 90°', GREEN, 34)),
    ],
  },
  zc: {
    hook: 'High frequency, easy passage.',
    draw: ({back}) => [
      line(100, 100, 220, 100, INK, {w: 4}),
      line(220, 55, 220, 145, INK, {w: 8}),
      line(270, 55, 270, 145, INK, {w: 8}),
      line(270, 100, 390, 100, INK, {w: 4}),
      label(535, 100, 'Z = ?', AMBER, 40),
      back(answer(100, '1/(jωC)')),
    ],
  },
  rms: {
    hook: 'Divide by root two.',
    draw: ({back}) => [
      wave(0, BLUE),
      line(60, 40, 420, 40, INK, {w: 2, d: 1}),
      label(250, 20, '170 V peak', INK, 26),
      label(535, 100, 'rms = ?', AMBER, 36),
      back(line(60, 58, 420, 58, GREEN, {w: 4, d: 1}), answer(100, '120 V')),
    ],
  },
  resonance: {
    hook: 'Equal and opposite.',
    draw: ({back}) => [
      arrow(200, 110, 200, 30, BLUE, {w: 6}),
      label(245, 40, 'ωL', BLUE, 30),
      arrow(200, 110, 200, 190, AMBER, {w: 6}),
      label(260, 180, '1/ωC', AMBER, 30),
      arrow(200, 110, 330, 110, INK, {w: 6}),
      label(345, 110, 'R', INK, 30),
      label(535, 100, 'Z = ?', AMBER, 40),
      back(answer(100, 'R')),
    ],
  },
};

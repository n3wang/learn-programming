import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, box, circle, dot, label, line, path} from './common.js';

const rect = (x, y, w, h, fill, stroke = 'none') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}" stroke-width="3"/>`;
const axes = () => [line(60, 180, 420, 180, INK, {w: 3}), line(60, 180, 60, 20, INK, {w: 3})];
const answer = (text, size = 34) => [rect(420, 64, 220, 72, '#ffffff'), label(530, 100, text, GREEN, size)];
const ask = (text, size = 34) => label(530, 100, text, AMBER, size);

export default {
  half: {
    hook: 'Square the amplitude.',
    draw: ({back}) => [
      ...axes(),
      path('M60 50 C180 52 250 80 300 110 S380 170 420 175', 'none', BLUE, 6),
      dot(262, 87, RED, 10),
      ask('power = ?'),
      back(answer('half', 42)),
    ],
  },
  slope: {
    hook: 'Twenty per pole.',
    draw: ({back}) => [
      ...axes(),
      line(60, 50, 220, 50, BLUE, {w: 6}),
      line(220, 50, 330, 175, BLUE, {w: 6}),
      label(370, 70, 'n = 3', INK, 30),
      ask('slope = ?'),
      back(answer('60 dB/dec', 34)),
    ],
  },
  band: {
    hook: 'Only the middle.',
    draw: ({back}) => [
      ...axes(),
      path('M60 175 C160 170 170 50 240 50 S320 170 420 175', 'none', BLUE, 6),
      ask('type = ?'),
      back(answer('band pass', 34)),
    ],
  },
  resistor: {
    hook: 'Resonance in the current.',
    draw: ({back}) => [
      line(60, 120, 90, 120, INK, {w: 4}),
      box(90, 90, 80, 60, 'L', 'gray'),
      box(200, 90, 80, 60, 'R', 'warn'),
      box(310, 90, 80, 60, 'C', 'gray'),
      line(170, 120, 200, 120, INK, {w: 4}),
      line(280, 120, 310, 120, INK, {w: 4}),
      label(240, 40, 'output here', INK, 28),
      ask('type = ?'),
      back(answer('band pass', 34)),
    ],
  },
  peak: {
    hook: 'Little damping, much ringing.',
    draw: ({back}) => [
      ...axes(),
      line(60, 100, 420, 100, GRAY, {w: 2, d: 1}),
      label(130, 45, 'ζ = 0.05', INK, 30),
      ask('shape?'),
      back(path('M60 100 C180 100 215 95 235 25 C255 95 290 150 420 172', 'none', BLUE, 6), answer('sharp peak', 32)),
    ],
  },
  constk: {
    hook: 'A constant product.',
    draw: ({back}) => [
      line(80, 70, 140, 70, INK, {w: 4}),
      box(140, 40, 110, 60, 'Z1', 'gray'),
      line(250, 70, 360, 70, INK, {w: 4}),
      box(280, 120, 70, 60, 'Z2', 'gray'),
      line(315, 70, 315, 120, INK, {w: 4}),
      ask('Z1, Z2 ?'),
      back(answer('Z1·Z2 = R²', 32)),
    ],
  },
  mpole: {
    hook: 'A spike just past the edge.',
    draw: ({back}) => [
      ...axes(),
      line(60, 175, 180, 175, BLUE, {w: 6}),
      label(180, 205, 'ωc', INK, 26),
      ask('m-derived?'),
      back(path('M180 175 C210 165 225 120 235 25 C245 120 290 135 420 138', 'none', BLUE, 6), answer('sharp edge', 32)),
    ],
  },
};

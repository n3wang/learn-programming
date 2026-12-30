import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, box, circle, dot, label, line, path} from './common.js';

const rect = (x, y, w, h, fill, stroke = 'none') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}" stroke-width="3"/>`;

export default {
  local: {
    hook: 'Trash is a town job.',
    draw: ({back}) => [
      box(210, 20, 220, 50, 'federal', 'gray'),
      box(210, 90, 220, 50, 'state', 'gray'),
      box(210, 160, 220, 50, 'local', 'gray'),
      label(540, 115, 'who runs it?', AMBER, 26),
      back(box(210, 160, 220, 50, 'local', 'good')),
    ],
  },
  paper: {
    hook: 'More than a third is paper.',
    draw: ({back}) => [
      rect(120, 40, 80, 150, AMBER),
      rect(250, 142, 80, 48, GRAY),
      rect(380, 145, 80, 45, GRAY),
      rect(510, 159, 80, 31, GRAY),
      label(160, 20, '37 %', INK, 26),
      label(160, 215, '?', AMBER, 30),
      back(rect(90, 191, 140, 45, '#ffffff'), label(160, 215, 'paper', GREEN, 28)),
    ],
  },
  compact: {
    hook: 'Squeeze to five hundred.',
    draw: ({back}) => [
      rect(60, 40, 180, 150, '#d6b98c', INK),
      label(150, 115, 'loose', INK, 28),
      arrow(260, 130, 360, 130, INK, {w: 5}),
      rect(380, 120, 180, 70, AMBER, INK),
      label(470, 60, '? lb/yd³', AMBER, 32),
      back(rect(370, 35, 200, 55, '#ffffff'), label(470, 60, '≈ 500', GREEN, 36)),
    ],
  },
  transfer: {
    hook: 'Small in, big out.',
    draw: ({back}) => [
      rect(50, 40, 60, 35, AMBER),
      rect(50, 95, 60, 35, AMBER),
      rect(50, 150, 60, 35, AMBER),
      box(230, 75, 140, 80, 'station', 'info'),
      arrow(125, 57, 220, 95, INK, {w: 4}),
      arrow(125, 112, 220, 115, INK, {w: 4}),
      arrow(125, 167, 220, 135, INK, {w: 4}),
      arrow(385, 115, 430, 115, INK, {w: 4}),
      rect(445, 85, 160, 60, BLUE),
      label(320, 205, 'gain?', AMBER, 28),
      back(rect(150, 180, 340, 50, '#ffffff'), label(320, 205, 'crews collect longer', GREEN, 28)),
    ],
  },
  ratio: {
    hook: 'Divide by everything.',
    draw: ({back}) => [
      rect(100, 40, 120, 140, GRAY),
      label(160, 110, '70 t', '#ffffff', 30),
      rect(250, 120, 120, 60, GREEN),
      label(310, 150, '30 t', '#ffffff', 28),
      label(190, 210, 'buried + recycled', INK, 22),
      label(500, 110, 'rate?', AMBER, 34),
      back(rect(420, 80, 180, 60, '#ffffff'), label(500, 110, '30 %', GREEN, 38)),
    ],
  },
  leachate: {
    hook: 'Keep the lid on water.',
    draw: ({back}) => [
      path('M130 170 L220 70 L420 70 L510 170 Z', '#d6b98c', INK, 4),
      line(130, 180, 510, 180, INK, {w: 5}),
      arrow(280, 10, 280, 60, BLUE, {w: 5}),
      arrow(360, 10, 360, 60, BLUE, {w: 5}),
      label(320, 130, 'what forms?', INK, 26),
      back(rect(240, 105, 160, 50, '#d6b98c'), label(320, 130, 'leachate', RED, 30)),
    ],
  },
  burn: {
    hook: 'Up and out the bottom.',
    draw: ({back}) => [
      box(240, 80, 160, 90, 'furnace', 'warn'),
      arrow(110, 125, 230, 125, INK, {w: 5}),
      arrow(320, 70, 320, 20, GRAY, {w: 5}),
      arrow(320, 180, 320, 215, INK, {w: 5}),
      label(450, 35, '?', AMBER, 34),
      label(450, 200, '?', AMBER, 34),
      back(rect(420, 0, 120, 65, '#ffffff'), rect(420, 172, 120, 55, '#ffffff'), label(470, 35, 'gases', GRAY, 30), label(470, 200, 'ash', INK, 30)),
    ],
  },
};

import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, box, circle, dot, label, line, path} from './common.js';

const rect = (x, y, w, h, fill, stroke = 'none') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}" stroke-width="3"/>`;

export default {
  mass: {
    hook: 'Where and how fast, three times.',
    draw: ({back}) => [
      dot(200, 130, INK, 26),
      arrow(200, 130, 320, 130, BLUE, {w: 5}),
      arrow(200, 130, 200, 25, BLUE, {w: 5}),
      arrow(200, 130, 110, 190, BLUE, {w: 5}),
      label(480, 80, 'states: ?', AMBER, 36),
      back(rect(390, 52, 200, 58, '#ffffff'), label(490, 80, 'states: 6', GREEN, 36)),
    ],
  },
  tangent: {
    hook: 'Keep the slope.',
    draw: ({back}) => [
      path('M60 190 C200 180 240 40 420 40', 'none', BLUE, 6),
      line(160, 180, 320, 50, AMBER, {w: 5}),
      dot(240, 115, INK, 12),
      label(500, 120, 'order?', AMBER, 36),
      back(rect(420, 92, 210, 58, '#ffffff'), label(525, 120, 'first', GREEN, 40)),
    ],
  },
  diagonal: {
    hook: 'No cross talk.',
    draw: ({back}) => [
      label(150, 70, 'λ₁', INK, 40),
      label(260, 70, '0', GRAY, 40),
      label(150, 150, '0', GRAY, 40),
      label(260, 150, 'λ₂', INK, 40),
      line(100, 30, 100, 190, INK, {w: 5}),
      line(310, 30, 310, 190, INK, {w: 5}),
      label(480, 110, 'states are?', AMBER, 32),
      back(rect(370, 82, 230, 58, '#ffffff'), label(485, 110, 'decoupled', GREEN, 36)),
    ],
  },
  ctrb: {
    hook: 'Start at B.',
    draw: ({back}) => [
      label(320, 80, 'P = [ ? , ? , … ]', INK, 38),
      label(320, 165, 'the input’s reach', GRAY, 28),
      back(rect(140, 48, 360, 66, '#ffffff'), label(320, 80, 'P = [ B , AB , … ]', GREEN, 38)),
    ],
  },
  column: {
    hook: 'A zero column hides a mode.',
    draw: ({back}) => [
      label(230, 90, 'Ĉ = [ 3   0 ]', INK, 40),
      label(230, 170, 'mode 2 is?', AMBER, 32),
      back(rect(90, 142, 290, 56, '#ffffff'), label(230, 170, 'unobservable', GREEN, 36)),
      box(430, 60, 150, 70, 'output y', 'gray'),
    ],
  },
  jordan: {
    hook: 'A one sits above.',
    draw: ({back}) => [
      label(150, 70, 'λ', INK, 40),
      label(260, 70, '?', AMBER, 40),
      label(150, 150, '0', GRAY, 40),
      label(260, 150, 'λ', INK, 40),
      line(100, 30, 100, 190, INK, {w: 5}),
      line(310, 30, 310, 190, INK, {w: 5}),
      label(480, 110, 'form?', AMBER, 36),
      back(
        rect(230, 42, 60, 56, '#ffffff'),
        label(260, 70, '1', GREEN, 40),
        rect(390, 82, 190, 58, '#ffffff'),
        label(485, 110, 'Jordan', GREEN, 36),
      ),
    ],
  },
  similar: {
    hook: 'New axes, same poles.',
    draw: ({back}) => [
      line(60, 110, 280, 110, GRAY, {w: 3}),
      line(230, 20, 230, 200, GRAY, {w: 3}),
      label(110, 110, '×', RED, 44),
      label(175, 110, '×', RED, 44),
      label(465, 70, 'change basis', INK, 30),
      label(465, 140, 'λ becomes?', AMBER, 30),
      back(rect(355, 112, 230, 56, '#ffffff'), label(470, 140, 'the same λ', GREEN, 34)),
    ],
  },
};

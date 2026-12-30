import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, box, circle, dot, label, line, path} from './common.js';

const rect = (x, y, w, h, fill, stroke = 'none') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}" stroke-width="3"/>`;

export default {
  bag: {
    hook: 'The dirt is the filter.',
    draw: ({back}) => [
      rect(280, 40, 22, 160, '#d1d5db', INK),
      dot(80, 70, AMBER, 14),
      dot(120, 120, AMBER, 7),
      dot(90, 165, AMBER, 3),
      arrow(150, 120, 260, 120, BLUE, {w: 6}),
      label(470, 115, 'which device?', INK, 28),
      back(rect(255, 40, 25, 160, AMBER), label(470, 160, 'fabric filter', GREEN, 32)),
    ],
  },
  deutsch: {
    hook: 'Square what gets through.',
    draw: ({back}) => [
      box(50, 80, 120, 70, 'area A', 'info'),
      label(200, 115, '→', INK, 40),
      label(280, 115, '90 %', INK, 34),
      box(370, 80, 200, 70, 'area 2A', 'info'),
      label(470, 185, '?', AMBER, 40),
      back(rect(410, 148, 120, 66, '#ffffff'), label(470, 185, '99 %', GREEN, 36)),
    ],
  },
  resist: {
    hook: 'Charge that will not leak away.',
    draw: ({back}) => [
      rect(480, 30, 24, 170, '#9ca3af', INK),
      rect(430, 60, 50, 110, AMBER),
      label(230, 60, 'very resistive dust', INK, 28),
      arrow(150, 120, 400, 120, BLUE, {w: 6}),
      label(230, 175, 'collection?', AMBER, 30),
      back(rect(150, 150, 170, 55, '#ffffff'), label(230, 175, 'falls', RED, 36)),
    ],
  },
  absorb: {
    hook: 'B for bath.',
    draw: ({back}) => [
      rect(250, 30, 140, 170, '#dbeafe', INK),
      arrow(320, 40, 320, 90, BLUE, {w: 6}),
      arrow(320, 195, 320, 140, GRAY, {w: 6}),
      label(140, 60, 'liquid in', BLUE, 24),
      label(140, 180, 'gas in', GRAY, 24),
      label(510, 115, 'name?', AMBER, 30),
      back(rect(440, 90, 150, 50, '#ffffff'), label(510, 115, 'absorption', GREEN, 30)),
    ],
  },
  breakthrough: {
    hook: 'Leave before it leaks.',
    draw: ({back}) => [
      line(60, 185, 580, 185, INK, {w: 3}),
      line(60, 140, 580, 140, GRAY, {w: 3, d: 1}),
      path('M60 180 L300 178 C380 175 400 50 540 40', 'none', BLUE, 5),
      label(140, 120, 'limit', GRAY, 24),
      label(200, 50, 'switch when?', AMBER, 30),
      back(line(340, 30, 340, 185, GREEN, {w: 5}), label(340, 210, 'here', GREEN, 26)),
    ],
  },
  three: {
    hook: 'Hot, long, mixed.',
    draw: ({back}) => [
      path('M90 180 C40 130 110 110 100 50 C160 90 200 130 150 180 Z', '#fdba74', RED, 4),
      box(240, 40, 150, 55, 'T…', 'gray'),
      box(240, 110, 150, 55, 'T…', 'gray'),
      box(420, 75, 150, 55, 'T…', 'gray'),
      back(box(240, 40, 150, 55, 'temperature', 'good'), box(240, 110, 150, 55, 'time', 'good'), box(420, 75, 150, 55, 'turbulence', 'good')),
    ],
  },
  catalytic: {
    hook: 'Pay now, burn less.',
    draw: ({back}) => [
      box(60, 60, 220, 90, 'thermal', 'warn'),
      box(360, 60, 220, 90, 'catalytic', 'info'),
      label(470, 185, 'fuel? cost?', AMBER, 28),
      back(rect(360, 162, 230, 50, '#ffffff'), label(470, 185, 'less fuel, dearer', GREEN, 28)),
    ],
  },
};

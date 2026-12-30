import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, box, circle, dot, label, line, path} from './common.js';

const rect = (x, y, w, h, fill, stroke = 'none') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}" stroke-width="3"/>`;
const soil = rect(40, 80, 440, 140, '#d6b98c');

export default {
  vapor: {
    hook: 'Volatile, and the air can get through.',
    draw: ({back}) => [
      soil,
      rect(250, 30, 20, 130, '#9ca3af', INK),
      arrow(150, 150, 235, 150, BLUE, {w: 5}),
      arrow(370, 150, 285, 150, BLUE, {w: 5}),
      arrow(260, 100, 260, 20, INK, {w: 4}),
      label(550, 120, 'for what?', AMBER, 26),
      back(rect(490, 85, 140, 100, '#ffffff'), label(560, 115, 'volatiles', GREEN, 28), label(560, 155, 'loose soil', GREEN, 26)),
    ],
  },
  trap: {
    hook: 'Locked in, not gone.',
    draw: ({back}) => [
      rect(170, 60, 300, 150, '#9ca3af', INK),
      dot(230, 110, RED, 9),
      dot(310, 165, RED, 9),
      dot(400, 105, RED, 9),
      dot(360, 135, RED, 9),
      label(320, 30, 'what happens to them?', AMBER, 26),
      back(rect(160, 5, 320, 45, '#ffffff'), label(320, 30, 'held in place', GREEN, 32)),
    ],
  },
  desorb: {
    hook: 'Boil off, then catch.',
    draw: ({back}) => [
      box(160, 100, 260, 80, 'heated soil', 'warn'),
      arrow(290, 90, 290, 30, GRAY, {w: 6}),
      arrow(230, 90, 230, 45, GRAY, {w: 4}),
      label(500, 50, 'destroyed?', AMBER, 28),
      back(rect(425, 22, 190, 62, '#ffffff'), label(515, 50, 'no, driven off', GREEN, 26)),
    ],
  },
  fines: {
    hook: 'Dirt sticks to the small stuff.',
    draw: ({back}) => [
      circle(120, 130, 45, '#d1d5db', INK, 3),
      circle(220, 160, 35, '#d1d5db', INK, 3),
      circle(330, 170, 7, AMBER),
      circle(350, 155, 7, AMBER),
      circle(372, 172, 7, AMBER),
      circle(393, 158, 7, AMBER),
      label(320, 40, 'which holds the contaminant?', INK, 26),
      back(circle(362, 164, 48, 'none', RED, 5), label(500, 120, 'fines', RED, 34)),
    ],
  },
  vent: {
    hook: 'Just a breath.',
    draw: ({back}) => [
      soil,
      rect(120, 30, 16, 120, '#9ca3af', INK),
      arrow(140, 140, 210, 140, BLUE, {w: 3}),
      circle(270, 150, 14, GREEN),
      circle(320, 180, 14, GREEN),
      circle(370, 140, 14, GREEN),
      label(330, 40, 'how much air?', AMBER, 28),
      back(rect(220, 15, 240, 50, '#ffffff'), label(340, 40, 'only a little', GREEN, 32)),
    ],
  },
  monitor: {
    hook: 'Watch it happen.',
    draw: ({back}) => [
      soil,
      rect(130, 40, 14, 130, '#9ca3af', INK),
      rect(260, 40, 14, 130, '#9ca3af', INK),
      rect(390, 40, 14, 130, '#9ca3af', INK),
      label(550, 120, 'needs?', AMBER, 30),
      back(rect(490, 80, 140, 110, '#ffffff'), label(560, 115, 'model +', GREEN, 28), label(560, 155, 'monitor', GREEN, 28)),
    ],
  },
  plant: {
    hook: 'Phyto is plant.',
    draw: ({back}) => [
      rect(40, 140, 400, 80, '#d6b98c'),
      line(220, 140, 220, 80, '#92400e', {w: 10}),
      circle(220, 55, 40, GREEN),
      line(220, 140, 180, 195, '#92400e', {w: 4}),
      line(220, 140, 260, 200, '#92400e', {w: 4}),
      dot(160, 180, RED, 7),
      dot(285, 190, RED, 7),
      label(520, 100, 'name?', AMBER, 32),
      back(rect(445, 75, 190, 50, '#ffffff'), label(540, 100, 'phyto-', GREEN, 32)),
    ],
  },
};

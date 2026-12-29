import {t, box, line, arrow, curve, cross, tick, dot, person, disk, folder, lock, INK, GRAY, RED, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  'import-turtle': {
    hook: 'import = open the toolbox. Nothing is drawn yet.',
    draw: ({q}) => [box(30, 80, 220, 90, 'import turtle', 'info', {m: 1, z: 23}), arrow(256, 125, 323, 125), q(330, 40, 290, 170, box(330, 40, 290, 170, 'toolbox is open\n\ncircle()  penup()\ngoto()  color()', 'good', {z: 22}))],
  },
  'circle-radius': {
    hook: 'The number goes from the middle to the edge.',
    draw: ({q}) => [t(170, 130, 'turtle.circle(100)', {m: 1, b: 1, z: 22}), `<circle cx="470" cy="125" r="100" fill="#e7f0fd" stroke="${BLUE}" stroke-width="4"/>`, dot(470, 125, INK, 6), line(470, 125, 570, 125, GREEN, {w: 4}), q(480, 75, 80, 42, t(520, 108, '100', {b: 1, z: 28, c: GREEN}))],
  },
  'penup': {
    hook: 'Pen up: the turtle walks, no ink.',
    draw: ({q}) => [t(20, 80, 'pendown()', {m: 1, b: 1, z: 20, a: 'start'}), line(190, 73, 560, 73, BLUE, {w: 6}), dot(580, 73, GREEN, 14), t(20, 185, 'penup()', {m: 1, b: 1, z: 20, a: 'start'}), q(185, 145, 370, 65, t(370, 185, 'moves, but no line', {z: 21, c: GRAY})), dot(580, 178, GREEN, 14)],
  },
  'turtle-color': {
    hook: 'color = which ink is in the pen.',
    draw: ({q}) => [t(180, 130, 'turtle.color("yellow")', {m: 1, b: 1, z: 20}), arrow(325, 124, 373, 124), q(380, 70, 240, 110, line(395, 105, 605, 105, '#eab308', {w: 12}), t(500, 155, 'the line color', {b: 1, z: 21}))],
  },
};

import {t, box, line, arrow, curve, cross, tick, dot, person, disk, folder, lock, INK, GRAY, RED, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  'no-display': {
    hook: 'A window needs a screen. The judge has only text.',
    draw: (p) => p.rows([['your computer', 'has a screen:\nwindow opens', 'gray', ''], ['this sandbox', 'no display:\ntext output only', 'bad']]),
  },
  'game-loop': {
    hook: 'Move, draw, repeat. Like a flip book.',
    draw: ({q}) => [t(320, 45, 'each turn', {b: 1, z: 22}), q(50, 85, 230, 85, box(50, 85, 230, 85, '1  update positions', 'info', {z: 22})), arrow(286, 127, 353, 127), q(360, 85, 230, 85, box(360, 85, 230, 85, '2  draw new frame', 'good', {z: 22})), curve('M475 178 C475 235 165 235 165 180'), t(320, 212, 'repeat', {z: 18})],
  },
  'remove-alien': {
    hook: 'remove takes out the value, not the place.',
    draw: ({q, cells}) => [cells(['2', '5', '8'], {x: 120, y: 30, w: 406, h: 65, idx: false}), t(320, 130, 'aliens.remove(5)', {m: 1, b: 1, z: 22}), q(200, 155, 240, 70, box(200, 155, 240, 70, '[2, 8]', 'good', {m: 1, z: 28}))],
  },
  'in-list': {
    hook: 'in = is it in there?',
    draw: ({q, cells}) => [t(110, 85, 'shot_col = 5', {m: 1, b: 1, z: 20}), arrow(190, 78, 248, 78), cells(['2', '5', '8'], {x: 255, y: 45, w: 370, h: 70, idx: false, hit: [1]}), q(130, 155, 380, 65, box(130, 155, 380, 65, 'True: an alien is in that column', 'good', {z: 22}))],
  },
};

import {t, box, line, arrow, curve, cross, tick, dot, person, disk, folder, lock, INK, GRAY, RED, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  'send-before-next': {
    hook: 'Wake it first with next(g). Then you can talk to it.',
    draw: (p) => p.rows([['g = coro()', 'created, not at\na yield yet', 'gray', ''], ['g.send(1)', 'TypeError', 'bad'], ['next(g)  g.send(1)', 'works: it waits\nat a yield', 'good']]),
  },
  'close-exit': {
    hook: 'close() drops GeneratorExit at the yield. Clean up and leave.',
    draw: ({q}) => [box(20, 85, 150, 80, 'g.close()', 'info', {m: 1, z: 21}), arrow(175, 125, 213, 125, RED), q(220, 85, 210, 80, box(220, 85, 210, 80, 'GeneratorExit', 'bad', {m: 1, z: 21})), arrow(435, 125, 473, 125), box(480, 85, 140, 80, 'waiting\nat yield', 'gray', {z: 20})],
  },
};

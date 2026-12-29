import {box} from '../kit.js';

export default {
  'while-count': {
    hook: 'Count the visits: 0, 1, 2. Three.',
    draw: (p) => p.rows([['i = 0, 1, 2', 'i < 3: print', 'info', ''], ['i = 3', 'stop', 'bad'], ['prints', '3 times', 'good']], {z: 22, m: 0}),
  },
  'infinite-loop': {
    hook: 'Nobody moves i, so the loop never leaves.',
    draw: ({q, term}) => [term(20, 41, 370, 168, ['int i = 0;', 'while (i < 3) {', '  print(i);', '}'], {z: 20}), q(410, 75, 210, 100, box(410, 75, 210, 100, 'i++ is missing:\ni stays 0 forever', 'bad', {z: 21}))],
  },
};

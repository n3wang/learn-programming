import {box} from '../kit.js';

export default {
  'one-branch': {
    hook: 'One door only: the first that opens.',
    draw: ({q, term}) => [term(20, 59, 370, 132, ['if (x > 10) A();', 'else if (x > 5) B();', 'else C();'], {z: 20}), q(410, 75, 210, 100, box(410, 75, 210, 100, 'exactly one\nruns', 'good', {z: 21}))],
  },
  'which-branch': {
    hook: 'Go down the list, stop at the first true.',
    draw: (p) => p.rows([['8 > 10 ?', 'false: next', 'bad'], ['8 > 5 ?', 'true: B()', 'good'], ['else', 'skipped', 'gray']], {z: 22}),
  },
};

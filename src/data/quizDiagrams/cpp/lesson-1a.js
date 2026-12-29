import {box} from '../kit.js';

export default {
  'int-main': {
    hook: 'The program always comes in by the main door.',
    draw: ({q, term}) => [term(20, 41, 370, 168, ['#include <iostream>', 'using namespace std;', '{?|int main()} {', '  return 0; }'], {z: 20}), q(410, 75, 210, 100, box(410, 75, 210, 100, 'starts here', 'good', {z: 21}))],
  },
  'int-type': {
    hook: 'int = integer: no point.',
    draw: (p) => p.rows([['double', '3.14', 'gray'], ['string', '"hi"', 'gray'], ['int', '42', 'good', 'b']], {rm: 1, z: 23}),
  },
  'include-iostream': {
    hook: 'io = in and out.',
    draw: ({q, chain}) => [chain([['#include\n<iostream>', 'info', 0, {m: 1, z: 21}], ['cin and cout\nare ready', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
};

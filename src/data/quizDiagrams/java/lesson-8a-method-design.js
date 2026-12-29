import {t, box} from '../kit.js';

export default {
  'period-date': {
    hook: 'You kept a key to my house.',
    draw: ({q, chain}) => [chain([['Date end', 'info', 0, {m: 1, z: 21}], ['this.end = end', 'gray', 0, {m: 1, z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'end.setYear(78): broken', 'bad', {m: 1, z: 21}))],
  },
  'copy-then-check': {
    hook: 'Copy first, then check the copy.',
    draw: (p) => p.rows([['check, then copy', 'changed in between!', 'bad'], ['copy, then check the copy', 'nobody can touch it', 'good', 'b']], {m: 0, z: 20}),
  },
  'overload-compile-time': {
    hook: 'Overload: the compiler reads the label.',
    draw: ({q, term}) => [term(20, 77, 370, 96, ['for (Collection<?> c : arrays)', '  classify(c);'], {z: 20}), q(410, 75, 210, 100, box(410, 75, 210, 100, '3 times classify(\nCollection):\n"Unknown"', 'good', {z: 21}))],
  },
  'list-set-remove': {
    hook: 'List: position. Set: thing.',
    draw: ({q}) => [box(30, 30, 270, 60, '[-3, -2, -1, 0, 1, 2]', 'info', {m: 1, z: 19}), box(340, 30, 270, 60, '{-3, -2, -1, 0, 1, 2}', 'info', {m: 1, z: 19}), t(165, 120, 'list.remove(i)', {m: 1, b: 1, z: 19}), t(475, 120, 'set.remove(i)', {m: 1, b: 1, z: 19}), q(30, 140, 270, 80, box(30, 140, 270, 80, 'by index:\n[-2, 0, 2]', 'bad', {z: 20})), q(340, 140, 270, 80, box(340, 140, 270, 80, 'by value:\n{-3, -2, -1}', 'good', {z: 20}))],
  },
};

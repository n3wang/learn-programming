import {box, arrow} from '../kit.js';

export default {
  'reference-counting': {
    hook: 'One text, many readers, a counter on the door.',
    draw: ({q}) => [...['s1', 's2', 's3'].map((s, i) => box(20, 28 + i * 70, 100, 54, s, 'info', {m: 1, z: 22}) + arrow(125, 55 + i * 70, 233, 125)), q(240, 80, 180, 90, box(240, 80, 180, 90, '"hello"\ncount 3', 'good', {m: 1, z: 22})), q(440, 80, 180, 90, box(440, 80, 180, 90, '1 copy, not 3;\n0 = deleted', 'gray', {z: 20}))],
  },
  'cow-when-copy': {
    hook: 'Share until somebody writes.',
    draw: (p) => p.rows([['b = a', 'shared', 'info'], ['read b', 'shared', 'info'], ['write b', 'now a real copy', 'good']], {z: 22, m: 0}),
  },
  'cow-unshareable': {
    hook: 'You gave out a key, so do not share the room.',
    draw: ({q, chain}) => [chain([['char& r\n= s[0]', 'info', 0, {m: 1, z: 21}], ['t = s\n(shared)', 'gray', 0, {z: 21}], ['r = \'X\'', 'warn', 0, {m: 1, z: 21}], ['s and t\nchange', 'bad', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'mark it unshareable', 'good', {z: 21}))],
  },
  'proxy-read-write': {
    hook: 'Reading and writing ring two different bells.',
    draw: (p) => p.rows([['c = s[1];', 'operator char()', 'good'], ['s[1] = \'x\';', 'proxy operator=', 'good']], {z: 22, rm: 1}),
  },
  'proxy-limits': {
    hook: 'The stand-in is not the star.',
    draw: (p) => p.rows([['c = s[1]', 'works', 'info'], ['char* p = &s[1]', 'a proxy pointer', 'bad'], ['f(s[1]) + conversion', 'only one is allowed', 'bad']], {z: 20}),
  },
  'double-dispatch': {
    hook: 'Two calls, two types.',
    draw: ({q, chain}) => [chain([['a.hit(b)', 'info', 0, {m: 1, z: 21}], ['type of a', 'good', 1, {z: 21}], ['b.hitBy\n(*this)', 'good', 1, {m: 1, z: 21}], ['type of b', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'two-calls-drawback': {
    hook: 'One new guest, and everyone must be introduced.',
    draw: ({q}) => [...['Ship', 'Rock', 'Station'].map((s, i) => box(20 + i * 150, 40, 130, 60, s, 'gray', {z: 20})), box(490, 40, 130, 60, '+ Alien', 'good', {z: 21}), q(20, 130, 600, 80, box(20, 140, 600, 65, 'every class needs a new hitBy(Alien&)', 'bad', {z: 21}))],
  },
};

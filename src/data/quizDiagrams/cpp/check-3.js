import {t, box, arrow} from '../kit.js';

export default {
  'cow-write': {
    hook: 'Only the writer pays.',
    draw: ({q}) => [t(20, 34, "b[0] = 'j'", {a: 'start', m: 1, b: 1, z: 21}), box(20, 55, 90, 60, 'a', 'info', {m: 1, z: 24}), box(20, 150, 90, 60, 'b', 'info', {m: 1, z: 24}), arrow(115, 85, 213, 85), box(220, 55, 220, 60, '"hello"', 'gray', {m: 1, z: 23}), q(115, 145, 325, 70, arrow(118, 180, 213, 180), box(220, 150, 220, 60, '"jello"', 'good', {m: 1, z: 23})), q(460, 55, 160, 60, box(460, 55, 160, 60, 'refCount 1', 'gray', {z: 20}))],
  },
  'ship-asteroid': {
    hook: 'Two objects crash: both types decide.',
    draw: ({q}) => [t(340, 34, 'Ship        Asteroid', {b: 1, z: 19}), t(110, 95, 'Ship', {b: 1, z: 19}), t(110, 170, 'Asteroid', {b: 1, z: 19}), box(190, 55, 140, 66, 'bump', 'gray', {z: 20}), box(350, 55, 140, 66, 'boom', 'warn', {z: 20}), box(190, 130, 140, 66, 'boom', 'gray', {z: 20}), box(350, 130, 140, 66, 'crack', 'gray', {z: 20}), q(500, 55, 125, 141, box(500, 55, 125, 141, 'row:\n1st type\n\ncolumn:\n2nd type', 'good', {z: 19}))],
  },
  'use-count': {
    hook: 'Three owners, count three.',
    draw: ({q}) => [...['a', 'b', 'c'].map((s, i) => box(20, 28 + i * 70, 110, 54, s, 'info', {m: 1, z: 23}) + arrow(135, 55 + i * 70, 233, 125)), box(240, 85, 160, 80, 'one object', 'gray', {z: 21}), q(420, 80, 200, 90, box(420, 80, 200, 90, 'use_count()\n= 3', 'good', {z: 23}))],
  },
  'cache-weak': {
    hook: 'A cache should remember, not hold on.',
    draw: (p) => p.rows([['shared_ptr', 'the cache keeps it alive', 'bad'], ['weak_ptr', 'lock(): the\nobject, or nullptr', 'good', 'b']], {z: 20}),
  },
  'no-cow-string': {
    hook: 'A handed-out reference can write behind your back.',
    draw: ({q, chain}) => [chain([['char& r\n= a[0]', 'info', 0, {m: 1, z: 21}], ['b = a\n(shared)', 'gray', 0, {z: 21}], ['r = \'X\'', 'warn', 0, {m: 1, z: 21}], ['b changes\ntoo', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'proxy-erase': {
    hook: 'The proxy sees the 0 and throws the entry away.',
    draw: ({q, chain}) => [chain([['sparse[5]', 'info', 0, {m: 1, z: 21}], ['proxy', 'good', 1, {z: 21}], ['operator=(0)', 'gray', 0, {m: 1, z: 21}], ['entry\nerased', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'auto-proxy': {
    hook: 'auto keeps the wrapping paper.',
    draw: (p) => p.rows([['auto x = v[0];', 'a proxy into v', 'bad'], ['bool x = v[0];', 'a real value', 'good']], {heads: ['vector<bool> v', ''], z: 22}),
  },
  'collision-table': {
    hook: 'A table grows by one row. Classes need surgery.',
    draw: (p) => p.rows([['virtual calls', 'every class must change', 'bad'], ['table (type, type) → f', 'add a row', 'good', 'b']], {m: 0, z: 21}),
  },
  'override-typo': {
    hook: 'override = "check my spelling, please".',
    draw: ({q, term}) => [term(20, 77, 370, 96, ['virtual void draw();', 'void drwa() {?|override};'], {z: 20}), q(410, 75, 210, 100, box(410, 75, 210, 100, 'typo: compile\nerror', 'good', {z: 21}))],
  },
  'abstract-base': {
    hook: 'Parents abstract, children concrete.',
    draw: ({q}) => [q(210, 20, 220, 65, box(210, 20, 220, 65, 'AbstractA', 'good', {m: 1, z: 21})), arrow(180, 155, 270, 90), arrow(460, 155, 370, 90), box(60, 160, 200, 60, 'A', 'info', {m: 1, z: 23}), box(380, 160, 200, 60, 'B', 'info', {m: 1, z: 23})],
  },
  'extern-c-header': {
    hook: 'C knows plain names only.',
    draw: ({q, term}) => [term(20, 59, 370, 132, ['{?|extern "C"} {', '  #include "clib.h"', '}'], {z: 20}), q(410, 75, 210, 100, box(410, 75, 210, 100, 'no name\nmangling', 'good', {z: 21}))],
  },
  'unique-replaces-auto': {
    hook: 'auto_ptr is gone, unique_ptr has its chair.',
    draw: (p) => p.rows([['auto_ptr', '"copy" stole\nthe object', 'bad'], ['unique_ptr', 'must say std::move', 'good', 'b']], {z: 22}),
  },
};

import {box} from '../kit.js';

export default {
  'slowest-stage': {
    hook: 'The slowest one sets the speed.',
    draw: ({q, cells}) => [cells(['1 ns', '1 ns', '3 ns', '1 ns'], {y: 55, h: 64, hit: [2], idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'one result each 3 ns', 'good', {z: 21}))],
  },
  'too-many-stages': {
    hook: 'More steps, more to throw away.',
    draw: (p) => p.rows([['one instruction', 'takes longer in all', 'bad'], ['wrong guess', 'more steps are lost', 'bad']], {m: 0}),
  },
  'data-dependency': {
    hook: 'Wait until the egg is boiled.',
    draw: ({q, chain}) => [chain([['imul makes x', 'info', 0, {z: 21}], ['wait', 'bad', 1, {z: 21}], ['add reads x', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'reorder-when': {
    hook: 'Before the trip, or on the road.',
    draw: (p) => p.rows([['compiler', 'reorders before:\ncompile time', 'good'], ['CPU', 'reorders while running', 'good']], {m: 0}),
  },
  'mispredict-depth': {
    hook: 'The longer the wrong road, the longer back.',
    draw: (p) => p.rows([['5 stages', 'about 5 lost', 'info'], ['20 stages', 'about 20 lost', 'bad']], {m: 0}),
  },
  'float-predication': {
    hook: 'One gives infinity, one blows up.',
    draw: (p) => p.rows([['1 / 0 with int', 'crash', 'bad'], ['1.0 / 0.0 with float', 'inf: go on,\nthrow it away', 'good']], {m: 0}),
  },
  'predication-cost': {
    hook: 'Cook both, serve one.',
    draw: (p) => p.rows([['branch', 'may guess wrong', 'warn'], ['predication', 'no guess, but does both', 'good']], {m: 0}),
  },
  'one-fpu': {
    hook: 'Two cars, one bridge.',
    draw: (p) => p.rows([['int, int', 'together', 'good'], ['float, float', 'one waits: only 1 FPU', 'bad']], {m: 0}),
  },
  'superscalar-vliw': {
    hook: 'Who makes the plan?',
    draw: (p) => p.rows([['superscalar', 'the chip, while running', 'good'], ['VLIW', 'the compiler, before', 'good']], {m: 0}),
  },
  'risc-superscalar': {
    hook: 'Small tools: room for two.',
    draw: (p) => p.rows([['CISC', 'big parts, twice is dear', 'bad'], ['RISC', 'small parts, twice is ok', 'good']], {m: 0}),
  },
};

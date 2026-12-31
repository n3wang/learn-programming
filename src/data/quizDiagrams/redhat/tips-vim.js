import {t, box, arrow, curve, cross, GRAY, RED, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  smartcase: {
    hook: 'A capital in the pattern says: I mean it.',
    draw: (p) => [p.rows([
      ['/error', 'error  Error  ERROR', 'info', ''],
      ['/Error', 'Error only'],
    ], {lw: 180, rm: 1, heads: ['you type', 'it finds']})],
  },
  modes: {
    hook: 'n = normal, i = insert, v = visual, t = terminal.',
    draw: (p) => [t(320, 24, 'The first letter is the mode', {z: 18, b: 1}), p.cards([
      {top: 'normal', big: 'n', sub: 'nnoremap'},
      {top: 'typing\ntext', big: 'i', sub: 'inoremap', hit: 1},
      {top: 'selection', big: 'v', sub: 'vnoremap'},
      {top: 'terminal', big: 't', sub: 'tnoremap'},
    ], {y: 38, h: 200, mark: true})],
  },
  nore: {
    hook: 'nore = no recursion: what you write is what runs.',
    draw: ({q}) => [
      t(120, 40, 'nmap j gj  and  nmap gj j', {m: 1, z: 15, a: 'start'}),
      box(60, 70, 120, 55, 'j', 'info', {m: 1, z: 26}), box(440, 70, 120, 55, 'gj', 'warn', {m: 1, z: 26}),
      arrow(185, 85, 435, 85, AMBER), arrow(435, 112, 185, 112, AMBER), q(235, 135, 170, 45, t(320, 165, 'loops forever', {c: RED, b: 1, z: 18})),
      q(140, 195, 360, 45, box(140, 195, 360, 45, 'nnoremap: expands once', 'good', {z: 18})),
    ],
  },
  pack: {
    hook: 'start starts by itself; opt is optional until packadd.',
    draw: ({q}) => [
      box(20, 40, 250, 70, 'pack/x/start/NAME', 'good', {m: 1, z: 17}), box(20, 150, 250, 70, 'pack/x/opt/demo', 'gray', {m: 1, z: 17}),
      box(460, 90, 160, 80, 'running vim', 'info', {z: 18}), arrow(275, 75, 455, 110, GREEN), t(365, 62, 'at startup', {c: GREEN, b: 1}),
      arrow(275, 185, 455, 150, BLUE, {d: 1}), q(295, 185, 150, 45, t(370, 214, 'packadd demo', {m: 1, b: 1, c: BLUE, z: 17})),
    ],
  },
  'ctrl-s': {
    hook: 'S = Stop the screen, Q = Quit stopping.',
    draw: ({q, back}) => [
      box(30, 80, 150, 90, 'Ctrl+S\nXOFF', 'warn', {z: 20}), arrow(185, 125, 240, 125), box(250, 80, 160, 90, 'output frozen\n(vim still alive)', 'bad', {z: 17}),
      arrow(415, 125, 465, 125, GREEN), q(470, 80, 140, 90, box(470, 80, 140, 90, 'Ctrl+Q\nXON', 'good', {z: 20})),
      back(t(320, 215, 'stty -ixon turns flow control off', {c: GRAY, m: 1, z: 16})),
    ],
  },
  'who-set': {
    hook: 'verbose tells you who to blame.',
    draw: (p) => [p.term(40, 50, 560, 150, [':{?|verbose} set tabstop?', '  tabstop=8', '        Last set from {y|/usr/share/vim/.../x.vim}'])],
  },
};

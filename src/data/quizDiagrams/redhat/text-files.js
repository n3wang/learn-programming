import {t, box, line, arrow, curve, cross, tick, dot, person, lock, key, disk, folder, INK, GRAY, RED, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  'vim-order': {
    hook: 'Open, go, insert, type, Escape, write-quit.',
    draw: (p) => p.steps([
      ['vim notes.txt', 'file'],
      ['G\nlast line', 'bottom'],
      ['o\nnew line below\n(insert mode)', 'new-line'],
      ['type the text', 'keyboard'],
      ['Esc\ncommand mode', 'terminal'],
      [':wq\nsave and quit', 'save'],
    ]),
  },
  'append': {
    hook: '> wipes and writes. >> adds after: two arrows, two contents.',
    draw: ({q}) => [
      t(320, 28, 'log.txt already holds: line 1, line 2', {z: 17, b: 1}),
      q(40, 85, 100, 60, t(90, 130, '>', {m: 1, b: 1, z: 48, c: RED})), arrow(145, 115, 175, 115), box(180, 55, 130, 130, 'Tue Jan 6', 'bad', {m: 1, z: 18}), t(245, 215, 'old lines lost', {c: RED, b: 1, z: 16}),
      q(340, 85, 100, 60, t(390, 130, '>>', {m: 1, b: 1, z: 48, c: GREEN})), arrow(445, 115, 475, 115), box(480, 55, 140, 130, 'line 1\nline 2\nTue Jan 6', 'good', {m: 1, z: 18}), t(550, 215, 'date added', {c: GREEN, b: 1, z: 16}),
    ],
  },
  'pipe-stdout': {
    hook: 'The pipe carries stream 1 only. Stream 2 needs its own route.',
    draw: ({q}) => [
      box(20, 80, 120, 90, 'cmd', 'info', {m: 1, z: 26}), arrow(145, 100, 395, 65, GREEN, {w: 5}), arrow(145, 150, 395, 190, RED, {w: 5}),
      q(180, 22, 150, 40, t(255, 50, '1  stdout', {b: 1, z: 20, c: GREEN})), q(180, 194, 150, 40, t(255, 222, '2  stderr', {b: 1, z: 20, c: RED})),
      box(405, 30, 215, 75, '|  wc -l', 'good', {m: 1, z: 24}), box(405, 150, 215, 75, '/dev/null', 'bad', {m: 1, z: 22}),
    ],
  },
  'sort-truncate': {
    hook: 'The shell opens (and empties) the file before sort wakes up.',
    draw: ({q, term, chain}) => [
      term(120, 12, 400, 50, ['$ sort names.txt > names.txt'], {z: 22}),
      chain([['names.txt\n50 names', 'info'], ['① shell sees >\nempties the file', 'bad', 1], ['② sort starts\nreads nothing', 'warn', 1], ['names.txt\nempty', 'bad']], {y: 100, h: 90, gap: 26}),
      t(320, 225, 'safe: sort -o names.txt names.txt', {m: 1, z: 16, c: GRAY}),
    ],
  },
  'vim-mode': {
    hook: 'Letters doing strange things? They are commands. Press i to type.',
    draw: ({q}) => [
      q(30, 70, 240, 110, box(30, 70, 240, 110, 'COMMAND mode\nx deletes, d cuts', 'warn', {z: 20})), box(370, 70, 240, 110, 'INSERT mode\nletters are text', 'good', {z: 20}),
      arrow(275, 105, 362, 105, GREEN, {w: 4}), t(318, 92, 'i', {m: 1, b: 1, z: 24}), arrow(365, 150, 280, 150, GRAY, {w: 4}), t(320, 178, 'Esc', {b: 1, z: 18}),
      t(150, 40, 'you press keys, odd things happen', {z: 15, c: RED, b: 1}), t(150, 220, 'Vim starts here', {c: GRAY, z: 16}),
    ],
  },
  'quit-force': {
    hook: '! = I mean it! Leave and throw the changes away.',
    draw: (p) => p.cards([
      {top: 'save', big: ':w', sub: 'write'},
      {top: 'save and leave', big: ':wq', sub: 'write + quit'},
      {top: 'leave if\nnothing changed', big: ':q', sub: 'refuses otherwise'},
      {top: 'leave, drop\nthe changes', big: ':q!', sub: 'forced', hit: 1},
    ], {mark: true}),
  },
};

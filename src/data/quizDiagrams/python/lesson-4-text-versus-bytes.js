import {t, box, line, arrow, curve, cross, tick, dot, person, disk, folder, lock, INK, GRAY, RED, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  'encode-returns': {
    hook: 'ENcode: from human to machine. DEcode: back.',
    draw: ({q}) => [box(30, 80, 200, 90, "str\n'café'", 'info', {m: 1, z: 22}), arrow(238, 105, 402, 105), t(320, 92, '.encode()', {m: 1, b: 1, z: 18}), arrow(402, 148, 238, 148, GRAY), t(320, 175, '.decode()', {m: 1, z: 18, c: GRAY}), q(410, 80, 200, 90, box(410, 80, 200, 90, "bytes\nb'caf\\xc3\\xa9'", 'good', {m: 1, z: 20}))],
  },
  'e-acute-length': {
    hook: 'One letter on screen, two bytes on disk.',
    draw: ({q}) => [box(30, 75, 130, 100, 'é', 'info', {z: 50}), arrow(170, 100, 263, 70), arrow(170, 150, 263, 180), q(270, 30, 350, 75, box(270, 30, 350, 75, 'str: 1 character', 'good', {z: 22})), q(270, 145, 350, 75, box(270, 145, 350, 75, 'UTF-8: c3 a9 = 2 bytes', 'good', {z: 22}))],
  },
  'bytes-index': {
    hook: 'Pick one byte: you get a number.',
    draw: (p) => p.rows([['b"ab"[0]', '97   an int', 'good'], ['"ab"[0]', '"a"   a str', 'gray', '']], {z: 24}),
  },
  'bytes-slice': {
    hook: 'A slice of bread is still bread.',
    draw: (p) => p.rows([['b"ab"[0]', '97', 'gray', ''], ['b"ab"[:1]', 'b"a"   bytes', 'good']], {z: 24, rm: 1}),
  },
  'windows-encoding': {
    hook: 'Always say encoding="utf-8", or Windows will guess.',
    draw: (p) => p.rows([['open(f)', 'cafÃ©   guessed cp1252', 'bad'], ['open(f,\n  encoding="utf-8")', 'café', 'good', 'b']], {heads: ['UTF-8 file on Windows', 'you read']}),
  },
  'errors-ignore': {
    hook: 'ignore deletes without a word. replace leaves a "?".',
    draw: (p) => p.rows([["errors='strict'", 'UnicodeEncodeError', 'gray', ''], ["errors='ignore'", "b'So Paulo'   ã gone", 'bad'], ["errors='replace'", "b'S?o Paulo'", 'warn', 'b']], {heads: ["'São Paulo' to ascii", 'result'], z: 19}),
  },
  'nfc-equality': {
    hook: 'Two spellings of é. NFC makes them one.',
    draw: ({q}) => [box(20, 25, 200, 70, 'é\n1 code point', 'info', {z: 20}), box(20, 150, 200, 70, 'e + ´\n2 code points', 'info', {z: 20}), t(120, 130, 'not equal', {c: RED, b: 1, z: 18}), arrow(228, 60, 300, 105), arrow(228, 185, 300, 145), t(330, 60, 'NFC', {b: 1, z: 20}), q(310, 80, 310, 90, box(310, 80, 310, 90, 'same string:\n== is True', 'good', {z: 22}))],
  },
  'nfkc-risky': {
    hook: 'NFKC flattens: 4² becomes 42.',
    draw: (p) => p.rows([['4²', '42', 'bad'], ['½', '1⁄2', 'bad']], {z: 28, heads: ['stored text', 'after NFKC']}),
  },
  'combining-mark': {
    hook: 'Combining = a hat that needs a letter underneath.',
    draw: (p) => p.rows([['e', '0', 'gray', ''], ['space', '0', 'gray', ''], ['´  (acute accent mark)', 'nonzero: it sits\non another letter', 'good', 'b']], {heads: ['c', 'unicodedata.combining(c)']}),
  },
  'bytes-regex': {
    hook: 'A bytes pattern only speaks ASCII.',
    draw: (p) => p.rows([['r"\\w+"  on str', 'café: whole word', 'gray', ''], ['rb"\\w+"  on bytes', 'caf: stops at é', 'good']], {heads: ['pattern', 'matches in café']}),
  },
};

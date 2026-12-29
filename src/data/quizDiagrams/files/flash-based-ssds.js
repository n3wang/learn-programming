import {t, box} from '../kit.js';

export default {
  'page-life': {
    hook: 'Clean, write, full, old, wipe.',
    draw: ({steps}) => steps(['ERASED: ready', 'program the page', 'VALID: has data', 'INVALID: old data', 'erase the block']),
  },
  'garbage-steps': {
    hook: 'Find, save, wipe, free.',
    draw: ({steps}) => steps(['find a block with dead pages', 'copy the live\npages to the log', 'erase the block', 'mark it free']),
  },
  'erase-block': {
    hook: 'To fix one word, wipe the whole board.',
    draw: (p) => p.rows([['read', 'one page', 'good'], ['program', 'one page, only if erased', 'good'], ['erase', 'the whole block', 'warn']], {m: 0}),
  },
  'write-amplification': {
    hook: 'You write one, the chip writes three.',
    draw: ({q, chain}) => [chain([['client: 1 MB', 'info', 0, {z: 21}], ['FTL + garbage\ncollection', 'gray', 0, {z: 21}], ['flash: 3 MB', 'warn', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, '3 / 1 = 3', 'good', {m: 1, z: 21}))],
  },
  'log-ftl': {
    hook: 'Do not erase. Write on the next line.',
    draw: (p) => p.rows([['direct map', 'read, erase, write again', 'bad'], ['log + map', 'add at the end,\nchange the map', 'good']], {m: 0}),
  },
  'trim': {
    hook: 'Tell it what is trash.',
    draw: (p) => p.rows([['no TRIM', 'deleted data is copied\nagain and again', 'bad'], ['TRIM', 'FTL knows it is free', 'good']], {m: 0}),
  },
  'block-map': {
    hook: 'One small change, move the whole house.',
    draw: ({q, chain}) => [t(320, 38, 'block-level map, write one page', {b: 1, z: 21, w: 600}), chain([['page 2 is new', 'info', 0, {z: 21}], ['copy pages\n0, 1, 3 too', 'bad', 1, {z: 21}], ['new block', 'gray', 0, {z: 21}]], {y: 105, h: 80})],
  },
  'wear-leveling': {
    hook: 'Everyone must take a turn.',
    draw: ({rows, q}) => [rows([['hot block', 'erased 9000 times', 'warn'], ['cold block', 'erased 2 times', 'warn']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'move the cold data, so all wear the same', 'good', {z: 20}))],
  },
};

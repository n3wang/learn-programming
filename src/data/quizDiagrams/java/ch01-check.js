import {t, box, line, arrow, curve, cross, tick, dot, person, disk, folder, lock, INK, GRAY, RED, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  'hash-collision': {
    hook: 'Same bucket? They stand in line: a chain.',
    draw: ({q}) => [...[0, 1, 2].map((i) => box(20, 25 + i * 70, 130, 56, `bucket ${i}`, 'gray', {z: 19})), arrow(155, 123, 193, 123), box(200, 95, 120, 56, '"cat"', 'info', {m: 1, z: 20}), q(325, 95, 295, 56, arrow(325, 123, 363, 123), box(370, 95, 120, 56, '"emu"', 'good', {m: 1, z: 20})), q(200, 175, 420, 46, t(410, 206, 'collision: both kept in a chain', {b: 1, z: 20, c: GREEN}))],
  },
  'one-long-chain': {
    hook: 'One bucket for all = a plain list to walk.',
    draw: ({q}) => [box(20, 60, 120, 60, 'bucket 1', 'gray', {z: 19}), ...[0, 1, 2, 3].flatMap((i) => [arrow(142 + i * 118, 90, 160 + i * 118, 90), box(166 + i * 118, 60, 94, 60, ['k1', 'k2', '…', 'kn'][i], 'info', {m: 1, z: 20})]), q(180, 155, 280, 65, box(180, 155, 280, 65, 'walk them all: O(n)', 'bad', {z: 22}))],
  },
  'arraylist-grow': {
    hook: 'Full? Move to a house twice as big.',
    draw: ({q, cells}) => [t(20, 48, '8 slots, full', {a: 'start', b: 1, z: 18}), cells(['1', '2', '3', '4', '5', '6', '7', '8'], {x: 20, y: 60, w: 310, h: 50, idx: false}), arrow(175, 115, 175, 153), q(20, 158, 600, 58, cells(['1', '2', '3', '4', '5', '6', '7', '8', 'new', '', '', '', '', '', '', ''], {x: 20, y: 160, w: 606, h: 52, idx: false, style: 'good'})), q(350, 60, 270, 50, box(350, 60, 270, 50, 'copy all to a new array', 'info', {z: 18}))],
  },
  'string-concat-loop': {
    hook: 'Every + copies the whole string again.',
    draw: ({q}) => [t(20, 35, 'result + w', {m: 1, b: 1, z: 20, a: 'start'}), ...[90, 180, 270, 360].flatMap((w, i) => [box(20, 50 + i * 46, 90, 36, `pass ${i + 1}`, 'gray', {z: 16}), q(125, 50 + i * 46, 360, 36, box(125, 50 + i * 46, w, 36, 'copied', 'bad', {z: 16}))]), q(500, 50, 120, 174, box(500, 50, 120, 174, 'sum:\nO(n²)', 'bad', {z: 22}))],
  },
  'rotate-matrix': {
    hook: 'Clockwise: the top left corner slides to the top right.',
    draw: ({q}) => {
      const grid = (x0, c, r0) => Array.from({length: 16}, (_, i) => box(x0 + (i % 4) * 48, 30 + Math.floor(i / 4) * 48, 44, 44, i === r0 ? 'A' : '', i === r0 ? c : 'plain', {m: 1, z: 20}));
      return [grid(40, 'info', 0), arrow(250, 125, 353, 125), t(300, 110, '90°', {b: 1, z: 20}), q(370, 25, 200, 195, grid(375, 'good', 3)), q(230, 180, 130, 42, t(295, 208, '(0, 3)', {m: 1, b: 1, z: 22, c: GREEN}))];
    },
  },
};

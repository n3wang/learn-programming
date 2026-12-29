import {t, box} from '../kit.js';

export default {
  'pio-steps': {
    hook: 'Free? Data, command, done?',
    draw: ({steps}) => steps(['poll until not busy', 'write DATA', 'write COMMAND', 'poll until done']),
  },
  'ide-steps': {
    hook: 'Ready, address, command, data, IRQ, error.',
    draw: ({steps}) => steps(['wait until READY', 'sector\ncount + LBA', 'READ / WRITE\ncommand', 'data on DRQ', 'handle the IRQ', 'check ERROR']),
  },
  'bus-distance': {
    hook: 'Fast is short, slow can be long.',
    draw: (p) => p.rows([['memory bus', 'very near: fast, costly', 'good'], ['PCI', 'middle', 'info'], ['USB, SATA', 'far: slow, cheap,\nmany devices', 'info']], {m: 0}),
  },
  'polling': {
    hook: 'Ready? Ready? Ready?',
    draw: ({q, term}) => [term(20, 77, 370, 96, ['while (STATUS == BUSY)', '    ;  {r|// burns CPU}'], {z: 20}), q(410, 75, 210, 100, box(410, 75, 210, 100, 'polling', 'good', {z: 21}))],
  },
  'interrupt-overlap': {
    hook: 'Call me when it is done.',
    draw: ({rows, q}) => [rows([['disk', 'works for process A', 'info'], ['CPU', 'runs process B', 'good']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'then the interrupt wakes A', 'good', {z: 20}))],
  },
  'dma': {
    hook: 'A helper carries the boxes.',
    draw: (p) => p.rows([['PIO', 'CPU copies every word', 'bad'], ['DMA', 'engine copies, CPU\ndoes other work', 'good']], {m: 0}),
  },
  'mmio': {
    hook: 'The device lives at an address.',
    draw: ({q, chain}) => [t(320, 38, '*(0xFE00) = 1;', {b: 1, z: 21, w: 600, m: 1}), chain([['normal store', 'info', 0, {z: 21}], ['hardware\nroutes it', 'good', 1, {z: 21}], ['device register', 'info', 0, {z: 21}]], {y: 105, h: 80})],
  },
  'drivers-hide': {
    hook: 'One plug, many machines.',
    draw: ({q, chain}) => [chain([['file\nsystem', 'info', 0, {z: 21}], ['block\nlayer', 'gray', 0, {z: 21}], ['driver', 'good', 1, {z: 21}], ['the disk', 'gray', 0, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'only the driver knows the details', 'good', {z: 21}))],
  },
};

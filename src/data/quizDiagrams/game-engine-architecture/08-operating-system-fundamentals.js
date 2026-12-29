import {box} from '../kit.js';

export default {
  'privileged-cli': {
    hook: 'Do not touch the main switch.',
    draw: (p) => p.rows([['user program: cli', 'not allowed', 'bad'], ['kernel, ring 0: cli', 'allowed', 'good']], {m: 0}),
  },
  'system-call': {
    hook: 'Ask at the desk.',
    draw: ({q, chain}) => [chain([['program', 'info', 0, {z: 21}], ['kernel\ncall', 'good', 1, {z: 21}], ['kernel\ndoes it', 'good', 1, {z: 21}], ['program\ngoes on', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'interrupt-kinds': {
    hook: 'Someone rings, or you ring.',
    draw: (p) => p.rows([['hardware', 'a device, at any moment', 'good'], ['software', 'an instruction\nin the program', 'good']], {m: 0}),
  },
  'call-looks-normal': {
    hook: 'The switch is behind the wall.',
    draw: ({q, chain}) => [chain([['read(…)', 'info', 0, {z: 21}], ['puts arguments,\ninterrupts', 'good', 1, {z: 21}], ['kernel', 'gray', 0, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'you see just a function', 'good', {z: 21}))],
  },
  'thread-unit': {
    hook: 'The house does not work. The people do.',
    draw: (p) => p.rows([['process', 'the house: memory, files', 'good'], ['thread', 'the worker:\nruns on a core', 'good']], {m: 0}),
  },
  'shared-library': {
    hook: 'One book for the whole class.',
    draw: (p) => p.rows([['static', 'a copy in each program', 'bad'], ['DLL', 'one copy in RAM for all', 'good']], {m: 0}),
  },
  'aslr': {
    hook: 'The furniture moves every night.',
    draw: ({rows, q}) => [rows([['run 1', 'stack at 0x7A…', 'info'], ['run 2', 'stack at 0x3F…', 'info']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'an attacker cannot guess', 'good', {z: 20}))],
  },
  'join-first': {
    hook: 'Wait for all, then add.',
    draw: ({q, chain}) => [chain([['threads work', 'info', 0, {z: 21}], ['join: wait', 'good', 1, {z: 21}], ['now add the\nresults', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'polling-cost': {
    hook: '"Are we there yet?" all the way.',
    draw: (p) => p.rows([['polling', 'uses the CPU\nall the time', 'bad'], ['blocking', 'sleeps until it is time', 'good']], {m: 0}),
  },
  'context-switch-cost': {
    hook: 'Change the chair, or change the house.',
    draw: (p) => p.rows([['same process', 'registers', 'info'], ['other process', '+ page table,\nTLB is emptied', 'bad']], {m: 0}),
  },
  'thread-vs-fiber': {
    hook: 'Pushed off, or steps aside.',
    draw: (p) => p.rows([['thread', 'the kernel stops it', 'good'], ['fiber', 'gives way by itself', 'good']], {m: 0}),
  },
  'fiber-blocking': {
    hook: 'The driver sleeps, the bus stops.',
    draw: ({q, chain}) => [chain([['one fiber waits\nfor a file', 'info', 0, {z: 21}], ['its thread\nsleeps', 'bad', 1, {z: 21}], ['all its\nfibers stop', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'user-thread-trick': {
    hook: 'Swap the registers, and you are someone else.',
    draw: ({q, chain}) => [chain([['thread A', 'info', 0, {z: 21}], ['save registers,\nload others', 'good', 1, {z: 21}], ['thread B', 'info', 0, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'no kernel needed', 'good', {z: 21}))],
  },
  'coroutine-yield': {
    hook: 'Up and down, or side to side.',
    draw: (p) => p.rows([['call', 'A → B → back to A', 'good'], ['yield', 'A → B → C → A: any way', 'good']], {m: 0}),
  },
};

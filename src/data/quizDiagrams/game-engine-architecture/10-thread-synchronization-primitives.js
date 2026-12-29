import {box} from '../kit.js';

export default {
  'mutex-one': {
    hook: 'One key for the bathroom.',
    draw: (p) => p.rows([['thread A', 'has it', 'good'], ['thread B', 'waits', 'bad']], {m: 0}),
  },
  'critical-section-spin': {
    hook: 'Wait at the door a moment, then sit down.',
    draw: ({q, chain}) => [chain([['locked', 'info', 0, {z: 21}], ['spin a\nshort time', 'good', 1, {z: 21}], ['then sleep in\nthe kernel', 'good', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'mostly no kernel call', 'good', {z: 21}))],
  },
  'lock-guard': {
    hook: 'The door closes behind you.',
    draw: (p) => p.rows([['lock(), return, …', 'unlock is skipped', 'bad'], ['lock_guard', 'always unlocks', 'good']], {m: 0}),
  },
  'condition-variable': {
    hook: 'Do not ask. We will wake you.',
    draw: (p) => p.rows([['ask in a loop', 'burns CPU', 'bad'], ['condition variable', 'sleeps until signal', 'good']], {m: 0}),
  },
  'wait-releases': {
    hook: 'Put the key back, then sleep.',
    draw: ({q, chain}) => [chain([['has mutex', 'info', 0, {z: 21}], ['sleeps: mutex\nis free', 'good', 1, {z: 21}], ['signal', 'gray', 0, {z: 21}], ['has mutex\nagain', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'while-not-if': {
    hook: 'You woke up. Is it really morning?',
    draw: (p) => p.rows([['if', 'a false wake goes on', 'bad'], ['while', 'looks again', 'good']], {m: 0}),
  },
  'semaphore-vs-mutex': {
    hook: 'Your key, or a ticket for anyone.',
    draw: (p) => p.rows([['mutex', 'only who locked\ncan unlock', 'good'], ['semaphore', 'A takes, B gives', 'good']], {m: 0}),
  },
  'sem-free': {
    hook: 'Count the empty chairs.',
    draw: ({q, cells}) => [cells(['item', 'item', '…', '…', '…'], {y: 55, h: 64, idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'g_semFree = 3: empty places', 'good', {z: 21}))],
  },
  'semaphore-built': {
    hook: 'A counter, a lock and a bell.',
    draw: ({q, chain}) => [chain([['counter', 'good', 1, {z: 21}], ['mutex', 'good', 1, {z: 21}], ['condition\nvariable', 'good', 1, {z: 21}], ['semaphore', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
};

import {t, box} from '../kit.js';

export default {
  'thr-join-order': {
    hook: 'Check the flag, then sleep.',
    draw: ({steps}) => steps(['parent locks,\nsees done == 0', 'parent waits,\nmutex is free', 'child sets\ndone = 1', 'child signals', 'parent wakes,\nlocks, returns']),
  },
  'producer-steps': {
    hook: 'Lock, wait, put, signal, unlock.',
    draw: ({steps}) => steps(['lock the mutex', 'while full:\nwait on empty', 'put the item', 'signal fill', 'unlock the mutex']),
  },
  'wait-releases': {
    hook: 'It leaves the key while it sleeps.',
    draw: ({q, chain}) => [chain([['holds the\nmutex', 'info', 0, {z: 21}], ['releases\nit, sleeps', 'good', 1, {z: 21}], ['signal', 'gray', 0, {z: 21}], ['takes it\nagain', 'good', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'then wait returns', 'good', {z: 21}))],
  },
  'done-flag': {
    hook: 'A shout is lost, a note stays.',
    draw: ({rows}) => [t(320, 32, 'the child is first', {b: 1, z: 19, w: 600}), rows([['only signal', 'signal lost, parent\nsleeps forever', 'bad'], ['signal + done = 1', 'parent reads the\nnote, no wait', 'good']], {heads: ['', ''], m: 0})],
  },
  'mesa-while': {
    hook: 'A signal is a hint. Look again.',
    draw: (p) => p.rows([['if (empty) wait', 'someone took the item', 'bad'], ['while (empty) wait', 'checks again', 'good']], {m: 0}),
  },
  'wrong-wakeup': {
    hook: 'Ring the right bell.',
    draw: ({q, chain}) => [t(320, 38, 'one shared condition variable', {b: 1, z: 21, w: 600}), chain([['consumer\n1 signals', 'info', 0, {z: 21}], ['consumer\n2 wakes', 'bad', 1, {z: 21}], ['nothing\nthere, sleeps', 'bad', 1, {z: 21}]], {y: 70, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'use two: empty and fill', 'good', {z: 21}))],
  },
  'covering-broadcast': {
    hook: 'Not sure who? Wake them all.',
    draw: ({rows, q}) => [rows([['waits for 100 bytes', 'still too much,\nsleeps again', 'info'], ['waits for 10 bytes', 'can go', 'good']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, '50 bytes free: broadcast', 'good', {z: 20}))],
  },
  'always-while': {
    hook: 'Wake up, and look again.',
    draw: ({q, term}) => [term(20, 77, 370, 96, ['{?|while} (!ready)', '    wait(&cv, &m);'], {z: 20}), q(410, 75, 210, 100, box(410, 75, 210, 100, 'always while,\nnever if', 'good', {z: 21}))],
  },
};

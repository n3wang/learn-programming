import {box} from '../kit.js';

export default {
  'stop-visibility': {
    hook: 'You waved, but the other one never looked.',
    draw: ({q, chain}) => [chain([['main:\nstop = true', 'info', 0, {m: 1, z: 21}], ['no sync,\nno volatile', 'gray', 0, {z: 21}], ['worker may\nnever see it', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'sync-both-sides': {
    hook: 'A phone call needs two phones.',
    draw: (p) => p.rows([['write: synchronized', 'done', 'info', ''], ['read: not synchronized', 'no promise at all', 'bad'], ['both, or volatile', 'works', 'good', 'b']], {m: 0, z: 21}),
  },
  'observer-alien': {
    hook: 'Do not let guests change the list while you read it aloud.',
    draw: ({q, chain}) => [chain([['lock, loop over\nobservers', 'warn', 0, {z: 21}], ['observer.added()', 'gray', 0, {z: 21}], ['it removes itself:\nexception or deadlock', 'bad', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'loop over a copy (CopyOnWriteArrayList)', 'good', {z: 21}))],
  },
  'stringbuilder': {
    hook: 'Alone at home? Do not lock the bathroom door.',
    draw: (p) => p.rows([['StringBuffer', 'locks on every call', 'warn'], ['StringBuilder', 'no locks: faster', 'good']], {heads: ['one thread', ''], z: 22}),
  },
  'countdownlatch': {
    hook: 'Count to zero, then go.',
    draw: (p) => p.rows([['wait() in a loop', 'easy to get wrong', 'bad'], ['Thread.sleep polling', 'too early or too late', 'bad'], ['CountDownLatch(N)', 'opens at zero', 'good', 'b']], {z: 20}),
  },
  'wait-in-loop': {
    hook: 'Woken up? Look at the clock again before you get out of bed.',
    draw: ({q, term}) => [term(20, 41, 370, 168, ['synchronized (lock) {', '  {?|while} (notReady)', '    lock.wait();', '}'], {z: 20}), q(410, 75, 210, 100, box(410, 75, 210, 100, 'check again\nafter waking up', 'good', {z: 21}))],
  },
};

import {t, box, line, arrow, dot, disk, INK, GRAY, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  'async-order': {
    hook: 'Take a ticket, do other things, check the ticket, collect.',
    draw: (p) => p.steps(['The job starts,\nAnsible gets a job id', 'Other tasks run\nin the meantime', 'async_status asks\nuntil it is finished', 'Work that needs\nthe result']),
  },
  'forks-five': {
    hook: 'forks = 5: only five plates at a time. Raise it for a big party.',
    draw: ({q, shown}) => [
      t(212, 30, '50 servers', {b: 1, z: 17}), ...Array.from({length: 50}, (_, i) => dot(50 + (i % 10) * 36, 58 + Math.floor(i / 10) * 40, shown && i < 5 ? GREEN : '#9ca3af', 12)),
      q(420, 70, 200, 120, box(420, 70, 200, 120, '5\nat a time', 'good', {z: 34})),
    ],
  },
  'pipelining': {
    hook: 'Through the pipe, not onto the disk.',
    draw: ({chain}) => [
      t(20, 28, 'without pipelining', {a: 'start', b: 1, z: 16}), chain([['SSH', 'gray'], ['copy module\nto a file', 'bad', 1], ['Python\nruns it', 'gray'], ['delete\nthe file', 'bad', 1]], {y: 40, h: 68}),
      t(20, 143, 'with pipelining', {a: 'start', b: 1, z: 16, c: BLUE}), chain([['SSH', 'gray'], ['module goes straight to Python', 'good', 1]], {y: 155, h: 68}),
    ],
  },
  'package-list': {
    hook: 'One shopping trip with a list, not twenty trips.',
    draw: ({q, term}) => [
      t(165, 32, 'loop: 20 calls', {b: 1, z: 17}), ...Array.from({length: 20}, (_, i) => box(20 + (i % 5) * 59, 48 + Math.floor(i / 5) * 46, 52, 38, `${i + 1}`, 'bad', {z: 16})),
      arrow(325, 137, 363, 137), q(370, 48, 250, 176, t(495, 72, '1 call', {b: 1, z: 20, c: GREEN}), term(370, 90, 250, 134, ['name:', '  {g|- git}', '  {g|- vim}', '  {g|- … 18 more}'], {z: 18})),
    ],
  },
  'poll-zero': {
    hook: 'poll: 0 = zero waiting. Start it and walk on.',
    draw: ({q}) => [
      t(20, 70, 'poll: 10', {a: 'start', m: 1, b: 1, z: 18}), box(130, 35, 320, 60, 'job runs, Ansible waits', 'gray', {z: 18}), box(465, 35, 155, 60, 'next task', 'info', {z: 18}),
      line(20, 118, 620, 118, '#d1d5db', {w: 2}), t(20, 182, 'poll: 0', {a: 'start', m: 1, b: 1, z: 18}),
      q(130, 135, 490, 100, box(130, 135, 320, 44, 'job runs in the background', 'gray', {z: 17}), box(160, 190, 155, 44, 'next task', 'good', {z: 17}), box(325, 190, 155, 44, 'next task', 'good', {z: 17})),
    ],
  },
  'stale-facts': {
    hook: 'A cache is a photo. The server may have moved since.',
    draw: ({q}) => [
      line(40, 75, 600, 75, GRAY, {w: 4}), ...[['09:00', 'facts cached', BLUE], ['12:00', 'address changes', AMBER], ['15:00', 'a play runs', INK]].flatMap(([h, s, c], i) => [dot(120 + i * 200, 75, c, 11), t(120 + i * 200, 30, h, {b: 1, z: 17}), t(120 + i * 200, 54, s, {c, b: 1, z: 16})]),
      box(30, 110, 180, 70, '10.0.0.5', 'info', {m: 1, z: 22}), box(230, 110, 180, 70, '10.0.0.9', 'warn', {m: 1, z: 22}), q(430, 110, 180, 70, box(430, 110, 180, 70, '10.0.0.5\nold!', 'bad', {m: 1, z: 22})), t(120, 212, 'valid for a day', {c: GRAY, z: 16}),
    ],
  },
};

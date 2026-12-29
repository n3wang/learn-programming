import {t, box, arrow, dot, disk, GRAY, RED, GREEN, AMBER} from '../kit.js';

export default {
  'one-server-order': {
    hook: 'Out, update, test, back in.',
    draw: (p) => p.steps(['Take it out\nof the pool', 'Install the new\nversion, restart', 'Check that the\napplication answers', 'Put it back\nin the pool']),
  },
  'max-fail': {
    hook: 'Over the limit stops it. At the limit does not.',
    draw: ({q}) => [
      ...['ok', 'ok', 'failed', 'failed'].map((s, i) => box(20 + i * 100, 20, 90, 60, s, i > 1 ? 'bad' : 'good', {z: 18})), t(530, 57, '= 50%', {b: 1, z: 26, c: RED}),
      box(20, 105, 300, 55, 'max_fail_percentage: 50', 'gray', {m: 1, z: 18}), arrow(325, 132, 363, 132), q(370, 105, 250, 55, box(370, 105, 250, 55, 'not more than 50: goes on', 'good', {z: 17})),
      box(20, 175, 300, 55, 'max_fail_percentage: 49', 'gray', {m: 1, z: 18}), arrow(325, 202, 363, 202), q(370, 175, 250, 55, box(370, 175, 250, 55, 'more than 49: stops', 'bad', {z: 17})),
    ],
  },
  'delegate-to': {
    hook: 'New workplace, same name badge.',
    draw: ({q}) => [
      box(20, 25, 230, 70, 'play works on\nweb3', 'info', {z: 20}), arrow(255, 60, 383, 60), t(318, 48, 'delegate_to', {m: 1, b: 1, z: 15}), box(390, 25, 230, 70, 'lb1', 'warn', {z: 22}),
      t(135, 140, 'the task runs on', {b: 1, z: 16}), q(20, 155, 230, 70, box(20, 155, 230, 70, 'lb1', 'warn', {z: 26})), t(505, 140, 'inventory_hostname is', {b: 1, z: 16}), q(390, 155, 230, 70, box(390, 155, 230, 70, 'web3', 'info', {z: 26})),
    ],
  },
  'run-once-serial': {
    hook: 'run_once = once per batch. 12 hosts / 4 = 3 batches.',
    draw: ({q, shown}) => [
      t(320, 28, '12 hosts    serial: 4    run_once: true', {m: 1, b: 1, z: 17}),
      ...[0, 1, 2].flatMap((b) => [box(20 + b * 207, 45, 186, 90, '', 'gray'), t(113 + b * 207, 72, `batch ${b + 1}`, {b: 1, z: 17}), ...[0, 1, 2, 3].map((i) => dot(53 + b * 207 + i * 40, 105, shown && !i ? GREEN : '#9ca3af', 13)), q(20 + b * 207, 155, 186, 65, box(20 + b * 207, 155, 186, 65, 'runs once', 'good', {z: 20}))]),
    ],
  },
  'canary': {
    hook: 'Send one canary first. If it falls, the others stay safe.',
    draw: ({q}) => [
      t(320, 28, 'serial: [1, 5, "100%"]', {m: 1, b: 1, z: 18}),
      box(20, 45, 130, 80, '', 'warn'), dot(85, 85, AMBER, 13), box(190, 45, 190, 80, '', 'gray'), ...[0, 1, 2, 3, 4].map((i) => dot(219 + i * 33, 85, GRAY, 12)), box(420, 45, 200, 80, '', 'gray'), ...Array.from({length: 14}, (_, i) => dot(442 + (i % 7) * 26, 70 + Math.floor(i / 7) * 30, GRAY, 9)),
      arrow(155, 85, 183, 85), arrow(385, 85, 413, 85), q(20, 150, 130, 75, box(20, 150, 130, 75, 'bad release\nfails here', 'bad', {z: 18})), q(190, 150, 430, 75, box(190, 150, 430, 75, 'the play stops: these keep the old version', 'good', {z: 18})),
    ],
  },
  'old-column': {
    hook: 'For a while, old and new code share one database.',
    draw: ({q}) => [
      box(20, 25, 210, 80, 'web1\nnew code', 'info', {z: 20}), box(20, 145, 210, 80, 'web2\nstill old code', 'gray', {z: 20}),
      q(250, 40, 170, 50, t(335, 58, 'asks full_name', {b: 1, c: GREEN, z: 16}), arrow(250, 74, 418, 90, GREEN)), q(250, 160, 170, 50, arrow(250, 178, 418, 160, RED), t(335, 206, 'asks name: gone!', {b: 1, c: RED, z: 16})),
      disk(440, 50, 180, 150, 'column renamed\nname → full_name', 'warn', {z: 17}),
    ],
  },
};

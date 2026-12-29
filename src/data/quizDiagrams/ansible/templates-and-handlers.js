import {t, box, line, arrow, GRAY, GREEN, AMBER} from '../kit.js';

export default {
  'handler-order': {
    hook: 'notify leaves a note. It is read after the last task.',
    draw: (p) => p.steps(['The template task\nreports changed', 'The handler is\nmarked as notified', 'The copy task\nruns', 'The handler\nrestarts nginx']),
  },
  'notify-once': {
    hook: 'Many notes, one restart.',
    draw: ({q}) => [
      ...['changed', 'changed', 'ok'].flatMap((s, i) => [box(20, 20 + i * 76, 210, 58, `task ${i + 1}:  ${s}`, i < 2 ? 'warn' : 'gray', {z: 18}), i < 2 ? arrow(235, 49 + i * 76, 313, [105, 125][i], AMBER) : line(235, 201, 313, 150, GRAY, {d: 1, w: 2})]),
      box(320, 85, 120, 80, 'notified', 'info', {z: 19}), arrow(445, 125, 473, 125), q(480, 70, 140, 110, box(480, 70, 140, 110, '1 restart\nat the end', 'good', {z: 20})),
    ],
  },
  'equal-file': {
    hook: 'Same text, no change. No change, no handler.',
    draw: ({q, term}) => [
      t(130, 32, 'rendered', {b: 1, z: 17}), t(410, 32, 'on the server', {b: 1, z: 17}), term(20, 45, 220, 75, ['listen 80;', 'root /srv/www;'], {z: 18}), t(270, 95, '=', {b: 1, z: 40, c: GREEN}), term(300, 45, 220, 75, ['listen 80;', 'root /srv/www;'], {z: 18}),
      t(20, 192, 'task', {a: 'start', b: 1, z: 17}), q(75, 155, 200, 65, box(75, 155, 200, 65, 'ok', 'good', {z: 24})), t(310, 192, 'handler', {a: 'start', b: 1, z: 17}), q(390, 155, 230, 65, box(390, 155, 230, 65, 'does not run', 'gray', {z: 22})),
    ],
  },
  'handler-defined-order': {
    hook: 'Handlers follow their own list, not the calls.',
    draw: ({q, term}) => [
      t(110, 32, 'handlers:', {m: 1, b: 1, z: 16}), t(320, 32, 'notified', {b: 1, z: 17}), t(530, 32, 'they run', {b: 1, z: 17}),
      ...['A', 'B'].map((s, i) => box(20, 50 + i * 90, 180, 72, s, 'info', {z: 28})), ...['first B', 'later A'].map((s, i) => box(230, 50 + i * 90, 180, 72, s, 'gray', {z: 20})),
      ...['1  A', '2  B'].map((s, i) => q(440, 50 + i * 90, 180, 72, box(440, 50 + i * 90, 180, 72, s, 'good', {z: 28}))),
    ],
  },
  'lost-handler': {
    hook: 'The note was lost in the crash, and nobody writes it again.',
    draw: ({chain, back}) => [
      t(20, 24, 'run 1', {a: 'start', b: 1, z: 16}), chain([['config file\nchanged', 'warn'], ['later task\nfails', 'bad'], ['handler\nnever runs', 'bad', 1]], {y: 33, h: 62}),
      t(20, 124, 'run 2, after the fix', {a: 'start', b: 1, z: 16}), chain([['config file\nalready right: ok', 'gray', 1], ['later task\nworks', 'good'], ['nobody notifies\nold settings stay', 'bad', 1]], {y: 133, h: 62}),
      back(t(320, 226, 'restart it yourself, or run with --force-handlers from the start', {c: GRAY, z: 16})),
    ],
  },
  'render-place': {
    hook: 'Cooked at home, delivered ready to eat.',
    draw: ({q}) => [
      box(20, 20, 290, 210, '', 'info'), t(165, 45, 'control node', {b: 1, z: 18}), box(40, 60, 120, 50, 'template', 'plain', {z: 17}), box(170, 60, 120, 50, 'variables', 'plain', {z: 17}), arrow(100, 113, 135, 143), arrow(230, 113, 195, 143),
      q(40, 150, 250, 62, box(40, 150, 250, 62, 'final text made here', 'good', {z: 18})), arrow(315, 180, 403, 180), box(410, 20, 210, 210, '', 'gray'), t(515, 45, 'managed host', {b: 1, z: 18}), q(430, 150, 170, 62, box(430, 150, 170, 62, 'gets a plain file', 'gray', {z: 18})),
    ],
  },
};

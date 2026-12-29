import {t, box, arrow, GREEN, BLUE} from '../kit.js';

export default {
  'molecule-order': {
    hook: 'Create, converge, once more, verify, destroy.',
    draw: (p) => p.steps(['Create\nstart test servers', 'Converge\napply the role', 'Idempotence\nagain, no change', 'Verify\ncheck the result', 'Destroy\nremove the servers']),
  },
  'idempotence-fails': {
    hook: 'The second time must be boring: changed=0.',
    draw: ({q}) => [
      box(20, 30, 190, 70, 'converge\nrole, 1st time', 'info', {z: 19}), arrow(215, 65, 253, 65), box(260, 30, 150, 70, 'changed=4', 'gray', {m: 1, z: 20}), arrow(415, 65, 453, 65), box(460, 30, 160, 70, 'fine', 'good', {z: 22}),
      box(20, 145, 190, 70, 'idempotence\nrole, 2nd time', 'info', {z: 19}), arrow(215, 180, 253, 180), box(260, 145, 150, 70, 'changed=1', 'warn', {m: 1, z: 20}), arrow(415, 180, 453, 180), q(460, 145, 160, 70, box(460, 145, 160, 70, 'test fails', 'bad', {z: 22})),
    ],
  },
  'verify-request': {
    hook: 'Test what the visitor sees.',
    draw: ({q}) => [
      box(20, 35, 130, 80, 'verify.yml', 'info', {m: 1, z: 18}), arrow(155, 75, 183, 75), q(190, 35, 150, 80, box(190, 35, 150, 80, 'ask for\nthe page', 'good', {z: 20})), arrow(345, 75, 373, 75), box(380, 35, 100, 80, 'nginx', 'gray', {z: 19}), arrow(485, 75, 503, 75), q(508, 35, 112, 80, box(508, 35, 112, 80, '200 and\nright text', 'good', {z: 18})),
      t(20, 160, 'less useful', {a: 'start', b: 1, z: 16}), q(20, 172, 600, 52, box(20, 172, 600, 52, 'package and file: the modules already guarantee them', 'gray', {z: 18})),
    ],
  },
  'lint-no-server': {
    hook: 'The linter reads code. It never meets a server.',
    draw: ({q}) => [
      t(165, 34, 'visible in the code', {b: 1, z: 17, c: GREEN}), t(475, 34, 'visible only on a server', {b: 1, z: 17}),
      q(20, 50, 290, 175, box(20, 50, 290, 80, 'shell: mkdir /app', 'bad', {m: 1, z: 20}), arrow(165, 133, 165, 150, GREEN), box(20, 155, 290, 70, 'use the file module', 'good', {z: 20})),
      q(330, 50, 290, 175, box(330, 50, 290, 51, 'firewall blocks the port', 'gray', {z: 17}), box(330, 112, 290, 51, 'service does not start', 'gray', {z: 17}), box(330, 174, 290, 51, 'other package name', 'gray', {z: 17})),
    ],
  },
  'converge-fast': {
    hook: 'converge while you cook, test before you serve.',
    draw: ({chain}) => [
      t(20, 28, 'molecule test, every time', {a: 'start', b: 1, z: 16}), chain([['create'], ['converge', 'info'], ['check'], ['destroy']], {y: 40, h: 65}),
      t(20, 143, 'molecule converge, again and again', {a: 'start', b: 1, z: 16, c: BLUE}), chain([['containers\nstay', 'good', 1], ['converge', 'info', 1], ['converge', 'info', 1], ['converge', 'info', 1]], {y: 155, h: 65}),
    ],
  },
  'manual-fix': {
    hook: 'If it is not in the playbook, it will not last.',
    draw: ({q}) => [
      box(20, 25, 210, 80, 'server\nfixed by hand', 'good', {z: 19}), box(20, 145, 210, 80, 'playbook\nstill the old way', 'warn', {z: 19}),
      arrow(235, 175, 343, 80), arrow(235, 190, 343, 190), t(278, 100, 'next run', {b: 1, z: 15}), t(290, 212, 'new server', {b: 1, z: 15}),
      q(350, 25, 270, 80, box(350, 25, 270, 80, 'the fix may be undone', 'bad', {z: 20})), q(350, 145, 270, 80, box(350, 145, 270, 80, 'the fix is missing', 'bad', {z: 20})),
    ],
  },
};

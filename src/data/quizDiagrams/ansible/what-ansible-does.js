import {t, box, line, arrow, cross, GRAY, GREEN} from '../kit.js';

export default {
  'task-order': {
    hook: 'Connect, copy, run, report.',
    draw: (p) => p.steps(['Open an\nSSH connection', 'Copy a small program\nand its arguments', 'It checks, and changes\nonly what differs', 'It returns JSON\nok or changed']),
  },
  'no-agent': {
    hook: 'A door (SSH) and a worker (Python). Nothing else moves in.',
    draw: ({q, back}) => [
      box(20, 80, 160, 90, 'control node\nAnsible', 'info', {z: 19}), arrow(185, 125, 273, 125), box(280, 20, 340, 210, '', 'gray'), t(450, 46, 'Linux server', {b: 1, z: 18}),
      q(300, 60, 145, 80, box(300, 60, 145, 80, 'SSH server', 'good', {z: 19})), q(455, 60, 145, 80, box(455, 60, 145, 80, 'Python', 'good', {z: 19})),
      back(...['agent', 'playbook', 'database'].flatMap((s, i) => [t(350 + i * 100, 178, s, {c: GRAY, b: 1, z: 16}), cross(350 + i * 100, 203, 8)])),
    ],
  },
  'already-installed': {
    hook: 'Wanted = real? Then hands off: ok.',
    draw: ({q}) => [
      t(110, 45, 'wanted', {b: 1, z: 17}), box(20, 60, 180, 100, 'nginx\nstate: present', 'info', {z: 20}), q(210, 85, 50, 50, t(235, 125, '=', {b: 1, z: 40, c: GREEN})), t(360, 45, 'on the server', {b: 1, z: 17}), box(270, 60, 180, 100, 'nginx\ninstalled', 'gray', {z: 20}),
      arrow(455, 110, 483, 110), q(490, 60, 130, 100, box(490, 60, 130, 100, 'ok\nno change', 'good', {z: 22})),
    ],
  },
  'recap-ok': {
    hook: 'changed lives inside ok: 5 ok, and 2 of them changed.',
    draw: ({q, term}) => [
      term(120, 15, 400, 55, ['web1 : {g|ok=5}  {y|changed=2}'], {z: 22}),
      q(20, 90, 600, 140, box(20, 90, 600, 140, '', 'good'), t(320, 118, 'ok=5  all of these succeeded', {b: 1, z: 18, c: GREEN}), ...[0, 1, 2, 3, 4].map((i) => box(38 + i * 114, 135, 106, 75, i > 2 ? 'task\nchanged' : 'task\nok', i > 2 ? 'warn' : 'plain', {z: 18}))),
    ],
  },
  'removed-task': {
    hook: 'Ansible keeps no diary. To remove it, say state: absent.',
    draw: ({q}) => [
      t(20, 78, 'run 1', {a: 'start', b: 1, z: 18}), box(100, 35, 230, 75, 'task creates\n/etc/motd', 'info', {z: 19}), arrow(335, 72, 383, 72), box(390, 35, 230, 75, '/etc/motd', 'gray', {m: 1, z: 20}),
      t(20, 188, 'run 2', {a: 'start', b: 1, z: 18}), box(100, 145, 230, 75, 'task deleted', 'warn', {z: 19}), arrow(335, 182, 383, 182), q(390, 145, 230, 75, box(390, 145, 230, 75, '/etc/motd\nstill there', 'good', {z: 20})),
    ],
  },
  'shell-append': {
    hook: '>> never asks "is it there already?". Each run adds a line.',
    draw: ({q, term}) => [
      term(20, 18, 600, 60, ['{?|shell: echo done >> /var/log/app.log}'], {z: 21}),
      ...[1, 2, 3].flatMap((n, i) => {
        const x = 20 + i * 207;
        return [t(x + 93, 108, `run ${n}`, {b: 1, z: 17}), q(x, 120, 186, 105, box(x, 120, 186, 105, `changed\n${n} line${n > 1 ? 's' : ''}`, 'warn', {z: 22}))];
      }),
    ],
  },
};

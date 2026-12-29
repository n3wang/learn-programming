import {t, box, line, arrow, dot, GRAY, RED, GREEN, BLUE} from '../kit.js';

export default {
  'vault-output': {
    hook: 'Vault locks the file, not the mouth. no_log keeps it quiet.',
    draw: ({q}) => [
      box(20, 85, 150, 80, 'file\nencrypted', 'good', {z: 19}), arrow(175, 125, 203, 125), q(210, 85, 150, 80, box(210, 85, 150, 80, 'during the run\ndecrypted', 'warn', {z: 18})), arrow(365, 110, 398, 78), arrow(365, 140, 398, 172),
      q(405, 30, 215, 80, box(405, 30, 215, 80, 'task prints it\nin the terminal', 'bad', {z: 18})), q(405, 140, 215, 80, box(405, 140, 215, 80, 'no_log: true\nhidden', 'good', {m: 1, z: 18})),
    ],
  },
  'vault-prefix': {
    hook: 'The name is on the door, the value is in the safe.',
    draw: ({q, shown}) => [
      t(20, 30, 'vars.yml, readable', {a: 'start', b: 1, z: 16}), box(20, 40, 600, 50, 'db_password: "{{ vault_db_password }}"', 'dark', {m: 1, z: 19}),
      t(20, 118, 'vault.yml, encrypted', {a: 'start', b: 1, z: 16}), box(20, 128, 260, 90, '$ANSIBLE_VAULT;1.1\n6231663039…', 'dark', {m: 1, z: 18}),
      t(320, 118, shown ? 'search for db_password' : 'what do you gain?', {a: 'start', b: 1, z: 16, c: BLUE}), q(320, 128, 300, 90, box(320, 128, 300, 90, 'found in vars.yml\nvalue still hidden', 'good', {z: 20})),
    ],
  },
  'lineinfile-regexp': {
    hook: 'No regexp, no replace: the line is just added at the end.',
    draw: ({q, term, back}) => [
      t(130, 32, 'file before', {b: 1, z: 17}), term(20, 45, 230, 60, ['PermitRootLogin {r|yes}'], {z: 17}), t(130, 142, 'line: (no regexp)', {b: 1, z: 17}), term(20, 155, 230, 60, ['PermitRootLogin {g|no}'], {z: 17}),
      arrow(255, 130, 303, 130), t(465, 32, 'file after', {b: 1, z: 17}), q(310, 45, 310, 120, term(310, 45, 310, 120, ['PermitRootLogin {r|yes}', 'PermitRootLogin {g|no}'], {z: 20})), back(t(465, 200, 'sshd uses the first one: yes', {c: RED, b: 1, z: 18})),
    ],
  },
  'validate': {
    hook: 'Try it on in the fitting room before you wear it.',
    draw: ({q}) => [
      box(20, 85, 130, 80, 'new\nversion', 'info', {z: 20}), arrow(155, 125, 183, 125), q(190, 75, 180, 100, box(190, 75, 180, 100, 'test a\ntemporary copy', 'warn', {z: 20})), arrow(375, 105, 413, 75, GREEN), arrow(375, 145, 413, 175, RED),
      q(420, 25, 200, 85, box(420, 25, 200, 85, 'passes\ninstalled', 'good', {z: 20})), q(420, 140, 200, 85, box(420, 140, 200, 85, 'fails\nold file stays', 'gray', {z: 20})),
    ],
  },
  'git-history': {
    hook: 'Git never forgets. Change the password, not only the file.',
    draw: ({q}) => [
      line(40, 80, 600, 80, GRAY, {w: 4}), dot(120, 80, RED, 12), dot(340, 80, GREEN, 12), t(120, 30, 'last month', {b: 1, z: 17}), t(120, 54, 'plain password', {c: RED, b: 1, z: 16}), t(340, 30, 'today', {b: 1, z: 17}), t(340, 54, 'encrypted', {c: GREEN, b: 1, z: 16}),
      q(30, 115, 180, 90, box(30, 115, 180, 90, 'old commit\nstill readable', 'bad', {z: 20})), q(430, 115, 180, 90, box(430, 115, 180, 90, 'set a new\npassword', 'good', {z: 20})), box(250, 115, 180 - 20, 90, 'vault file', 'gray', {z: 20}),
    ],
  },
};

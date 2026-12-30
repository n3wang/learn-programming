import {t, box, line, arrow, curve, cross, tick, dot, person, lock, key, disk, folder, INK, GRAY, RED, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  'key-only-order': {
    hook: 'Build the new door and walk through it before you lock the old one.',
    draw: (p) => p.steps([
      ['Create a key pair\nssh-keygen', 'key'],
      ['Copy the public key\nssh-copy-id', 'upload'],
      ['Log in with the key\nto prove it works', 'login'],
      ['Passwords off\nthen sshd -t', 'lock'],
      ['Reload and test\nin a 2nd session', 'reload'],
    ]),
  },
  'authorized-keys': {
    hook: 'authorized_keys = the guest list on the server.',
    draw: ({q}) => [
      box(20, 15, 270, 220, '', 'gray'), t(155, 40, 'your computer', {z: 17, b: 1}), box(350, 15, 270, 220, '', 'gray'), t(485, 40, 'server', {z: 17, b: 1}),
      box(35, 60, 240, 50, 'id_ed25519  (private, stays)', 'bad'), box(35, 120, 240, 50, 'id_ed25519.pub', 'good', {m: 1}), box(35, 180, 240, 44, 'known_hosts: servers I trust', 'plain'),
      arrow(280, 145, 358, 145, GREEN, {w: 5}), q(365, 105, 240, 80, box(365, 105, 240, 80, '~/.ssh/\nauthorized_keys', 'good', {m: 1, z: 20})),
    ],
  },
  'passphrase': {
    hook: 'A passphrase puts the key in a safe.',
    draw: ({q}) => [
      person(60, 90, RED, 'thief'), t(180, 45, 'steals the key file', {z: 17, b: 1}), box(120, 70, 120, 100, '', 'warn'), key(160, 120, AMBER),
      arrow(250, 90, 330, 60), box(340, 20, 130, 80, 'no\npassphrase', 'gray', {z: 17}), arrow(475, 60, 500, 60, RED), box(505, 20, 115, 80, 'gets in', 'bad', {z: 19}),
      arrow(250, 150, 330, 185), q(340, 145, 130, 85, box(340, 145, 130, 85, '', 'good'), lock(405, 178, GREEN), t(405, 224, 'encrypted', {b: 1, z: 14})), arrow(475, 187, 500, 187), q(505, 145, 115, 85, box(505, 145, 115, 85, 'useless', 'good', {z: 19})),
    ],
  },
  'first-value': {
    hook: 'In sshd the first one to speak wins.',
    draw: ({q, term}) => [
      t(20, 30, 'read first', {a: 'start', b: 1, c: GREEN, z: 16}), term(20, 40, 420, 74, ['{d|sshd_config.d/50-local.conf}', 'PasswordAuthentication {g|no}'], {z: 20}),
      t(20, 145, 'read later', {a: 'start', b: 1, c: GRAY, z: 16}), term(20, 155, 420, 74, ['{d|sshd_config}', 'PasswordAuthentication {r|yes}'], {z: 20}), 
      q(460, 40, 160, 74, box(460, 40, 160, 74, 'KEPT', 'good', {z: 24})), q(460, 155, 160, 74, box(460, 155, 160, 74, 'ignored', 'bad', {z: 22})),
    ],
  },
  'safe-reload': {
    hook: 'Keep one foot in the door: test in a second session.',
    draw: ({q, chain}) => [
      chain([['edit\nconfig', 'gray'], ['sshd -t\nsyntax ok?', 'info', 1], ['reload\nsshd', 'info', 1], ['new login\nworks?', 'good', 1]], {y: 25, h: 80}),
      q(20, 150, 600, 70, box(20, 150, 600, 70, 'first session stays open the whole time = your way back', 'warn', {z: 19})),
    ],
  },
  'root-login': {
    hook: 'no means no. prohibit-password still lets a key in.',
    draw: ({q}) => [
      t(20, 32, 'PermitRootLogin …', {a: 'start', m: 1, z: 18, b: 1}), t(415, 32, 'password', {b: 1, z: 17}), t(545, 32, 'key', {b: 1, z: 17}),
      ...[['yes', 1, 1], ['prohibit-password', 0, 1], ['no', 0, 0]].flatMap(([s, a, b], i) => {
        const y = 48 + i * 64;
        return [q(20, y, 310, 54, box(20, y, 310, 54, s, i === 2 ? 'good' : 'gray', {m: 1, z: 20})), a ? tick(415, y + 27) : cross(415, y + 27), b ? tick(545, y + 27) : cross(545, y + 27)];
      }),
    ],
  },
};

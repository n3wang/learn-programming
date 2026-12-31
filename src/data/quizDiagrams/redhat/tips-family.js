import {t, box, arrow, GRAY, RED, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  'carries-over': {
    hook: 'Same program, same keys. Packaging is what changes.',
    draw: (p) => [p.rows([
      ['install command', 'changes', 'warn', ''],
      ['log paths', 'change', 'warn', ''],
      ['screen keys', 'same', 'good'],
    ], {lw: 260, m: 0, low: 238, heads: ['from a Debian guide', 'on RHEL']})],
  },
  stream: {
    hook: 'The stream flows down to RHEL.',
    draw: ({q}) => [
      p3(20, 'Fedora', 'gray'), arrow(195, 120, 230, 120),
      q(235, 85, 170, 70, box(235, 85, 170, 70, 'CentOS Stream', 'info', {z: 18})), arrow(410, 120, 445, 120),
      p3(450, 'RHEL', 'bad'), t(320, 205, 'changes move from left to right', {c: GRAY, z: 17}),
    ],
  },
  'ssh-service': {
    hook: 'Red Hat keeps the d for daemon.',
    draw: (p) => [p.rows([
      ['Debian', 'ssh', 'info', ''],
      ['CentOS, RHEL', 'sshd'],
    ], {lw: 250, m: 0, rm: 1, heads: ['system', 'service name']})],
  },
  'auth-log': {
    hook: 'Debian says auth, Red Hat says secure.',
    draw: (p) => [p.rows([
      ['/var/log/auth.log', '/var/log/secure'],
      ['/var/log/syslog', '/var/log/messages', 'info', ''],
    ], {lw: 250, rm: 1, heads: ['Debian', 'RHEL']})],
  },
  epel: {
    hook: 'EPEL = Extra Packages for Enterprise Linux.',
    draw: ({q}) => [
      box(30, 45, 180, 70, 'BaseOS', 'info', {z: 19}), box(30, 140, 180, 70, 'AppStream', 'info', {z: 19}),
      q(260, 90, 180, 75, box(260, 90, 180, 75, 'EPEL\nscreen', 'good', {z: 20})), arrow(445, 128, 495, 128, GREEN), box(500, 90, 120, 75, 'your\nRHEL', 'gray', {z: 18}),
      t(350, 205, 'must be added first', {c: GRAY, z: 17}),
    ],
  },
  'stream-security': {
    hook: 'No advisories, nothing to filter: upgrade it all.',
    draw: (p) => [p.rows([
      ['RHEL', 'update + advisory', 'good', ''],
      ['CentOS Stream', 'update only', 'warn'],
    ], {lw: 250, m: 0, heads: ['system', 'a security fix arrives as']})],
  },
};

function p3(x, label, style) {
  return box(x, 85, 170, 70, label, style, {z: 19});
}

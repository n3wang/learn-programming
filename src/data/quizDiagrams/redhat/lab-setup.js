import {t, box, line, arrow, curve, cross, tick, dot, person, lock, key, disk, folder, INK, GRAY, RED, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  'setup-order': {
    hook: 'Image, install, snapshot, clone: save the clean state before copying it.',
    draw: (p) => p.steps([
      ['Download\nthe DVD ISO', 'download'],
      ['Create a VM and install\nstudent = administrator', 'computer'],
      ['Snapshot\nthe clean system', 'camera'],
      ['Clone it\nand rename to serverb', 'copy'],
    ]),
  },
  'wheel-group': {
    hook: 'wheel = the big wheels: they may steer as root with sudo.',
    draw: ({q}) => [
      person(60, 90, BLUE, 'student'), arrow(95, 115, 165, 115), box(170, 75, 130, 80, 'group\nwheel', 'info', {z: 20}), arrow(305, 115, 365, 115),
      q(370, 75, 100, 80, box(370, 75, 100, 80, 'sudo', 'good', {m: 1, z: 24})), arrow(475, 115, 525, 115), q(530, 75, 90, 80, box(530, 75, 90, 80, 'root\nrights', 'bad', {z: 19})),
      q(120, 185, 400, 44, t(320, 214, '%wheel  ALL=(ALL)  ALL', {m: 1, z: 20, b: 1})), t(320, 40, '"Make this user administrator"', {z: 17, c: GRAY}),
    ],
  },
  'snapshot-first': {
    hook: 'Snapshot = save game. Save before the boss fight.',
    draw: ({q}) => [
      line(40, 130, 600, 130, GRAY, {w: 5}), q(40, 85, 150, 90, dot(115, 130, GREEN, 15), t(115, 100, 'snapshot', {b: 1, z: 18, c: GREEN}), t(115, 168, 'saved state', {c: GRAY})),
      dot(330, 130, AMBER, 13), t(330, 100, 'lab: network off', {b: 1, z: 17}), dot(530, 130, RED, 13), t(530, 100, 'stuck!', {b: 1, z: 18, c: RED}),
      q(220, 170, 220, 42, t(330, 198, 'revert in seconds', {b: 1, z: 19, c: GREEN})), curve('M530 150C520 250 130 250 116 184', GREEN, {d: 1}),
    ],
  },
  'subscription': {
    hook: 'A Red Hat subscription needs Red Hat. The rebuilds are free.',
    draw: ({q}) => [
      t(410, 32, 'RHEL', {z: 18, b: 1}), t(545, 32, 'Rocky / Alma', {z: 18, b: 1}),
      ...[['dnf install'], ['systemctl start'], ['ssh'], ['subscription-manager', 1]].flatMap(([s, hit], i) => {
        const y = 45 + i * 49;
        const b = box(20, y, 310, 42, s, hit ? 'warn' : 'gray', {m: 1, z: 18});
        return [hit ? q(20, y, 310, 42, b) : b, tick(410, y + 21), hit ? cross(545, y + 21) : tick(545, y + 21)];
      }),
    ],
  },
};

import {t, box, arrow, GRAY, RED, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  'kernel-shared': {
    hook: 'Only a virtual machine boots; the rest borrow the kernel.',
    draw: (p) => [t(320, 24, 'Whose kernel?', {z: 18, b: 1}), p.cards([
      {top: 'chroot', big: 'host', sub: 'files only'},
      {top: 'container', big: 'host', sub: 'processes too'},
      {top: 'KVM guest', big: 'own', sub: 'boots itself', hit: 1},
    ], {y: 38, h: 200})],
  },
  'chroot-root': {
    hook: 'ch-root: change root, nothing else.',
    draw: ({q}) => [
      box(20, 30, 280, 190, '', 'plain'), t(160, 55, 'host /', {b: 1, m: 1, z: 18}), box(50, 70, 220, 40, '/etc  /usr  /home', 'gray', {m: 1}), box(50, 130, 220, 70, '/srv/chroot/el9', 'info', {m: 1, z: 17}),
      arrow(275, 165, 385, 120, BLUE), q(390, 60, 230, 120, box(390, 60, 230, 120, 'the process sees\nthis folder as /', 'good', {z: 18})),
    ],
  },
  'emulate-arm': {
    hook: 'KVM runs, QEMU alone translates.',
    draw: ({q}) => [
      box(20, 85, 150, 80, 'ARM\nprogram', 'info', {z: 19}), arrow(175, 125, 235, 125), q(240, 85, 170, 80, box(240, 85, 170, 80, 'QEMU\ntranslates', 'good', {z: 19})),
      arrow(415, 125, 465, 125), box(470, 85, 150, 80, 'x86\nprocessor', 'gray', {z: 19}), t(320, 215, 'KVM needs the same architecture', {c: GRAY, z: 17}),
    ],
  },
  qcow2: {
    hook: 'qcow = copy on write: pay for what you write.',
    draw: ({q}) => [
      box(40, 50, 560, 70, 'virtual size 20 GB (what the guest sees)', 'plain', {z: 18}),
      q(40, 150, 330, 60, box(40, 150, 330, 60, 'on disk: only written clusters', 'good', {z: 17})), arrow(120, 145, 120, 125, GREEN),
    ],
  },
  'no-kvm': {
    hook: 'vmx or svm missing? Look in the firmware.',
    draw: (p) => [p.chain([
      ['CPU flags\nvmx / svm: 0', 'bad', 0, {m: 1}],
      ['firmware setup\nenable it', 'good', 1],
      ['/dev/kvm\nappears', 'info', 0, {m: 1}],
    ], {y: 80, h: 90})],
  },
  workflow: {
    hook: 'Create, mount, fill, run.',
    draw: (p) => p.steps([['create', 'file'], ['mount', 'disk'], ['populate', 'package'], ['run', 'play']]),
  },
};

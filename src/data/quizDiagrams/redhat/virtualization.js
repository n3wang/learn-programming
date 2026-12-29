import {t, box, line, arrow, curve, cross, tick, dot, person, lock, key, disk, folder, INK, GRAY, RED, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  'virsh-destroy': {
    hook: 'destroy = pull the plug. The machine itself survives.',
    draw: (p) => p.cards([
      {top: 'press the\npower button', big: 'shutdown', sub: 'guest may ignore it'},
      {top: 'pull the\npower plug', big: 'destroy', sub: 'hard stop, VM kept', hit: 1},
      {top: 'throw the\nmachine away', big: 'undefine', sub: 'definition deleted'},
    ], {z: 26}),
  },
  'vmx-svm': {
    hook: 'vmx = Intel, svm = AMD. Count 0 = no hardware help for KVM.',
    draw: ({q}) => [
      box(30, 25, 180, 70, 'Intel:  vmx', 'info', {z: 20}), box(230, 25, 180, 70, 'AMD:  svm', 'info', {z: 20}), arrow(415, 60, 455, 60), box(460, 25, 160, 70, 'count 1+\nKVM works', 'good', {z: 18}),
      box(30, 140, 380, 80, 'grep -c  prints  0', 'bad', {m: 1, z: 22}), arrow(415, 180, 455, 180, RED), q(460, 130, 160, 100, box(460, 130, 160, 100, 'CPU offers no\nvirtualization\nto this system', 'bad', {z: 17})),
    ],
  },
  'virtio-vda': {
    hook: 'vd = Virtio Disk. sd = SATA / SCSI Disk.',
    draw: (p) => p.cards([
      {top: '/dev/sda', big: 'sd', sub: 'SATA, SAS, USB'},
      {top: '/dev/vda', big: 'vd', sub: 'virtio: guest knows\nit is virtual', hit: 1},
      {top: '/dev/nvme0n1', big: 'nvme', sub: 'NVMe drives'},
    ], {mark: true, hide: ['sub']}),
  },
  'cockpit-vms': {
    hook: 'virt-manager got off the plane. Cockpit flies it now.',
    draw: ({q}) => [
      box(30, 70, 200, 90, 'virt-manager', 'gray', {m: 1, z: 20}), cross(215, 84, 9), t(130, 190, 'deprecated', {c: GRAY, z: 16}), arrow(240, 115, 340, 115, GREEN, {w: 5}),
      q(350, 40, 270, 150, box(350, 40, 270, 150, '', 'good'), box(362, 52, 246, 26, 'https://host:9090', 'plain', {m: 1, z: 14}), t(485, 115, 'Cockpit', {b: 1, z: 26, c: GREEN}), t(485, 150, 'Virtual Machines page', {z: 17})), t(485, 220, 'RHEL 9, graphical', {c: GRAY, z: 16}),
    ],
  },
  'autostart': {
    hook: 'autostart = start automatically with the host.',
    draw: ({q}) => [
      box(20, 85, 140, 80, 'host boots', 'info', {z: 19}), arrow(165, 125, 205, 125), box(210, 85, 130, 80, 'libvirt', 'gray', {z: 20}), arrow(345, 125, 480, 125, GREEN, {w: 5}), box(490, 85, 130, 80, 'vm1\nrunning', 'good', {z: 20}),
      q(195, 25, 330, 44, t(360, 56, 'virsh autostart vm1', {m: 1, b: 1, z: 22, c: GREEN})), t(320, 215, 'virsh start only works for now', {c: GRAY, z: 16}),
    ],
  },
  'kickstart-file': {
    hook: 'Anaconda (ks) leaves its answers in root\'s home.',
    draw: ({q}) => [
      box(20, 80, 170, 85, 'manual install\n(Anaconda)', 'info', {z: 18}), arrow(195, 122, 230, 122), q(235, 80, 215, 85, box(235, 80, 215, 85, '/root/\nanaconda-ks.cfg', 'good', {m: 1, z: 20})),
      ...[30, 100, 170].flatMap((y) => [arrow(455, 122, 500, y + 25, INK, {w: 2}), box(505, y, 115, 50, 'same VM', 'gray', {z: 17})]), t(342, 60, 'your answers, saved', {c: GRAY, z: 16}), t(342, 205, 'kickstart: repeat it', {b: 1, z: 17}),
    ],
  },
};

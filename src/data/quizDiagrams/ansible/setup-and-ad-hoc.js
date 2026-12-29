import {t, box, arrow, person, disk, GRAY, RED, GREEN, BLUE} from '../kit.js';

export default {
  'ping-module': {
    hook: 'pong = I got in and Python works. It is not a network ping.',
    draw: ({q, chain}) => [
      t(320, 32, 'ansible web1 -m ping', {m: 1, b: 1, z: 19, c: BLUE}), chain([['SSH login\nworks', 'good', 1], ['Python\nworks', 'good', 1], ['pong', 'info']], {y: 50, h: 80}),
      t(20, 185, 'not proved:', {a: 'start', b: 1, z: 17}), q(130, 155, 490, 55, box(130, 155, 490, 55, 'ICMP,  root rights,  packages', 'gray', {z: 18})),
    ],
  },
  'become-flag': {
    hook: '-b = become the boss.',
    draw: ({q, term}) => [
      term(20, 15, 600, 60, ['ansible web {?|-b} -m package -a "name=git state=present"'], {z: 18}),
      person(60, 100, BLUE, 'you'), arrow(100, 122, 243, 122, RED), box(250, 90, 370, 60, 'install software: permission error', 'bad', {z: 18}),
      person(60, 180, GREEN), arrow(100, 202, 123, 202), q(130, 172, 95, 60, box(130, 172, 95, 60, 'root', 'good', {z: 20})), arrow(228, 202, 246, 202, GREEN), box(250, 172, 370, 60, 'install software: works', 'good', {z: 18}),
    ],
  },
  'first-config': {
    hook: 'The first file found wins. Nothing is merged.',
    draw: ({q, back}) => [
      box(20, 25, 300, 80, 'current folder\n./ansible.cfg', 'info', {z: 20}), arrow(325, 65, 383, 65), q(390, 25, 230, 80, box(390, 25, 230, 80, 'used', 'good', {z: 26})),
      box(20, 130, 300, 80, 'home folder\n~/.ansible.cfg', 'gray', {z: 20}), arrow(325, 170, 383, 170), q(390, 130, 230, 80, box(390, 130, 230, 80, 'ignored', 'gray', {z: 26})),
      back(t(320, 237, 'only the variable ANSIBLE_CONFIG is looked at earlier', {c: GRAY})),
    ],
  },
  'uptime-ad-hoc': {
    hook: 'No -m? Then it is command, and -a is what you would type.',
    draw: ({q, term}) => [
      term(100, 20, 440, 80, ['ansible all {?|-a uptime}'], {z: 28}),
      box(20, 130, 180, 90, 'all\nevery server', 'info', {z: 20}), q(230, 130, 180, 90, box(230, 130, 180, 90, 'no -m\nmodule command', 'gray', {z: 18})), q(440, 130, 180, 90, box(440, 130, 180, 90, '-a\nits argument', 'good', {z: 20})),
    ],
  },
  'ad-hoc-job': {
    hook: 'Ask once: ad hoc. Do it again: playbook.',
    draw: (p) => p.cards([
      {top: 'a question\nyou ask once', big: 'ad hoc', sub: 'free disk space?', hit: 1},
      {top: 'a job you\nwill repeat', big: 'playbook', sub: 'new servers, deployments,\nSSH settings'},
    ]),
  },
};

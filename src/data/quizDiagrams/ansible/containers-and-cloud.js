import {t, box, arrow, GRAY, GREEN, BLUE} from '../kit.js';

export default {
  'create-order': {
    hook: 'Build it, list it, wait for it, configure it.',
    draw: (p) => p.steps(['Create the servers\nthrough the API', 'Put them in a group\nadd_host', 'Wait until\nSSH answers', 'Second play\nconfigures the group']),
  },
  'new-image-tag': {
    hook: 'New tag, same name: the old container is swapped out.',
    draw: ({q}) => [
      box(20, 30, 180, 75, 'running now\nshop-api:1.4', 'gray', {z: 18}), box(20, 145, 180, 75, 'playbook wants\nshop-api:1.5', 'info', {z: 18}),
      arrow(205, 67, 262, 110), arrow(205, 182, 262, 140), box(268, 90, 120, 70, 'compare', 'warn', {z: 18}), arrow(393, 125, 428, 125),
      q(435, 45, 185, 160, box(435, 45, 185, 70, '1.4 removed', 'bad', {z: 18}), box(435, 135, 185, 70, '1.5 started\nin its place', 'good', {z: 18})),
    ],
  },
  'baked-image': {
    hook: 'Bake the cake once, then just serve slices.',
    draw: ({q, chain}) => [
      t(20, 30, 'configure each server at its start', {a: 'start', b: 1, z: 16}), chain([['boot'], ['install'], ['configure'], ['ready', 'good']], {y: 42, h: 60}),
      t(20, 148, 'baked image', {a: 'start', b: 1, z: 16, c: BLUE}), box(20, 160, 124, 60, 'boot', 'gray', {z: 16}), arrow(147, 190, 174, 190),
      q(179, 160, 441, 60, box(179, 160, 124, 60, 'ready', 'good', {z: 16}), t(465, 185, 'fast, and all the same', {c: GREEN, b: 1, z: 18}), t(465, 208, 'but a small change needs a new image', {c: GRAY})),
    ],
  },
  'hosts-localhost': {
    hook: 'You cannot SSH into a server that is not born yet.',
    draw: ({q, back}) => [
      t(105, 60, 'hosts: localhost', {m: 1, b: 1, z: 16, c: BLUE}), box(20, 80, 170, 90, 'control node', 'info', {z: 18}), arrow(195, 125, 251, 125),
      q(258, 80, 160, 90, box(258, 80, 160, 90, 'API of the\nprovider', 'good', {z: 18})), arrow(423, 125, 472, 125), q(480, 80, 140, 90, box(480, 80, 140, 90, 'new server\nnot there yet', 'gray', {z: 17})),
      back(t(320, 215, 'the work is a request, so it runs at home', {c: GRAY, z: 16})),
    ],
  },
  'meta-hostvars': {
    hook: '_meta = everybody\'s details in one call, not one call each.',
    draw: ({q, term}) => [
      t(165, 32, 'without _meta', {b: 1, z: 17}), t(475, 32, 'with _meta', {b: 1, z: 17, c: BLUE}),
      q(20, 48, 290, 180, term(20, 48, 290, 180, ['script --list', '{r|script --host web1}', '{r|script --host web2}', '{r|script --host web3}', '{r|…}'], {z: 18})),
      q(330, 48, 290, 180, term(330, 48, 290, 60, ['{g|script --list}'], {z: 18}), t(475, 150, '1 call', {z: 26, b: 1, c: GREEN}), t(475, 180, 'hostvars are already inside', {c: GRAY, z: 16})),
    ],
  },
  'network-modules': {
    hook: 'No Python on the switch: the module stays home and sends commands.',
    draw: ({q, back, shown}) => [
      box(20, 25, 230, 85, 'control node', 'gray', {z: 18}), arrow(255, 67, 393, 67), t(324, 55, 'module', {b: 1}), box(400, 25, 220, 85, 'Linux server\nmodule runs here', 'gray', {z: 18}),
      q(20, 140, 230, 85, box(20, 140, 230, 85, 'control node\nmodule runs here', 'good', {z: 18})), arrow(255, 182, 393, 182, GREEN), back(t(324, 170, 'commands', {b: 1, c: GREEN})), box(400, 140, 220, 85, shown ? 'switch\nno Python' : 'switch', 'info', {z: 18}),
    ],
  },
};

import {t, box, arrow, disk, GRAY, RED} from '../kit.js';

export default {
  'play-order': {
    hook: 'Facts first, then build from the back to the front door.',
    draw: (p) => p.steps(['All servers\nbase packages, facts', 'Database\nset up', 'Web servers\nconfigure nginx', 'Load balancer\ngets the web addresses']),
  },
  'facts-earlier-play': {
    hook: 'Somebody asked the web servers earlier in the same run.',
    draw: ({q}) => [
      q(20, 60, 180, 120, box(20, 60, 180, 120, 'earlier play\nhosts: all\ngathers facts', 'good', {z: 19})), arrow(205, 120, 248, 120), q(255, 60, 140, 120, disk(255, 60, 140, 120, 'web1, web2\naddresses', 'good', {z: 17})), arrow(400, 120, 443, 120),
      box(450, 60, 170, 120, 'play for lb\ntemplate', 'info', {z: 19}), t(535, 212, 'gathers facts of lb only', {c: GRAY}),
    ],
  },
  'started-enabled': {
    hook: 'Describe the goal, not the difference. No when needed.',
    draw: ({q}) => [
      ...['Ubuntu', 'Rocky Linux'].map((s, i) => t([240, 510][i], 28, s, {b: 1, z: 18})), t(20, 73, 'installed', {a: 'start', b: 1, z: 16}), t(20, 142, 'task', {a: 'start', b: 1, z: 16}), t(20, 212, 'effect', {a: 'start', b: 1, z: 16}),
      box(125, 42, 230, 52, 'already running', 'good', {z: 18}), box(395, 42, 225, 52, 'not running', 'bad', {z: 18}),
      q(125, 110, 495, 54, box(125, 110, 495, 54, 'state: started   enabled: true', 'info', {m: 1, z: 19})),
      q(125, 180, 230, 52, box(125, 180, 230, 52, 'ok, nothing to do', 'good', {z: 18})), q(395, 180, 225, 52, box(395, 180, 225, 52, 'starts it', 'good', {z: 18})),
    ],
  },
  'add-web3': {
    hook: 'Talk to the group, not to its members.',
    draw: ({q}) => [
      box(20, 20, 180, 210, '', 'gray'), t(110, 45, 'inventory  [web]', {b: 1, z: 16}), box(40, 58, 140, 44, 'web1', 'plain', {m: 1, z: 18}), box(40, 112, 140, 44, 'web2', 'plain', {m: 1, z: 18}), box(40, 166, 140, 44, 'web3  new', 'warn', {m: 1, z: 18}),
      arrow(205, 100, 283, 70), arrow(205, 150, 283, 180), q(290, 25, 330, 88, box(290, 25, 330, 88, 'template loops over the group\nno edit', 'good', {z: 19})), q(290, 137, 330, 88, box(290, 137, 330, 88, 'play has hosts: web\nno edit', 'good', {z: 19})),
    ],
  },
  'template-differs': {
    hook: 'A clock in the template never reads the same twice.',
    draw: ({term, back}) => [
      t(150, 32, 'run 1', {b: 1, z: 17}), t(490, 32, 'run 2', {b: 1, z: 17}),
      term(20, 45, 260, 110, ['# {?|made at 10:01}', 'listen 80;', 'root /srv/www;'], {z: 19}), term(360, 45, 260, 110, ['# {?|made at 10:02}', 'listen 80;', 'root /srv/www;'], {z: 19}), t(320, 112, '≠', {z: 40, b: 1, c: RED}),
      box(200, 178, 240, 50, 'changed, every time', 'bad', {z: 18}),
    ],
  },
};

import {t, box, arrow, cross, tick, GRAY, RED, GREEN, BLUE} from '../kit.js';

export default {
  'section-order': {
    hook: 'pre, roles, tasks, post. The order in the file does not matter.',
    draw: (p) => p.steps(['pre_tasks', 'roles', 'tasks', 'post_tasks']),
  },
  'role-tasks-file': {
    hook: 'The folder already says "tasks". Start with the first dash.',
    draw: ({q, term, back}) => [
      t(155, 32, 'site.yml', {m: 1, b: 1, z: 16}), t(475, 32, 'roles/web/tasks/main.yml', {m: 1, b: 1, z: 16, c: BLUE}),
      term(20, 45, 270, 150, ['- hosts: web', '  roles:', '    - web'], {z: 19}), q(330, 45, 290, 150, term(330, 45, 290, 150, ['{g|- name: Install nginx}', '  package: …', '{g|- name: Start nginx}', '  service: …'], {z: 19})),
      back(t(475, 224, 'no hosts:, no tasks:', {c: GREEN, b: 1, z: 16})),
    ],
  },
  'role-vars-strong': {
    hook: 'defaults = please change me. vars = hands off.',
    draw: ({q, back}) => [
      arrow(30, 45, 610, 45, GRAY), t(20, 30, 'weaker', {a: 'start', c: GRAY, b: 1, z: 16}), t(620, 30, 'stronger', {a: 'end', c: GRAY, b: 1, z: 16}),
      q(20, 75, 180, 100, box(20, 75, 180, 100, 'role\ndefaults/', 'good', {z: 20})), q(230, 75, 180, 100, box(230, 75, 180, 100, 'inventory\ngroup_vars/', 'info', {z: 20})), q(440, 75, 180, 100, box(440, 75, 180, 100, 'role\nvars/', 'bad', {z: 20})),
      back(t(110, 210, 'use this for settings', {c: GREEN, b: 1, z: 16}), t(530, 210, 'your value loses', {c: RED, b: 1, z: 16})),
    ],
  },
  'include-loop': {
    hook: 'import = printed in advance. include = decided live, so it can loop.',
    draw: ({q}) => [
      t(410, 32, 'file is read', {b: 1, z: 17}), t(570, 32, 'loop?', {b: 1, z: 17}),
      q(20, 50, 260, 75, box(20, 50, 260, 75, 'import_tasks', 'gray', {m: 1, z: 23})), q(300, 50, 220, 75, box(300, 50, 220, 75, 'before the run', 'gray', {z: 19})), cross(570, 87, 12),
      q(20, 150, 260, 75, box(20, 150, 260, 75, 'include_tasks', 'good', {m: 1, z: 23})), q(300, 150, 220, 75, box(300, 150, 220, 75, 'during the run', 'good', {z: 19})), tick(570, 187, 13),
    ],
  },
  'shared-variable': {
    hook: 'Roles share one room. Put your name on your things.',
    draw: ({q, back}) => [
      box(20, 25, 190, 80, 'role web\nport: 80', 'info', {z: 20}), box(20, 145, 190, 80, 'role db\nport: 5432', 'info', {z: 20}),
      arrow(215, 65, 273, 105), arrow(215, 185, 273, 145), q(280, 80, 130, 90, box(280, 80, 130, 90, 'one port\nfor both', 'bad', {z: 20})), arrow(415, 125, 453, 125, GREEN), q(460, 60, 160, 130, box(460, 60, 160, 130, 'web_port\ndb_port', 'good', {m: 1, z: 22})), back(t(540, 215, 'the fix', {c: GREEN, b: 1, z: 16})),
    ],
  },
  'pin-version': {
    hook: 'Pin the version, or a new one surprises you.',
    draw: ({q}) => [
      t(330, 34, 'today', {b: 1, z: 17}), t(530, 34, 'next month', {b: 1, z: 17}),
      box(20, 50, 200, 75, 'no version', 'gray', {z: 20}), box(240, 50, 180, 75, 'role 1.2', 'gray', {z: 20}), q(440, 50, 180, 75, box(440, 50, 180, 75, 'role 2.0\nsurprise!', 'bad', {z: 20})),
      box(20, 150, 200, 75, 'version: 1.2', 'info', {m: 1, z: 20}), box(240, 150, 180, 75, 'role 1.2', 'gray', {z: 20}), q(440, 150, 180, 75, box(440, 150, 180, 75, 'role 1.2\nthe same', 'good', {z: 20})),
    ],
  },
};

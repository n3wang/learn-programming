import {t, box, arrow, GREEN} from '../kit.js';

export default {
  'pattern-and': {
    hook: ':& = in both. :! = but not. A plain : = either.',
    draw: (p) => p.cards([
      {top: 'db or tokyo', big: 'db:tokyo', sub: 'either group'},
      {top: 'db and tokyo', big: 'db:&tokyo', sub: 'in both groups', hit: 1},
      {top: 'db without tokyo', big: 'db:!tokyo', sub: 'all other db'},
    ], {mark: true, z: 26}),
  },
  'many-groups': {
    hook: 'Groups are labels, not drawers. A host can wear many.',
    draw: ({q, shown}) => [
      ...[['web', 'port'], ['paris', 'time zone'], ['staging', 'log level']].flatMap(([g, v], i) => [box(20, 20 + i * 76, 190, 58, shown ? `${g}:  ${v}` : g, 'info', {z: 18}), arrow(215, 49 + i * 76, 268, [105, 125, 145][i])]),
      box(275, 85, 110, 80, 'web1', 'warn', {m: 1, z: 22}), arrow(390, 125, 433, 125), q(440, 45, 180, 160, box(440, 45, 180, 160, 'port\ntime zone\nlog level\nall of them', 'good', {z: 19})),
    ],
  },
  'group-vars-path': {
    hook: 'group_vars / name of the group. Ansible finds it alone.',
    draw: ({q, term}) => [
      term(20, 20, 330, 210, ['project/', '  inventory.ini   {d|[web]}', '  site.yml', '  {?|group_vars/}', '    {?|web.yml}'], {z: 19}),
      arrow(355, 125, 413, 125, GREEN), box(420, 75, 200, 100, 'every host of\nthe group web', 'info', {z: 19}),
    ],
  },
  'two-inventories': {
    hook: 'Same recipe, two kitchens. Taste it in staging first.',
    draw: ({q}) => [
      q(20, 85, 160, 80, box(20, 85, 160, 80, 'the same\nplaybook', 'good', {z: 20})), arrow(185, 110, 243, 72), arrow(185, 140, 243, 182),
      box(250, 30, 180, 75, 'inventory\nstaging', 'info', {z: 19}), box(250, 145, 180, 75, 'inventory\nproduction', 'warn', {z: 19}), arrow(435, 67, 463, 67), arrow(435, 182, 463, 182),
      q(470, 30, 150, 75, box(470, 30, 150, 75, 'test here', 'good', {z: 19})), q(470, 145, 150, 75, box(470, 145, 150, 75, 'then deploy\nwhat you tested', 'good', {z: 18})),
    ],
  },
  'dynamic-inventory': {
    hook: 'Servers that change need a list that asks.',
    draw: ({q, chain}) => [
      t(20, 28, 'list written by hand', {a: 'start', b: 1, z: 16}), chain([['playbook\nstarts', 'gray'], ['reads the file', 'gray'], ["yesterday's\nservers", 'bad']], {y: 40, h: 68}),
      t(20, 143, 'the right way', {a: 'start', b: 1, z: 16, c: GREEN}), chain([['playbook\nstarts', 'gray'], ['asks the\ncloud provider', 'good', 1], ["today's\nservers", 'good']], {y: 155, h: 68}),
    ],
  },
};

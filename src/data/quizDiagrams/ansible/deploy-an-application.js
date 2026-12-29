import {t, box, arrow, person, GRAY, GREEN, BLUE} from '../kit.js';

export default {
  'deploy-order': {
    hook: 'Code, libraries, settings, database, restart.',
    draw: (p) => p.steps(['Check out\nthe new code', 'Install\nthe libraries', 'Write the\nsettings file', 'Migrate\nthe database', 'Restart the\napplication']),
  },
  'tag-not-branch': {
    hook: 'A branch is a moving train. A tag is a station.',
    draw: ({q}) => [
      t(330, 34, 'web1, Monday', {b: 1, z: 17}), t(530, 34, 'web2, Friday', {b: 1, z: 17}),
      box(20, 50, 200, 75, 'main', 'gray', {m: 1, z: 24}), q(240, 50, 180, 75, box(240, 50, 180, 75, 'commit a1', 'gray', {z: 20})), q(440, 50, 180, 75, box(440, 50, 180, 75, 'commit f7\ndifferent!', 'bad', {z: 20})),
      box(20, 150, 200, 75, 'v1.4', 'info', {m: 1, z: 24}), q(240, 150, 180, 75, box(240, 150, 180, 75, 'commit c3', 'good', {z: 20})), q(440, 150, 180, 75, box(440, 150, 180, 75, 'commit c3\nthe same', 'good', {z: 20})),
    ],
  },
  'migration-when': {
    hook: 'Set the table before the guests sit down.',
    draw: ({chain, back}) => [
      t(320, 40, 'old version runs  →  new version runs', {b: 1, z: 18}),
      chain([['new code\n+ settings', 'info', 1], ['migrate the\ndatabase', 'good', 1], ['restart', 'info', 1]], {y: 75, h: 85, gap: 45}),
      back(t(110, 195, 'brings the migration', {c: GRAY}), t(320, 195, 'needs code and settings', {c: GREEN, b: 1}), t(530, 195, 'finds tables that fit', {c: GRAY})),
    ],
  },
  'become-user': {
    hook: 'become = switch. become_user = to whom.',
    draw: ({term}) => [
      person(120, 25, BLUE, 'deploy'), arrow(165, 50, 465, 50, GREEN), t(315, 38, 'for this task', {b: 1, z: 16}), person(515, 25, GREEN, 'postgres'),
      term(20, 105, 600, 120, ['- name: Create the database', '  {?|become: true}', '  {?|become_user: postgres}'], {z: 22}),
    ],
  },
  'changed-when': {
    hook: 'changed_when: you say what counts as a change.',
    draw: ({q, term}) => [
      term(20, 20, 600, 62, ['{?|changed_when: "\'Applied\' in result.stdout"}'], {z: 21}),
      box(20, 102, 330, 55, '"Applied 2 migrations"', 'gray', {m: 1, z: 18}), arrow(355, 130, 413, 130), q(420, 102, 200, 55, box(420, 102, 200, 55, 'changed', 'warn', {z: 21})),
      box(20, 175, 330, 55, '"Nothing to do"', 'gray', {m: 1, z: 18}), arrow(355, 203, 413, 203), q(420, 175, 200, 55, box(420, 175, 200, 55, 'ok', 'good', {z: 21})),
    ],
  },
  'no-rollback': {
    hook: 'No undo button. Fix it and press play again.',
    draw: ({chain}) => [
      t(20, 28, 'this run', {a: 'start', b: 1, z: 16}), chain([['step 1\ndone', 'good'], ['step 2\ndone', 'good'], ['step 3\nfails', 'bad'], ['step 4\nnot reached', 'gray']], {y: 40, h: 68}),
      t(20, 143, 'next run', {a: 'start', b: 1, z: 16}), chain([['step 1\nstill there: ok', 'good', 1], ['step 2\nstill there: ok', 'good', 1], ['step 3\nruns', 'info', 1], ['step 4\nruns', 'info', 1]], {y: 155, h: 68}),
    ],
  },
};

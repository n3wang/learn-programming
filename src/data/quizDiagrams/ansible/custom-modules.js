import {t, box, arrow, GRAY, RED, GREEN, BLUE} from '../kit.js';

export default {
  'module-order': {
    hook: 'Pack, ship and run, answer, clean up.',
    draw: (p) => p.steps(['Pack module and\narguments in one file', 'Copy to the server,\nPython runs it', 'The module prints\na JSON object', 'Remove the file,\nshow the result']),
  },
  'json-stdout': {
    hook: 'A module talks JSON: one object, printed, done.',
    draw: ({q, term, back}) => [
      box(20, 75, 130, 90, 'your\nmodule', 'info', {z: 20}), arrow(155, 120, 193, 120), q(200, 50, 250, 140, term(200, 50, 250, 140, ['{', '  "changed": {g|true}', '}'], {z: 20})), arrow(455, 120, 493, 120), box(500, 75, 120, 90, 'Ansible', 'gray', {z: 20}),
      back(t(325, 220, 'standard output, by exit_json or fail_json', {c: GRAY, z: 16})),
    ],
  },
  'check-mode-support': {
    hook: 'No promise of safety, no dry run: Ansible skips it.',
    draw: ({q}) => [
      t(320, 30, 'ansible-playbook --check', {m: 1, b: 1, z: 18, c: BLUE}),
      box(20, 50, 290, 75, 'supports_check_mode=True', 'gray', {m: 1, z: 17}), arrow(315, 87, 363, 87), box(370, 50, 250, 75, 'runs, only pretends', 'gray', {z: 19}),
      box(20, 150, 290, 75, 'nothing declared', 'warn', {z: 19}), arrow(315, 187, 363, 187), q(370, 150, 250, 75, box(370, 150, 250, 75, 'skipped', 'good', {z: 24})),
    ],
  },
  'no-log': {
    hook: 'Declare the argument, declare it secret: no_log=True.',
    draw: ({q, term}) => [
      term(20, 40, 340, 170, ['{?|argument_spec} = dict(', '  password=dict(', '    {?|no_log=True}', '  ))'], {z: 19}),
      arrow(365, 125, 413, 125), t(520, 60, 'in logs and output', {b: 1, z: 16}), q(420, 80, 200, 90, box(420, 80, 200, 90, '********', 'good', {m: 1, z: 28})),
    ],
  },
  'callback-plugin': {
    hook: 'callback = Ansible calls you back when something happens.',
    draw: (p) => p.cards([
      {top: 'works on\na server', big: 'module', sub: 'copy, service'},
      {top: 'changes\na value', big: 'filter', sub: 'upper, sort'},
      {top: 'fetches\ndata', big: 'lookup', sub: 'a file, a secret'},
      {top: 'hears events\nof the run', big: 'callback', sub: 'run is over:\nwrite to the chat', hit: 1},
    ]),
  },
  'always-changed': {
    hook: 'Look before you write. No difference, no change.',
    draw: ({chain}) => [
      t(20, 28, 'this module', {a: 'start', b: 1, z: 16, c: RED}), chain([['sets the value\nevery run', 'gray'], ['changed=True\nevery run', 'gray'], ['handlers run\nfor nothing', 'bad', 1]], {y: 40, h: 68}),
      t(20, 143, 'a good module', {a: 'start', b: 1, z: 16, c: GREEN}), chain([['compares\nfirst', 'good', 1], ['same value:\nchanged=False', 'good', 1], ['handlers\nstay quiet', 'good', 1]], {y: 155, h: 68}),
    ],
  },
};

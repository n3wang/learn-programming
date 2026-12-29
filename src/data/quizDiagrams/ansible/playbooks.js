import {t, box, arrow, RED, GREEN, BLUE} from '../kit.js';

export default {
  'run-order': {
    hook: 'Facts, tasks one by one, recap.',
    draw: (p) => p.steps(['Gather facts\nweb1 and web2', 'Task 1\nweb1 and web2', 'Task 2\nweb1 and web2', 'Recap\nper host']),
  },
  'indent-state': {
    hook: 'One step too far left. state belongs inside the module.',
    draw: ({q, term, shown}) => [
      t(165, 32, 'your task', {b: 1, z: 17}), t(475, 32, 'fixed', {b: 1, z: 17, c: GREEN}),
      term(20, 45, 290, 150, ['- name: Install nginx', '  package:', '    name: nginx', shown ? '  {r|state: present}' : '  state: present'], {z: 19}),
      q(330, 45, 290, 150, term(330, 45, 290, 150, ['- name: Install nginx', '  package:', '    name: nginx', '    {g|state: present}'], {z: 19})),
      t(320, 226, "'state' is not a valid attribute for a Task", {m: 1, z: 16, c: RED}),
    ],
  },
  'yaml-brace': {
    hook: 'Starts with { = dictionary. Put quotes around it.',
    draw: ({q}) => [
      ...[['msg: Hello {{ user }}', 'starts with H: text', 'good', 0], ['msg: {{ user }}', 'starts with {: dictionary!', 'bad', 0], ['msg: "{{ user }}"', 'starts with ": text', 'good', 1]].flatMap(([a, b, c, hid], i) => {
        const y = 18 + i * 76;
        const left = box(20, y, 300, 62, a, 'dark', {m: 1, z: 19});
        return [hid ? q(20, y, 300, 62, left) : left, arrow(325, y + 31, 363, y + 31), q(370, y, 250, 62, box(370, y, 250, 62, b, c, {z: 18}))];
      }),
    ],
  },
  'task-by-task': {
    hook: 'Everybody finishes task 1 before anybody starts task 2.',
    draw: ({q}) => [
      t(300, 32, 'web1', {m: 1, b: 1, z: 18}), t(520, 32, 'web2', {m: 1, b: 1, z: 18}),
      ...[0, 1, 2].flatMap((i) => [box(20, 45 + i * 65, 150, 54, `task ${i + 1}`, 'info', {z: 19}), ...[200, 420].map((x) => q(x, 45 + i * 65, 200, 54, box(x, 45 + i * 65, 200, 54, ['1st', '2nd', '3rd'][i], ['good', 'warn', 'gray'][i], {z: 22})))]),
    ],
  },
  'failed-host': {
    hook: 'The one who falls drops out. The others run on.',
    draw: ({q}) => [
      t(300, 32, 'web1', {m: 1, b: 1, z: 18}), t(520, 32, 'web2', {m: 1, b: 1, z: 18}),
      ...[0, 1, 2].map((i) => box(20, 45 + i * 65, 150, 54, `task ${i + 1}`, 'info', {z: 19})),
      box(200, 45, 200, 54, 'ok', 'good', {z: 20}), box(420, 45, 200, 54, 'ok', 'good', {z: 20}), box(200, 110, 200, 54, 'ok', 'good', {z: 20}), box(420, 110, 200, 54, 'failed', 'bad', {z: 20}),
      q(200, 175, 200, 54, box(200, 175, 200, 54, 'runs', 'good', {z: 20})), q(420, 175, 200, 54, box(420, 175, 200, 54, 'out of the run', 'gray', {z: 20})),
    ],
  },
  'syntax-check': {
    hook: 'It reads the script. It never visits the stage.',
    draw: ({q}) => [
      box(20, 75, 150, 100, 'playbook\nfile', 'info', {z: 20}), t(95, 205, '--syntax-check', {m: 1, b: 1, z: 15, c: BLUE}),
      ...[['unknown keyword', 1], ['package does not exist', 0], ['service will not start', 0], ['folder is missing', 0]].flatMap(([s, ok], i) => {
        const y = 18 + i * 55;
        return [box(200, y, 270, 46, s, 'plain', {z: 18}), q(490, y, 130, 46, ok ? box(490, y, 130, 46, 'found', 'good', {z: 18}) : box(490, y, 130, 46, 'not seen', 'gray', {z: 18}))];
      }),
    ],
  },
};

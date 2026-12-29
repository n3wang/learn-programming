import {t, box, arrow} from '../kit.js';

export default {
  'precedence': {
    hook: 'all < group < play. The play has the last word.',
    draw: ({q}) => [
      ...[['group_vars/all.yml', '80', 'weakest', 'gray'], ['group_vars/web.yml', '8080', 'beats all', 'gray'], ['vars of the play', '9090', 'wins', 'good']].flatMap(([f, v, r, c], i) => {
        const x = 20 + i * 207;
        return [box(x, 25, 186, 100, `${f}\n${v}`, 'info', {z: 19}), arrow(x + 93, 128, x + 93, 150), q(x, 157, 186, 68, box(x, 157, 186, 68, r, c, {z: 22}))];
      }),
    ],
  },
  'result-stdout': {
    hook: 'stdout = what came out. rc = return code.',
    draw: (p) => p.cards([
      {top: 'printed text', big: '.stdout', sub: 'result.stdout', hit: 1},
      {top: 'printed errors', big: '.stderr', sub: 'result.stderr'},
      {top: 'exit code', big: '.rc', sub: '0 = success'},
    ], {mark: true}),
  },
  'hostvars': {
    hook: "hostvars = look into another host's pockets, once they are filled.",
    draw: ({q}) => [
      box(20, 80, 130, 90, 'web1', 'info', {m: 1, z: 22}), arrow(155, 125, 188, 125), q(195, 80, 120, 90, box(195, 80, 120, 90, 'facts\ngathered', 'good', {z: 19})), arrow(320, 125, 348, 125),
      q(355, 80, 150, 90, box(355, 80, 150, 90, "hostvars\n['web1']", 'good', {m: 1, z: 19})), arrow(510, 125, 528, 125), box(533, 80, 87, 90, 'lb', 'warn', {m: 1, z: 22}), t(320, 40, 'the load balancer needs the address of web1', {b: 1, z: 17}),
    ],
  },
  'skipped-register': {
    hook: 'A skipped task still leaves a note: "skipped". No text in it.',
    draw: ({q, term}) => [
      term(20, 20, 600, 75, ['register: check', 'when: false          {b|skipping: [web1]}'], {z: 20}),
      ...[['check', 'is defined', 'good'], ['check is skipped', 'true', 'good'], ['check.stdout', 'not there', 'bad']].flatMap(([a, b, c], i) => {
        const x = 20 + i * 207;
        return [t(x + 93, 128, a, {m: 1, b: 1, z: 16}), q(x, 142, 186, 80, box(x, 142, 186, 80, b, c, {z: 22}))];
      }),
    ],
  },
  'role-defaults': {
    hook: 'Put it where everybody can beat it: defaults.',
    draw: ({q}) => [
      t(110, 32, 'role sets port 80 in', {b: 1, z: 16}), t(320, 32, 'inventory', {b: 1, z: 16}), t(530, 32, 'result', {b: 1, z: 16}),
      q(20, 48, 180, 75, box(20, 48, 180, 75, 'defaults/', 'good', {m: 1, z: 23})), box(230, 48, 180, 75, 'port: 8080', 'info', {m: 1, z: 20}), arrow(415, 85, 433, 85), box(440, 48, 180, 75, '8080\nthe user decides', 'good', {z: 19}),
      q(20, 150, 180, 75, box(20, 150, 180, 75, 'vars/', 'gray', {m: 1, z: 23})), box(230, 150, 180, 75, 'port: 8080', 'info', {m: 1, z: 20}), arrow(415, 187, 433, 187), box(440, 150, 180, 75, '80\nuser ignored', 'bad', {z: 19}),
    ],
  },
};

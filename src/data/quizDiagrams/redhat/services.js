import {t, box, line, arrow, curve, cross, tick, dot, person, lock, key, disk, folder, INK, GRAY, RED, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  'start-enable': {
    hook: 'start = now. enable = every boot. enable --now = both.',
    draw: ({q}) => [
      line(330, 20, 330, 235, RED, {d: 1}), t(330, 16, 'reboot', {c: RED, b: 1}),
      box(20, 35, 130, 70, 'start', 'gray', {m: 1, z: 22}), box(165, 35, 145, 70, 'running', 'good', {z: 19}), box(350, 35, 270, 70, 'down', 'bad', {z: 22}),
      q(20, 145, 130, 70, box(20, 145, 130, 70, 'enable\n--now', 'info', {m: 1, z: 20})), box(165, 145, 145, 70, 'running', 'good', {z: 19}), q(350, 145, 270, 70, box(350, 145, 270, 70, 'running again', 'good', {z: 22})),
    ],
  },
  'active-exited': {
    hook: 'exited = job done, went home. Not a crash.',
    draw: (p) => p.cards([
      {top: 'active (running)', big: 'works', sub: 'still busy'},
      {top: 'active (exited)', big: 'done', sub: 'one-time job\nended fine', hit: 1},
      {top: 'failed', big: 'crash', sub: 'read the journal'},
    ], {mark: true}),
  },
  'reload-restart': {
    hook: 'reload = change the menu. restart = close the restaurant.',
    draw: ({q}) => [
      ...[0, 1, 2].map((i) => person(45 + i * 42, 40, BLUE)), ...[0, 1, 2].map((i) => person(45 + i * 42, 160, GRAY)),
      arrow(165, 60, 230, 60, GREEN), arrow(165, 180, 230, 180, RED, {d: 1}),
      q(240, 25, 160, 75, box(240, 25, 160, 75, 'reload', 'good', {m: 1, z: 24})), box(240, 145, 160, 75, 'restart', 'bad', {m: 1, z: 24}),
      box(420, 25, 200, 75, 'connections stay\nnew config read', 'good', {z: 18}), q(420, 145, 200, 75, box(420, 145, 200, 75, 'stopped first\nconnections cut', 'bad', {z: 18})),
    ],
  },
  'mask': {
    hook: 'mask = taped shut: nobody can start it, not even another unit.',
    draw: ({q}) => [
      ...['off now', 'off at boot', 'other units blocked'].map((s, i) => t([265, 390, 540][i], 32, s, {b: 1, z: 16})),
      ...[['stop', 1, 0, 0], ['disable', 0, 1, 0], ['mask', 0, 1, 1]].flatMap(([s, ...v], i) => {
        const y = 48 + i * 64;
        return [q(20, y, 180, 54, box(20, y, 180, 54, s, i === 2 ? 'good' : 'gray', {m: 1, z: 22})), ...v.map((k, j) => (k ? tick([265, 390, 540][j], y + 27) : cross([265, 390, 540][j], y + 27, 8)))];
      }),
    ],
  },
  'unit-file-place': {
    hook: '/etc is yours. /usr/lib belongs to the packages.',
    draw: ({q}) => [
      person(55, 35, GREEN, 'admin'), arrow(95, 60, 155, 60, GREEN), q(160, 25, 320, 75, box(160, 25, 320, 75, '/etc/systemd/system/', 'good', {m: 1, z: 21})), t(560, 60, 'wins', {b: 1, z: 20, c: GREEN}), t(560, 82, 'never overwritten', {c: GRAY}),
      box(15, 155, 90, 65, 'dnf\nupdate', 'gray', {z: 17}), arrow(108, 187, 155, 187), box(160, 150, 320, 75, '/usr/lib/systemd/system/', 'gray', {m: 1, z: 21}), t(560, 192, 'overwritten', {b: 1, z: 17, c: RED}),
    ],
  },
  'static-unit': {
    hook: 'static = no on-switch of its own. Others pull it in.',
    draw: ({q, term}) => [
      term(20, 25, 260, 200, ['{b|[Unit]}', '{b|[Service]}', '', '{?|(no [Install])}'], {z: 20}), 
      q(310, 25, 310, 80, box(310, 25, 310, 80, 'systemctl enable\nnothing to do', 'bad', {z: 19}), cross(335, 65, 9)), q(310, 145, 310, 80, box(310, 145, 130, 80, 'other unit', 'info', {z: 18}), arrow(445, 185, 485, 185, GREEN, {w: 4}), box(490, 145, 130, 80, 'starts it\nwhen needed', 'good', {z: 17})),
    ],
  },
};

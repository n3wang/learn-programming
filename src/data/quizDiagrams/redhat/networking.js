import {t, box, line, arrow, curve, cross, tick, dot, person, lock, key, disk, folder, INK, GRAY, RED, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  'con-up': {
    hook: 'modify edits the plan. up puts the plan to work.',
    draw: ({q}) => [
      disk(30, 60, 220, 120, 'saved profile\nnew address', 'info', {z: 18}), t(140, 40, 'nmcli con modify', {m: 1, b: 1, z: 17, c: BLUE}),
      arrow(260, 120, 400, 120, GREEN, {w: 5}), q(262, 55, 136, 44, t(330, 85, 'nmcli con up', {m: 1, b: 1, z: 18, c: GREEN})),
      q(410, 65, 210, 110, box(410, 65, 210, 110, 'device enp1s0\nnew address', 'good', {z: 18})), t(515, 40, 'ip addr shows this', {b: 1, z: 17}), t(515, 205, 'keeps the old one until then', {c: GRAY}),
    ],
  },
  'slash-26': {
    hook: '/26 cuts the network into blocks of 64: 0, 64, 128, 192.',
    draw: ({back, q}) => {
      const x = (n) => 30 + (n / 256) * 580;
      return [
        box(30, 95, 580, 50, '', 'gray'), t(30, 170, '.0', {b: 1}), t(610, 170, '.255', {b: 1}),
        back(...[0, 64, 128, 192].map((n, i) => box(x(n), 95, 145, 50, `.${n} block`, i === 1 ? 'info' : i === 2 ? 'warn' : 'gray')), ...[64, 128, 192].map((n) => t(x(n), 170, `.${n}`, {b: 1}))),
        t(x(70) - 8, 45, '192.168.1.70', {m: 1, b: 1, c: BLUE, z: 16}), arrow(x(70), 55, x(70), 88, BLUE), t(x(130) + 40, 45, '192.168.1.130', {m: 1, b: 1, c: AMBER, z: 16}), arrow(x(130), 55, x(130), 88, AMBER),
        q(120, 190, 400, 44, box(120, 190, 400, 44, 'different blocks: a router is needed', 'bad', {z: 18})),
      ];
    },
  },
  'default-route': {
    hook: 'No default route = no door out of the street.',
    draw: ({q}) => [
      box(20, 85, 110, 80, 'your host', 'info', {z: 17}), arrow(100, 80, 190, 45, GREEN), box(200, 15, 190, 60, 'local network', 'good', {z: 18}), tick(420, 45),
      arrow(135, 130, 195, 130, RED, {d: 1}), box(200, 95, 190, 70, 'default gateway\nmissing', 'bad', {z: 17}), cross(375, 108, 9),
      arrow(395, 130, 440, 130, RED, {d: 1}), q(445, 85, 175, 90, box(445, 85, 175, 90, 'other networks\nthe internet', 'bad', {z: 18})), t(20, 215, '$ ip route', {a: 'start', m: 1, b: 1, z: 17}), t(140, 215, 'no line starts with "default"', {a: 'start', c: RED, z: 17}),
    ],
  },
  'device-connection': {
    hook: 'Device = the socket in the wall. Connection = the settings you plug in.',
    draw: ({q}) => [
      box(30, 75, 190, 100, 'enp1s0', 'info', {m: 1, z: 24}), t(125, 55, 'one', {c: GRAY, z: 16}), q(30, 185, 190, 44, t(125, 214, 'DEVICE  hardware', {b: 1, z: 18, c: BLUE})),
      box(400, 40, 220, 60, 'office   10.0.0.5/24', 'good', {z: 18}), box(400, 115, 220, 60, 'home   DHCP', 'gray', {z: 18}), t(510, 25, 'many', {c: GRAY, z: 16}), q(400, 185, 220, 44, t(510, 214, 'CONNECTION  settings', {b: 1, z: 18, c: GREEN})),
      arrow(395, 70, 230, 110, GREEN, {w: 5}), line(395, 145, 235, 140, GRAY, {d: 1}), t(310, 70, 'active', {c: GREEN, b: 1}),
    ],
  },
  'resolv-conf': {
    hook: 'NetworkManager owns resolv.conf. Tell the connection, not the file.',
    draw: ({q}) => [
      q(20, 30, 180, 80, box(20, 30, 180, 80, 'connection\nipv4.dns', 'good', {z: 19})), arrow(205, 70, 235, 70, GREEN), q(240, 30, 170, 80, box(240, 30, 170, 80, 'Network-\nManager', 'info', {z: 19})), arrow(415, 70, 445, 70, GREEN),
      box(450, 30, 170, 80, '/etc/\nresolv.conf', 'gray', {m: 1, z: 18}), person(80, 160, RED, 'by hand'), curve('M110 185C300 215 510 200 535 118', RED, {d: 1}), cross(340, 196), t(450, 225, 'gone after reboot', {c: RED, b: 1, z: 17}),
    ],
  },
  'hosts-first': {
    hook: 'hosts: files dns = read left to right, first answer wins.',
    draw: ({q, term}) => [
      term(140, 12, 360, 48, ['hosts:  {y|files}  {b|dns}'], {z: 24}), box(20, 115, 130, 70, 'ping web', 'gray', {m: 1, z: 19}), arrow(155, 150, 195, 150),
      box(200, 95, 190, 110, '① files\n/etc/hosts\n10.0.0.5', 'warn', {z: 18}), q(400, 125, 44, 50, cross(420, 150)), box(450, 95, 170, 110, '② dns\n10.0.0.9', 'gray', {z: 18}),
      q(200, 210, 190, 34, t(295, 234, 'found: stop here', {b: 1, c: GREEN, z: 18})),
    ],
  },
};

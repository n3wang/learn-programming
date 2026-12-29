import {t, box, line, arrow, curve, cross, tick, dot, person, lock, key, disk, folder, INK, GRAY, RED, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  'permanent': {
    hook: '--permanent writes it down. --reload makes it happen.',
    draw: ({q, back}) => [
      t(160, 30, '--permanent', {m: 1, b: 1, z: 18, c: BLUE}), arrow(160, 38, 160, 62, BLUE),
      disk(40, 70, 240, 130, 'saved rules (disk)\nhttp added', 'info', {z: 18}), box(400, 70, 220, 130, 'running rules\nhttp ' + '…', 'gray', {z: 18}),
      back(box(400, 70, 220, 130, 'running rules\nhttp added', 'good', {z: 18})),
      arrow(290, 135, 390, 135, GREEN, {w: 5}), q(285, 75, 110, 44, t(340, 105, '--reload', {m: 1, b: 1, z: 19, c: GREEN})),
      t(510, 230, 'packets are judged here', {c: GRAY}),
    ],
  },
  'zone-order': {
    hook: 'Source, then interface, then default: who you are beats which door.',
    draw: ({q}) => [
      box(20, 80, 170, 90, 'packet\nfrom 192.168.122.40\non enp1s0', 'warn'), arrow(195, 125, 235, 125),
      ...[['1  source match?', 'internal', 'good'], ['2  interface match?', 'public', 'gray'], ['3  nothing matched', 'default zone', 'gray']].map(([a, b, s], i) =>
        q(245, 15 + i * 76, 375, 64, box(245, 15 + i * 76, 375, 64, '', s, {sw: i ? 2 : 4}), t(262, 53 + i * 76, a, {a: 'start', z: 18, b: 1}), t(604, 53 + i * 76, b, {a: 'end', z: 18, b: !i, c: i ? GRAY : GREEN}))),
    ],
  },
  'runtime-to-permanent': {
    hook: 'The name says the direction: runtime TO permanent.',
    draw: ({q}) => [
      box(30, 60, 200, 105, 'running rules\ntested, working', 'good', {z: 18}), disk(410, 52, 200, 118, 'saved rules\nold', 'gray', {z: 18}),
      arrow(240, 80, 400, 80, GREEN, {w: 5}), q(165, 6, 310, 38, t(320, 32, '--runtime-to-permanent', {m: 1, b: 1, z: 19, c: GREEN})),
      arrow(400, 135, 240, 135, RED), t(320, 160, '--reload', {m: 1, c: RED, b: 1}),
      q(90, 185, 460, 48, box(90, 185, 460, 48, 'reload copies the other way: your tests are lost', 'bad', {z: 17})),
    ],
  },
  'drop-block': {
    hook: 'drop = drops it on the floor, silently. block = says no.',
    draw: ({q}) => [
      person(50, 40), person(50, 160), arrow(90, 62, 280, 62), arrow(90, 178, 280, 178),
      box(290, 25, 130, 80, 'drop', 'gray', {z: 24, m: 1}), box(290, 140, 130, 80, 'block', 'bad', {z: 24, m: 1}),
      q(440, 25, 180, 80, box(440, 25, 180, 80, '… silence …\nsender times out', 'gray', {z: 17})),
      q(440, 140, 180, 80, box(440, 140, 180, 80, '"rejected"\nsender knows at once', 'bad', {z: 17})),
    ],
  },
  'service-name': {
    hook: 'A port is a number. A service is a name tag that can hold several.',
    draw: ({q}) => [
      t(160, 32, '--add-port', {m: 1, b: 1, z: 18}), t(470, 32, '--add-service', {m: 1, b: 1, z: 18}),
      box(40, 50, 240, 70, '443/tcp', 'gray', {m: 1, z: 24}), box(40, 140, 240, 40, '53/tcp', 'gray', {m: 1, z: 20}), box(40, 190, 240, 40, '53/udp', 'gray', {m: 1, z: 20}), 
      q(350, 50, 250, 70, box(350, 50, 250, 70, 'https\nsays why it is open', 'good', {z: 19})),
      q(350, 140, 250, 90, box(350, 140, 250, 90, 'dns\none name, both ports', 'good', {z: 19})),
      line(285, 85, 345, 85, GRAY, {d: 1}), line(285, 160, 345, 175, GRAY, {d: 1}), line(285, 210, 345, 195, GRAY, {d: 1}),
    ],
  },
  'rule-timeout': {
    hook: 'A timeout is a parachute: the bad rule removes itself.',
    draw: ({q}) => [
      line(40, 120, 600, 120, GRAY, {w: 5}), dot(90, 120, AMBER, 12), t(90, 95, 'add rule', {b: 1, z: 17}), dot(250, 120, RED, 12), t(250, 95, 'SSH locked out!', {b: 1, z: 17, c: RED}),
      q(370, 60, 240, 114, dot(490, 120, GREEN, 14), t(490, 90, '5 min: rule gone', {b: 1, z: 18, c: GREEN}), t(490, 160, 'you are back in', {b: 1, z: 18, c: GREEN})),
      q(90, 185, 460, 48, box(90, 185, 460, 48, 'firewall-cmd … --timeout=5m', 'good', {m: 1, z: 20})),
    ],
  },
};

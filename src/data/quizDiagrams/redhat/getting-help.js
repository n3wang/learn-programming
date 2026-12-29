import {t, box, line, arrow, curve, cross, tick, dot, person, lock, key, disk, folder, INK, GRAY, RED, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  'man-section': {
    hook: '5 = File: both start with F. 1 = commands, 8 = admin.',
    draw: (p) => p.cards([
      {top: 'commands\nanyone can run', big: '1', sub: 'man 1 passwd'},
      {top: 'file\nformats', big: '5', sub: 'man 5 shadow', hit: 1},
      {top: 'admin\ncommands', big: '8', sub: 'man 8 useradd'},
    ], {mark: true, z: 50}),
  },
  'man-next': {
    hook: 'n = next match, N = back to the previous one.',
    draw: ({q, term}) => [
      term(20, 15, 370, 220, ['… {y|timeout} in seconds …', '', '… default {y|timeout} is …', '', '… no {y|timeout} at all …', '/timeout'], {z: 19}),
      arrow(420, 40, 420, 105, GREEN, {w: 5}), arrow(420, 180, 420, 120, GRAY, {w: 5}),
      q(445, 40, 175, 56, box(445, 40, 175, 56, 'n   next', 'good', {z: 22})), q(445, 122, 175, 56, box(445, 122, 175, 56, 'N   previous', 'gray', {z: 20})),
      t(532, 220, 'Space only scrolls', {c: GRAY}),
    ],
  },
  'mandb': {
    hook: 'man -k searches an index. mandb builds the index.',
    draw: ({q, back}) => [
      box(20, 80, 170, 80, 'man -k word', 'info', {m: 1, z: 19}), arrow(195, 120, 245, 120), disk(250, 60, 170, 120, 'index of\nman pages', 'warn', {z: 18}),
      t(335, 40, 'nothing appropriate', {c: RED, b: 1, z: 17}), arrow(495, 120, 430, 120, GREEN, {w: 5}),
      q(500, 80, 120, 80, box(500, 80, 120, 80, 'mandb\n(as root)', 'good', {m: 1, z: 19})), back(t(335, 215, 'empty on a fresh system, so build it', {c: GRAY, z: 16})),
    ],
  },
  'synopsis': {
    hook: '[ ] = you may. No brackets = you must.',
    draw: ({q, term}) => [
      term(70, 25, 500, 80, ['useradd {b|[options]} {y|LOGIN}'], {z: 30}),
      arrow(320, 150, 320, 112, BLUE), arrow(488, 150, 488, 112, AMBER),
      q(200, 155, 200, 70, box(200, 155, 200, 70, 'optional\nleave out if you like', 'info', {z: 17})), q(415, 155, 200, 70, box(415, 155, 200, 70, 'required\nyou must give it', 'warn', {z: 17})),
    ],
  },
  'usr-share-doc': {
    hook: '/usr = installed software, share = data, doc = its documents.',
    draw: ({q}) => [
      box(20, 85, 150, 80, 'package\nchrony', 'info', {z: 19}),
      arrow(175, 105, 285, 50), arrow(175, 125, 285, 125, GREEN, {w: 5}), arrow(175, 145, 285, 200),
      box(295, 20, 325, 54, '/usr/bin       commands', 'gray', {m: 1, z: 18}),
      q(295, 95, 325, 60, box(295, 95, 325, 60, '/usr/share/doc/chrony', 'good', {m: 1, z: 20})), t(95, 195, 'readme, examples', {c: GREEN, b: 1}),
      box(295, 176, 325, 54, '/etc           settings', 'gray', {m: 1, z: 18}),
    ],
  },
  'sos-report': {
    hook: 'An sos report is an X-ray of your server. Look before you share it.',
    draw: ({q}) => [
      box(20, 80, 120, 90, 'server', 'info', {z: 20}), arrow(145, 125, 185, 125),
      box(195, 15, 260, 220, '', 'warn'), t(325, 42, 'sos report', {z: 18, b: 1, m: 1}),
      ...['configuration files', 'host names, IP addresses', 'logs'].map((s, i) => q(210, 60 + i * 56, 230, 46, box(210, 60 + i * 56, 230, 46, s, 'bad', {z: 17}))),
      arrow(460, 125, 500, 125), person(560, 90, GRAY, 'support'),
    ],
  },
};

import {t, box, line, arrow, curve, cross, tick, dot, person, disk, folder, lock, INK, GRAY, RED, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  'coffee-maker-first': {
    hook: 'Ask before you draw: who, where, what.',
    draw: ({q}) => [box(20, 85, 190, 80, '"Design a\ncoffee maker"', 'info', {z: 20}), arrow(215, 125, 253, 125), q(260, 40, 170, 170, box(260, 40, 170, 170, 'who uses it?\nwhere?\nwhat must it do?', 'good', {z: 19})), arrow(435, 125, 473, 125), box(480, 85, 140, 80, 'classes', 'gray', {z: 20})],
  },
  'blackjack-is-a': {
    hook: 'A BlackJackCard IS a Card: extends.',
    draw: ({q}) => [box(220, 20, 200, 65, 'Card', 'info', {m: 1, z: 24}), arrow(320, 160, 320, 92), q(340, 100, 220, 50, t(450, 133, 'is-a: extends', {b: 1, z: 22, c: GREEN})), box(190, 165, 260, 65, 'BlackJackCard', 'gray', {m: 1, z: 23})],
  },
  'deck-has-cards': {
    hook: 'A deck HAS cards. It is not a card.',
    draw: ({q}) => [box(20, 85, 160, 80, 'Deck', 'info', {m: 1, z: 25}), arrow(185, 125, 443, 125), q(210, 60, 210, 52, t(315, 95, 'has many: 1 to n', {b: 1, z: 21, c: GREEN})), ...[0, 1, 2].map((i) => box(450 + i * 18, 60 + i * 22, 120, 90, 'Card', 'gray', {m: 1, z: 20}))],
  },
  'suit-enum': {
    hook: 'An enum is a menu: you cannot order what is not on it.',
    draw: (p) => p.rows([['String suit = "Heartz"', 'compiles, wrong later', 'bad'], ['Suit.HEARTZ', 'compile error:\nonly 4 values exist', 'good']]),
  },
  'composition-first': {
    hook: 'Build with parts. Inherit only for a real "is a".',
    draw: (p) => p.rows([['Car … Engine', 'has-a: composition', 'good'], ['Bus … Vehicle', 'is-a: inherit', 'gray']], {heads: ['classes', 'use'], z: 22}),
  },
  'singleton': {
    hook: 'Locked door (private constructor), one window (getInstance).',
    draw: ({q}) => [box(20, 30, 200, 70, 'new Config()', 'gray', {m: 1, z: 21}), q(225, 30, 180, 70, arrow(225, 65, 398, 65, RED), cross(310, 65, 24)), box(20, 150, 200, 70, 'getInstance()', 'info', {m: 1, z: 20}), q(225, 150, 180, 70, arrow(225, 185, 398, 185, GREEN)), q(410, 50, 210, 150, box(410, 50, 210, 150, 'private\nconstructor\n\n1 shared object', 'good', {z: 20}))],
  },
  'singleton-criticism': {
    hook: 'A Singleton is a global variable in a suit.',
    draw: ({q}) => [...['class A', 'class B', 'test'].map((s, i) => box(20, 25 + i * 70, 150, 56, s, i === 2 ? 'warn' : 'gray', {z: 20})), ...[53, 123, 193].map((y) => arrow(175, y, 253, 123 + (y - 123) / 4)), box(260, 85, 150, 80, 'Singleton', 'info', {z: 22}), q(420, 50, 200, 150, box(420, 50, 200, 150, 'hidden global:\ntightly coupled,\nhard to fake\nin a test', 'bad', {z: 19}))],
  },
  'factory-method': {
    hook: 'You order at the counter; the factory picks the class.',
    draw: ({q}) => [box(20, 85, 160, 80, 'POKER', 'info', {m: 1, z: 22}), arrow(185, 125, 213, 125), q(220, 75, 190, 100, box(220, 75, 190, 100, 'Factory Method\ncreate(type)', 'good', {z: 20})), arrow(415, 110, 448, 70), arrow(415, 140, 448, 180, GRAY, {d: 1}), box(455, 35, 165, 65, 'PokerGame', 'gray', {m: 1, z: 19}), box(455, 150, 165, 65, 'BlackJackGame', 'gray', {m: 1, z: 17})],
  },
  'dynamic-dispatch': {
    hook: 'Do not read the label. Look in the box: it is a Bus.',
    draw: ({q}) => [t(320, 45, 'Vehicle v = new Bus();', {m: 1, b: 1, z: 24}), box(20, 85, 170, 80, 'v.size()', 'info', {m: 1, z: 22}), arrow(195, 125, 273, 125), t(234, 112, 'object is', {z: 15}), box(280, 85, 120, 80, 'Bus', 'warn', {m: 1, z: 24}), arrow(405, 125, 443, 125), q(450, 85, 170, 80, box(450, 85, 170, 80, 'Bus.size()\nLARGE', 'good', {m: 1, z: 21}))],
  },
  'circular-array-head': {
    hook: 'Do not move the chairs, move the "start" sign.',
    draw: ({q, cells}) => [cells(['A', 'B', 'C', 'D', 'E'], {y: 60, h: 65}), t(320, 35, 'rotate by 2', {b: 1, z: 20}), q(260, 128, 120, 48, arrow(320, 168, 320, 132, GREEN), t(350, 164, 'head', {b: 1, z: 18, a: 'start', c: GREEN})), q(60, 182, 520, 48, box(60, 182, 520, 48, 'only head changes: O(1), nothing is moved', 'good', {z: 20}))],
  },
};

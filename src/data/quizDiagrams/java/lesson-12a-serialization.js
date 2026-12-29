import {box, arrow} from '../kit.js';

export default {
  'json-protobuf': {
    hook: 'Speak a language all of them understand.',
    draw: ({q}) => [box(20, 85, 150, 80, 'Java service', 'info', {z: 20}), box(470, 30, 150, 70, 'browser (JS)', 'gray', {z: 20}), box(470, 150, 150, 70, 'Go backend', 'gray', {z: 20}), arrow(175, 115, 463, 65), arrow(175, 135, 463, 185), q(215, 80, 210, 90, box(215, 80, 210, 90, 'JSON or\nprotobuf', 'good', {z: 23}))],
  },
  'whitelist': {
    hook: 'A guest list is safer than a list of known thieves.',
    draw: (p) => p.rows([['blacklist', 'a new thief gets in', 'bad'], ['whitelist', 'only names on the list', 'good', 'b']], {m: 0, z: 21}),
  },
  'inner-serializable': {
    hook: 'An inner class drags its house along.',
    draw: (p) => p.rows([['class Outer { class Inner }', 'form not well defined', 'bad'], ['static class Nested', 'clean', 'good', 'b']], {z: 19, lw: 320}),
  },
  'serialversionuid': {
    hook: 'Name the version yourself, or Java invents a new one.',
    draw: ({q, chain}) => [chain([['saved:\nUID 111', 'info', 0, {z: 21}], ['you add\na method', 'gray', 0, {z: 21}], ['new UID\n222', 'warn', 1, {z: 21}], ['InvalidClass\nException', 'bad', 1, {z: 21}]], {y: 87, h: 80, gap: 28})],
  },
};

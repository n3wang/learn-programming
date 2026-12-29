import {t, box, line, arrow, curve, cross, tick, dot, person, disk, folder, lock, INK, GRAY, RED, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  'typeddict-plain': {
    hook: 'TypedDict is a hint in costume. Underneath: a plain dict.',
    draw: (p) => p.rows([['type(BookDict(…))', "<class 'dict'>", 'good'], ['book["title"]', 'works', 'good'], ['book.title', 'AttributeError', 'bad']]),
  },
  'list-invariant': {
    hook: 'If it can be written to, it must match exactly.',
    draw: ({q, back}) => [
      box(20, 30, 220, 75, 'list[int]\n[1, 2]', 'info', {m: 1, z: 21}), box(400, 30, 220, 75, 'list[float]', 'info', {m: 1, z: 21}), q(255, 40, 130, 55, box(255, 40, 130, 55, 'unrelated', 'bad', {z: 20})),
      back(t(20, 150, 'if it were allowed:', {a: 'start', b: 1, z: 17})), q(20, 165, 600, 60, box(20, 165, 600, 60, 'someone appends 2.5 into your list[int]', 'bad', {z: 20})),
    ],
  },
  'trash-contravariant': {
    hook: 'Put things in: a can for all refuse also takes peels.',
    draw: (p) => p.rows([['TrashCan[Refuse]', 'takes everything:\nfits where a bio can is needed', 'good'], ['TrashCan[Biodegradable]', 'fits here exactly', 'gray']], {heads: ['needed: a can for biodegradable', 'accepted because'], lw: 270}),
  },
};

import {t, box, arrow, GRAY, RED, GREEN, BLUE} from '../kit.js';

export default {
  'debug-var': {
    hook: 'var wants a name. msg wants a message.',
    draw: ({q}) => [
      t(165, 32, 'debug with …', {b: 1, z: 17}), t(490, 32, 'prints', {b: 1, z: 17}),
      q(20, 48, 290, 75, box(20, 48, 290, 75, 'var: result', 'good', {m: 1, z: 24})), arrow(315, 85, 363, 85), box(370, 48, 250, 75, 'rc, stdout, changed …\neverything in it', 'good', {z: 18}),
      box(20, 150, 290, 75, 'msg: result', 'gray', {m: 1, z: 24}), arrow(315, 187, 363, 187), q(370, 150, 250, 75, box(370, 150, 250, 75, 'only the word\n"result"', 'bad', {z: 18})),
    ],
  },
  'check-start-fails': {
    hook: 'A rehearsal with empty boxes: there is nothing to start.',
    draw: ({q}) => [
      ...['task', '--check says', 'on the server'].map((s, i) => t([110, 320, 525][i], 32, s, {b: 1, z: 17, m: i === 1})),
      box(20, 48, 180, 75, 'Install nginx', 'info', {z: 19}), box(230, 48, 180, 75, 'changed', 'warn', {z: 19}), q(435, 48, 185, 75, box(435, 48, 185, 75, 'only pretended\nnot installed', 'bad', {z: 18})),
      box(20, 150, 180, 75, 'Start nginx', 'info', {z: 19}), box(230, 150, 180, 75, 'failed', 'bad', {z: 19}), q(435, 150, 185, 75, box(435, 150, 185, 75, 'no such\nservice yet', 'bad', {z: 18})),
    ],
  },
  'limit-check-diff': {
    hook: '--limit who, --check only, --diff shows what.',
    draw: (p) => p.cards([
      {top: 'only one\nserver', big: '--limit', sub: '--limit web1'},
      {top: 'change\nnothing', big: '--check', sub: 'dry run'},
      {top: 'show the lines\nthat differ', big: '--diff', sub: '- old   + new'},
    ]),
  },
  'tag-never': {
    hook: 'never = not unless you call it by name.',
    draw: ({q}) => [
      t(320, 32, 'tags: [never, debug]', {m: 1, b: 1, z: 20, c: BLUE}),
      box(20, 50, 310, 75, 'normal run', 'gray', {z: 20}), arrow(335, 87, 383, 87), q(390, 50, 230, 75, box(390, 50, 230, 75, 'stays out', 'gray', {z: 22})),
      q(20, 150, 310, 75, box(20, 150, 310, 75, '--tags debug', 'good', {m: 1, z: 22})), arrow(335, 187, 383, 187, GREEN), box(390, 150, 230, 75, 'runs', 'good', {z: 22}),
    ],
  },
  'unreachable': {
    hook: 'UNREACHABLE = the door, not the room. Check SSH.',
    draw: ({q, back}) => [
      t(320, 32, 'UNREACHABLE!', {m: 1, b: 1, z: 20, c: RED}),
      box(20, 85, 130, 80, 'control\nnode', 'info', {z: 18}), arrow(155, 125, 188, 125, RED), q(195, 60, 190, 130, box(195, 60, 190, 130, 'SSH\naddress\nuser\nkey', 'bad', {z: 20})), arrow(390, 125, 433, 125, GRAY, {d: 1}),
      box(440, 50, 180, 150, '', 'gray'), t(530, 74, 'server', {b: 1, z: 16}), box(455, 86, 150, 45, 'module runs', 'plain', {z: 16}), box(455, 142, 150, 45, 'become root', 'plain', {z: 16}),
      back(t(530, 224, 'never got this far', {c: RED, b: 1})),
    ],
  },
};

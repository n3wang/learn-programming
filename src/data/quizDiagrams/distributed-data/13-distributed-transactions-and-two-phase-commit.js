import {box} from '../kit.js';

export default {
  'split-brain': {
    hook: 'Two captains, one ship.',
    draw: ({rows, q}) => [rows([['node 1', '"I am the leader"', 'bad'], ['node 2', '"I am the leader"', 'bad']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'they did not agree', 'bad', {z: 20}))],
  },
  'flp-in-practice': {
    hook: 'No clock: impossible. With a clock: fine.',
    draw: (p) => p.rows([['FLP model', 'no clocks, no\ntimeouts, no chance', 'bad'], ['real systems', 'have timeouts', 'good']], {m: 0}),
  },
  'yes-is-promise': {
    hook: '"Yes" at the altar.',
    draw: ({q, chain}) => [chain([['prepare?', 'info', 0, {z: 21}], ['yes', 'good', 1, {z: 21}], ['no way\nback alone', 'warn', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'in-doubt': {
    hook: 'Said yes, and the phone is dead.',
    draw: ({rows, q}) => [rows([['abort?', 'maybe the others\ncommitted', 'bad'], ['commit?', 'maybe someone said no', 'bad']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'wait for the coordinator', 'bad', {z: 20}))],
  },
  'three-phase': {
    hook: 'Works if nobody is ever late.',
    draw: (p) => p.rows([['3PC needs', 'delays with a limit', 'warn'], ['real network', 'no limit: not safe', 'bad']], {m: 0}),
  },
  'exactly-once-tx': {
    hook: 'Both or none.',
    draw: ({q, chain}) => [chain([['message read', 'info', 0, {z: 21}], ['one commit', 'good', 1, {z: 21}], ['row in the DB', 'info', 0, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'one fails: both are undone', 'good', {z: 21}))],
  },
  'locks-in-doubt': {
    hook: 'The door stays locked till the boss is back.',
    draw: ({q, chain}) => [chain([['said yes', 'info', 0, {z: 21}], ['row is locked', 'bad', 1, {z: 21}], ['all others wait', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'heuristic-decision': {
    hook: 'Guessing breaks the promise.',
    draw: ({rows, q}) => [rows([['node 1 guesses', 'commit', 'bad'], ['the coordinator said', 'abort', 'bad']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, '"heuristic" = maybe broken', 'bad', {z: 20}))],
  },
};

import {box} from '../kit.js';

export default {
  'no-industry-benchmark': {
    hook: 'Their apples, your pears.',
    draw: ({rows, q}) => [rows([['their level, their lag', 'error 20%', 'info'], ['your level, your lag', 'error 35%', 'info']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'cannot compare', 'good', {z: 20}))],
  },
  'sales-fva': {
    hook: 'Before minus after.',
    draw: ({q, chain}) => [chain([['40', 'info', 0, {z: 21}], ['− 43', 'gray', 0, {z: 21}], ['−3', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'bias-fva': {
    hook: 'Drop the signs, then before minus after.',
    draw: ({q, chain}) => [chain([['|−2| = 2', 'info', 0, {z: 21}], ['− |+6|', 'gray', 0, {z: 21}], ['−4', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'fva-rank': {
    hook: 'Model, planners, all, sales.',
    draw: ({steps}) => steps(['model +7', 'planners +2', 'consensus 0', 'sales −2']),
  },
  'small-tweaks': {
    hook: 'Do not scratch, only repair.',
    draw: (p) => p.rows([['± 1%, hundreds', 'stop', 'bad'], ['big, with a reason', 'yes', 'good']], {m: 0}),
  },
  'upward-edits': {
    hook: 'Two lists: ups and downs.',
    draw: ({rows, q}) => [rows([['edits up', 'FVA −3', 'bad'], ['edits down', 'FVA +4', 'good']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'show it to the team', 'good', {z: 20}))],
  },
  'forecast-versions': {
    hook: 'Steps times lags.',
    draw: ({q, chain}) => [chain([['4 + 1 = 5', 'info', 0, {z: 21}], ['× 8', 'gray', 0, {z: 21}], ['40', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'target-rank': {
    hook: 'Learn, bonus, any number.',
    draw: ({steps}) => steps(['benchmark,\nto learn', 'benchmark + bonus', 'any number\n+ bonus']),
  },
  'fva-steps': {
    hook: 'Compare, store, count, hours, talk.',
    draw: ({steps}) => steps(['final vs\nbenchmark', 'store versions', 'MAE, bias', 'hours', 'share, fix']),
  },
  'red-flags': {
    hook: 'All lose, one pushes, one naps.',
    draw: ({steps}) => steps(['loses to MA', 'always +5%', 'FVA 0, fast']),
  },
  'fva-measures': {
    hook: 'Each cook: better soup or worse?',
    draw: ({q, chain}) => [chain([['step before', 'info', 0, {z: 21}], ['+ or −', 'good', 1, {z: 21}], ['this step', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'fva-two': {
    hook: 'It helps, and it is worth the time.',
    draw: (p) => p.rows([['better forecast?', 'efficacy', 'good'], ['worth the hours?', 'efficiency', 'good']], {m: 0}),
  },
  'metric-hacking': {
    hook: 'You break the scale, not lose weight.',
    draw: ({q, chain}) => [chain([['take out\nthe zeros', 'info', 0, {z: 21}], ['nicer number', 'bad', 1, {z: 21}], ['hacking', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'only-two-percent': {
    hook: 'You beat a simple one by a hair.',
    draw: ({rows, q}) => [rows([['benchmark', '30%', 'info'], ['consensus', '29.4%', 'info']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'there is room to do better', 'good', {z: 20}))],
  },
  'private-results': {
    hook: 'Tell it at the desk, not on the stage.',
    draw: (p) => p.rows([['in front of all', 'shame', 'bad'], ['in private', 'fix the process', 'good']], {m: 0}),
  },
};

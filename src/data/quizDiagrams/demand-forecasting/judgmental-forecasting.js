import {box} from '../kit.js';

export default {
  'justified-change': {
    hook: 'A fact, not a feeling.',
    draw: (p) => p.rows([['"it feels low"', 'no', 'bad'], ['a customer told us: −30%', 'yes', 'good']], {m: 0}),
  },
  'sandbagging': {
    hook: 'Put the bar low, jump high.',
    draw: ({q, chain}) => [chain([['bonus for more', 'info', 0, {z: 21}], ['says less', 'bad', 1, {z: 21}], ['sandbagging', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'anchoring': {
    hook: 'The first number is an anchor.',
    draw: ({q, chain}) => [chain([['boss: "+15%"', 'info', 0, {z: 21}], ['14, 15, 16', 'bad', 1, {z: 21}], ['anchoring', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'process-fixes': {
    hook: 'Track, pay, ask, boss last.',
    draw: ({steps}) => steps(['track FVA', 'no bonus for bias', 'ask up and down', 'boss speaks last']),
  },
  'crowd-pillars': {
    hook: 'Different, alone, spread. Not all the same.',
    draw: (p) => p.rows([['independent', 'yes', 'info', ''], ['diverse', 'yes', 'info', ''], ['all must agree', 'not needed', 'good', 'l']], {m: 0}),
  },
  'add-assumptions': {
    hook: 'New facts: just add them.',
    draw: ({q, chain}) => [chain([['2,000', 'info', 0, {z: 21}], ['+ 200\n+ 100', 'gray', 0, {z: 21}], ['− 150', 'gray', 0, {z: 21}], ['2,150', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'open-question': {
    hook: '"How" makes them talk.',
    draw: (p) => p.rows([['"Did you …?"', 'yes.', 'bad'], ['"How did you …?"', 'the reasons', 'good']], {m: 0}),
  },
  'meeting-steps': {
    hook: 'Alone, show, explain, mix, boss last.',
    draw: ({steps}) => steps(['guess alone', 'show at once', 'explain', 'combine', 'boss last, track']),
  },
  'adjust-rank': {
    hook: 'New item, known cut, feeling, tweaks.',
    draw: ({steps}) => steps(['new product', 'known cut', '"feels low"', 'many ± 1%']),
  },
  'meeting-rank': {
    hook: 'Alone and talk, alone, boss first.',
    draw: ({steps}) => steps(['alone, then talk', 'alone, average', 'boss says first']),
  },
  'when-adjust': {
    hook: 'Do you know more than the machine?',
    draw: (p) => p.rows([['you know something new', 'change it', 'good'], ['you do not', 'leave it', 'info']], {m: 0}),
  },
  'hedging-kpi': {
    hook: 'A pillow for my own number.',
    draw: ({q, chain}) => [chain([['fill rate\nis my KPI', 'info', 0, {z: 21}], ['ask for more', 'bad', 1, {z: 21}], ['hedging', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'only-down-asked': {
    hook: 'One door is locked, so all go up.',
    draw: ({rows, q}) => [rows([['down', '"why?"', 'info'], ['up', 'no question', 'info']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'too high, always', 'bad', {z: 20}))],
  },
  'crowd-average': {
    hook: 'Errors kill each other.',
    draw: ({q, cells}) => [cells(['80', '95', '100', '110', '115'], {y: 55, h: 64, idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, '500 / 5 = 100, error 0', 'good', {z: 21}))],
  },
  'shared-bias': {
    hook: 'All lean the same way.',
    draw: (p) => p.rows([['+ and −', 'go away', 'good'], ['+ and + and +', 'stay', 'bad']], {m: 0}),
  },
  'fva-cornerstone': {
    hook: 'Keep the score of each one.',
    draw: ({q, chain}) => [chain([['your change', 'info', 0, {z: 21}], ['FVA: better\nor worse?', 'good', 1, {z: 21}], ['honest', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
};

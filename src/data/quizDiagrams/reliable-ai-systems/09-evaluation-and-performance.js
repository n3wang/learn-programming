import {box} from '../kit.js';

export default {
  'adversarial-gap': {
    hook: 'Easy road fine, hard road bad.',
    draw: (p) => p.rows([['normal questions: 8%', 'mostly good', 'good'], ['tricky questions: 25%', 'fix these first', 'bad']], {m: 0}),
  },
  'factscore': {
    hook: 'Four of five, not "wrong".',
    draw: ({q, cells}) => [cells(['ok', 'ok', 'ok', 'ok', 'no'], {y: 55, h: 64, hit: [0, 1, 2, 3], idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, '4 / 5 = 0.8', 'good', {z: 21}))],
  },
  'rouge-number': {
    hook: 'One word changed, all is wrong.',
    draw: (p) => p.rows([['"2-year warranty"', 'the truth', 'info'], ['"3-year warranty"', 'high ROUGE, wrong', 'bad']], {m: 0}),
  },
  'judge-calibration': {
    hook: 'Who checks the judge?',
    draw: (p) => p.rows([['one LLM judge', 'may be biased', 'bad'], ['people check a sample', 'we know how good it is', 'good'], ['3 judges', 'the majority wins', 'good']], {m: 0}),
  },
  'batch-api': {
    hook: 'No hurry? Half the price.',
    draw: (p) => p.rows([['live API', 'now, full price', 'info'], ['Batch API', 'within 24 h, about half', 'good']], {m: 0}),
  },
  'cache-threshold': {
    hook: 'Open and close look the same.',
    draw: (p) => p.rows([['open / close', '0.93 alike', 'info'], ['limit 0.90', 'wrong hit', 'bad'], ['limit 0.97', 'no hit', 'good']], {m: 0}),
  },
  'do-not-cache-stock': {
    hook: 'Old bread and fresh bread.',
    draw: (p) => p.rows([['"How do I return?"', 'cache it', 'good'], ['"In stock now?"', 'ask live', 'bad']], {m: 0}),
  },
  'router-misroute': {
    hook: 'Short is not easy.',
    draw: (p) => p.rows([['looks at length', '"under 100 words":\nsmall model', 'bad'], ['looks at meaning', 'tax rules: large model', 'good']], {m: 0}),
  },
  'trajectory': {
    hook: 'Right end, wrong way.',
    draw: ({rows, q}) => [rows([['end answer', 'right', 'info'], ['the way', 'validate_request\nis missing', 'bad']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'check the way too', 'good', {z: 20}))],
  },
  'evaluate-target': {
    hook: 'You tested the teacher.',
    draw: (p) => p.rows([['first argument', 'the grader', 'bad'], ['should be', 'the agent', 'good']], {m: 0}),
  },
  'flexible-path': {
    hook: 'Two good ways to the shop.',
    draw: ({rows, q}) => [rows([['A, B, C', 'good', 'good'], ['B, A, C', 'also good', 'good']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'do not ask for the exact order', 'good', {z: 20}))],
  },
};

import {box} from '../kit.js';

export default {
  'stale-inventory': {
    hook: 'An old photo of the shop.',
    draw: (p) => p.rows([['fine-tuned last month', 'knows the old stock', 'bad'], ['ask the database now', 'knows today', 'good']], {m: 0}),
  },
  'small-faq': {
    hook: 'A small note goes in the pocket.',
    draw: (p) => p.rows([['300 words', 'in the prompt', 'good'], ['300,000 words', 'RAG', 'info']], {m: 0}),
  },
  'rag-not-perfect': {
    hook: 'Better, not perfect.',
    draw: ({rows, q}) => [rows([['finds the page?', 'can miss it', 'warn'], ['reads it right?', 'can still say it wrong', 'warn']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'so test it', 'good', {z: 20}))],
  },
  'precision-six-of-eight': {
    hook: 'Of what I got, how much is good?',
    draw: ({q, cells}) => [cells(['ok', 'ok', 'ok', 'ok', 'ok', 'ok', 'no', 'no'], {y: 55, h: 64, hit: [0, 1, 2, 3, 4, 5], idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, '6 / 8 = 0.75', 'good', {z: 21}))],
  },
  'fake-answers-test': {
    hook: 'Test the smoke alarm with smoke.',
    draw: ({q, chain}) => [chain([['a made-up\nanswer', 'info', 0, {z: 21}], ['the checker', 'gray', 0, {z: 21}], ['does it\ncatch it?', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'faithfulness': {
    hook: 'Every word from the page.',
    draw: (p) => p.rows([['claim is in the text', 'faithful', 'good'], ['claim is not there', 'not faithful', 'bad']], {m: 0}),
  },
  'lost-in-middle': {
    hook: 'The middle of a long talk is forgotten.',
    draw: (p) => p.rows([['first pages', 'seen', 'good'], ['page 15 of 30', 'missed', 'bad'], ['last pages', 'seen', 'good']], {m: 0}),
  },
  'over-filter': {
    hook: 'Too many sieves, nothing left.',
    draw: ({q, chain}) => [chain([['the right page', 'info', 0, {z: 21}], ['color AND\nsize AND year', 'gray', 0, {z: 21}], ['0 pages', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
};

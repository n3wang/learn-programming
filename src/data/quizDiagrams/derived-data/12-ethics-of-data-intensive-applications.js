import {box} from '../kit.js';

export default {
  'proxy-variable': {
    hook: 'It never saw the race, only the street.',
    draw: ({q, chain}) => [chain([['race: not given', 'info', 0, {z: 21}], ['postal code is', 'gray', 0, {z: 21}], ['tells almost\nthe same', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'feedback-loop': {
    hook: 'Down makes more down.',
    draw: ({q, chain}) => [chain([['bad score', 'bad', 0, {z: 21}], ['no job', 'bad', 1, {z: 21}], ['no money', 'bad', 1, {z: 21}], ['worse\nscore', 'bad', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'it feeds itself', 'bad', {z: 21}))],
  },
  'advertiser-customer': {
    hook: 'If it is free, who pays?',
    draw: ({rows, q}) => [rows([['you', 'the product', 'warn'], ['the advertiser', 'the customer', 'good']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'so more and more tracking', 'good', {z: 20}))],
  },
  'privacy-choice': {
    hook: 'Privacy is not secrets. It is choice.',
    draw: (p) => p.rows([['secret', 'nobody may know', 'gray'], ['privacy', 'you decide who\nknows what', 'good']], {m: 0}),
  },
  'data-pollution': {
    hook: 'First smoke, then rules.',
    draw: (p) => p.rows([['factories', 'dirt first,\nlaws much later', 'good'], ['data', 'tracking first,\nlaws come late', 'good']], {m: 0}),
  },
  'purpose-vs-bigdata': {
    hook: '"What for?" or "maybe later".',
    draw: (p) => p.rows([['the law', 'collect for a\nclear purpose', 'good'], ['Big Data', 'collect all,\nfind a use later', 'warn']], {m: 0}),
  },
};

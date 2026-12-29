import {box} from '../kit.js';

export default {
  'read-your-writes': {
    hook: 'I see my own post at once.',
    draw: (p) => p.rows([['my own new post', 'I see it now', 'good'], ['the post of others', 'maybe later', 'warn']], {m: 0}),
  },
  'cross-device': {
    hook: 'The laptop does not know the phone.',
    draw: ({q, chain}) => [chain([['write on\nthe phone', 'info', 0, {z: 21}], ['other data\ncenter', 'gray', 0, {z: 21}], ['laptop shows\nthe old one', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'monotonic-reads': {
    hook: 'Time never goes back.',
    draw: ({rows, q}) => [rows([['first look', '1 comment', 'info'], ['second look, other copy', '0 comments', 'bad']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'monotonic reads stop this', 'good', {z: 20}))],
  },
  'same-replica': {
    hook: 'Always the same shop.',
    draw: ({q, chain}) => [chain([['user 42', 'info', 0, {z: 21}], ['hash', 'good', 1, {z: 21}], ['always copy 2', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'answer-before-question': {
    hook: 'The answer comes before the question.',
    draw: ({rows, q}) => [rows([['what was said', '1. question, 2. answer', 'info'], ['what you see', '1. answer, 2. question', 'bad']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'the two were copied at different speeds', 'good', {z: 20}))],
  },
  'prefix-partitions': {
    hook: 'Two clocks, no common time.',
    draw: ({rows, q}) => [rows([['partition 1: the question', 'slow', 'warn'], ['partition 2: the answer', 'fast', 'good']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'no order between partitions', 'bad', {z: 20}))],
  },
};

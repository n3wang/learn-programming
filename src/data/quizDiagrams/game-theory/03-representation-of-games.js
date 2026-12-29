import {box} from '../kit.js';

export default {
  'not-a-tree': {
    hook: 'A branch has one root, not two.',
    draw: ({q, chain}) => [chain([['start', 'info', 0, {z: 21}], ['B', 'gray', 0, {z: 21}], ['A', 'info', 0, {z: 21}]], {y: 25, h: 59}), chain([['start', 'info', 0, {z: 21}], ['C', 'gray', 0, {z: 21}], ['A', 'info', 0, {z: 21}]], {y: 100, h: 59}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'two ways to A: not a tree', 'bad', {z: 21}))],
  },
  'one-incoming-edge': {
    hook: 'One node, one story.',
    draw: (p) => p.rows([['1 way in', 'I know what happened', 'good'], ['2 ways in', 'which story was it?', 'bad']], {m: 0}),
  },
  'normal-form-size': {
    hook: 'She has a plan for each thing she sees.',
    draw: ({rows, q}) => [rows([['Player 1: O or F', '2', 'good'], ['Player 2: 2 answers\n× 2 answers', '4', 'good']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, '2 × 4', 'good', {z: 20}))],
  },
  'same-normal-form': {
    hook: 'The table forgets the clock.',
    draw: ({q, chain}) => [chain([['tree 1', 'info', 0, {z: 21}], ['same table', 'good', 1, {z: 21}]], {y: 25, h: 59}), chain([['tree 2', 'info', 0, {z: 21}], ['same table', 'good', 1, {z: 21}]], {y: 100, h: 59}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'timing is lost', 'good', {z: 21}))],
  },
  'two-cells': {
    hook: 'Two houses, the same number on the door.',
    draw: ({q, cells}) => [cells(['2, 1', '2, 1'], {y: 55, h: 64, hide: [0, 1], idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'two cells, same numbers', 'good', {z: 21}))],
  },
  'always-heads': {
    hook: 'At least one Heads in two coins.',
    draw: ({q, cells}) => [cells(['HH', 'HT', 'TH', 'TT'], {y: 55, h: 64, idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, '3 of 4', 'good', {z: 21}))],
  },
  'same-and-opposite': {
    hook: 'One says the same, one the other. One must be right.',
    draw: ({rows, q}) => [rows([['coins are the same', 'Alice is right', 'good'], ['coins differ', 'Bob is right', 'good']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'always free', 'good', {z: 20}))],
  },
  'both-same-plan': {
    hook: 'Both right or both wrong: bad cover.',
    draw: ({rows, q}) => [rows([['coins are the same', 'both right', 'info'], ['coins differ', 'both wrong', 'bad']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'only 1/2', 'good', {z: 20}))],
  },
};

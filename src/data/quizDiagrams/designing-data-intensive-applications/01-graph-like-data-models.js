import {t, box} from '../kit.js';

export default {
  'vertex-parts': {
    hook: 'Name, out, in, facts.',
    draw: (p) => p.rows([['who?', 'an ID', 'good'], ['arrows that leave', 'outgoing edges', 'good'], ['arrows that come', 'incoming edges', 'good'], ['facts', 'properties', 'good']], {m: 0}),
  },
  'edges-both-indexes': {
    hook: 'Walk forward and back.',
    draw: (p) => p.rows([['index on tail_vertex', 'find what goes out', 'good'], ['index on head_vertex', 'find what comes in', 'good']], {m: 0}),
  },
  'edge-labels': {
    hook: 'Each string has a tag.',
    draw: ({q, chain}) => [chain([['Lucy', 'info', 0, {z: 21}], ['MARRIED_TO', 'good', 1, {z: 21}], ['Alain', 'info', 0, {z: 21}]], {y: 39, h: 80}), chain([['Lucy', 'info', 0, {z: 21}], ['BORN_IN', 'good', 1, {z: 21}], ['Idaho', 'info', 0, {z: 21}]], {y: 135, h: 80})],
  },
  'cypher-arrow': {
    hook: 'Tail, arrow, head.',
    draw: ({q, chain}) => [t(320, 38, '(Idaho) -[:WITHIN]-> (USA)', {b: 1, z: 21, w: 600, m: 1}), chain([['tail vertex', 'good', 1, {z: 21}], ['WITHIN', 'gray', 0, {z: 21}], ['head vertex', 'good', 1, {z: 21}]], {y: 105, h: 80})],
  },
  'recursive-sql': {
    hook: 'How many steps? Nobody knows.',
    draw: ({rows, q}) => [rows([['Ana: city, USA', '1 step', 'info'], ['Bo: village,\ncounty, state, USA', '3 steps', 'info']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'steps are different: WITH RECURSIVE', 'good', {z: 20}))],
  },
  'four-vs-thirty': {
    hook: 'The right key opens fast.',
    draw: ({rows, q}) => [rows([['Cypher', '4 lines', 'good'], ['SQL', '29 lines', 'warn']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'each model is good for other questions', 'good', {z: 20}))],
  },
  'triple-object': {
    hook: 'A thing or a number.',
    draw: (p) => p.rows([['Lucy bornIn Idaho', 'vertex: it is an edge', 'good'], ['Lucy age 33', 'value: a property', 'good']], {m: 1}),
  },
  'triple-store-web': {
    hook: 'Married once, not the same person.',
    draw: (p) => p.rows([['triple store', 'a data model,\nuseful alone', 'good'], ['semantic web', 'another idea, not needed', 'gray']], {m: 0}),
  },
  'datalog-fire': {
    hook: 'Right is true, so left is true.',
    draw: ({q, chain}) => [chain([['all facts on the\nright are found', 'info', 0, {z: 21}], ['the rule fires', 'good', 1, {z: 21}], ['left is a\nnew fact', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'datalog-compose': {
    hook: 'Rules call rules.',
    draw: ({q, chain}) => [chain([['within', 'info', 0, {z: 21}], ['within_recursive', 'good', 1, {z: 21}], ['migrated', 'good', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'small rules make big queries', 'good', {z: 21}))],
  },
};

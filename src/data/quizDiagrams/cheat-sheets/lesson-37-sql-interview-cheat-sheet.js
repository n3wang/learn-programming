import {t, box} from '../kit.js';

export default {
  'having-filter': {
    hook: 'WHERE for rows, HAVING for groups.',
    draw: (p) => p.rows([['WHERE', 'filters rows,\nbefore grouping', 'good'], ['HAVING', 'filters groups,\nafter grouping', 'good', 'b']], {m: 0}),
  },
  'latest-order': {
    hook: 'Number the rows, keep number 1.',
    draw: ({q, term}) => [term(20, 31, 600, 122, ['{?|ROW_NUMBER()} OVER (', '  PARTITION BY customer_id', '  ORDER BY date DESC, order_id DESC) AS rn'], {z: 20}), q(20, 172, 600, 60, box(20, 172, 600, 60, 'keep rn = 1: never two', 'good', {z: 21}))],
  },
  'count-empty-dept': {
    hook: 'An empty seat is not a person.',
    draw: ({rows}) => [t(320, 32, 'department without people, LEFT JOIN', {b: 1, z: 19, w: 600}), rows([['COUNT(*)', '1', 'bad'], ['COUNT(e.employee_id)', '0', 'good']], {heads: ['', ''], m: 1})],
  },
  'having-order': {
    hook: 'From where? Group, have, select, order.',
    draw: ({q, chain}) => [chain([['WHERE', 'gray', 0, {m: 1, z: 21}], ['GROUP\nBY', 'info', 0, {m: 1, z: 21}], ['HAVING', 'good', 1, {m: 1, z: 21}], ['SELECT', 'info', 0, {m: 1, z: 21}], ['ORDER\nBY', 'gray', 0, {m: 1, z: 21}]], {y: 87, h: 80})],
  },
};

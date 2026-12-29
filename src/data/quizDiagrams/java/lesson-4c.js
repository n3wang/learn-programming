export default {
  'signal-five': {
    hook: 'No match? else catches it.',
    draw: (p) => p.rows([['5 == 1, 2 or 3 ?', 'no, no, no', 'bad'], ['else', 'D()', 'good']], {z: 23}),
  },
  'else-safety-net': {
    hook: 'else is the safety net under the rope.',
    draw: ({q, chain}) => [chain([['1? 2? 3?', 'info', 0, {z: 21}], ['something nobody\nthought of', 'warn', 0, {z: 21}], ['else\ncatches it', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
};

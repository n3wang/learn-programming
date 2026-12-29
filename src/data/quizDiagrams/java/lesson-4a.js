export default {
  'assign-vs-compare': {
    hook: '= puts in, == asks.',
    draw: (p) => p.rows([['println(x = 6)', '6 (x is now 6)', 'good'], ['println(x == 6)', 'true or false', 'info']], {z: 22}),
  },
  'greater-equal': {
    hook: '>= is happy with a tie.',
    draw: (p) => p.rows([['8 >= 7', 'true', 'gray'], ['7 >= 7', 'true: equal counts', 'good'], ['6 >= 7', 'false', 'gray']], {z: 22}),
  },
};

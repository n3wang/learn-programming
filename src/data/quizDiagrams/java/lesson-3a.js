export default {
  'nextline': {
    hook: 'nextLine takes the whole line, next just one word.',
    draw: (p) => p.rows([['next()', '"Ana"', 'gray', 'l'], ['nextLine()', '"Ana Maria Lopez"', 'good', 'l']], {heads: ['typed: Ana Maria Lopez', 'you get'], rm: 1}),
  },
  'new-scanner': {
    hook: 'No scanner, no scan. Build it first.',
    draw: ({q, chain}) => [chain([['keyboard\nSystem.in', 'info', 0, {z: 21}], ['new Scanner(\nSystem.in)', 'good', 1, {m: 1, z: 21}], ['sc.nextInt()', 'gray', 0, {m: 1, z: 21}]], {y: 87, h: 80})],
  },
};

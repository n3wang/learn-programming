export default {
  'modulus-power-two': {
    hook: 'This trick lives in the world of 2ᵈ.',
    draw: (p) => p.rows([['mod 10⁹ + 7', 'normal fast power', 'gray'], ['mod 2ᵈ, d ≥ 3', 'this method', 'good', 'b']], {m: 0, z: 23}),
  },
  'odd-base': {
    hook: 'Even numbers fall to 0. Odd ones stay.',
    draw: (p) => p.rows([['x even', 'has no inverse mod 2ᵈ', 'bad'], ['x odd', 'good: make it 1 mod 4', 'good']], {m: 0, z: 22}),
  },
  'log-mul-exp': {
    hook: 'Power = log, times, exp.',
    draw: ({q, chain}) => [chain([['x, y', 'info', 0, {m: 1, z: 21}], ['log x', 'good', 1, {z: 21}], ['× y', 'good', 1, {z: 21}], ['exp', 'good', 1, {z: 21}], ['xʸ', 'info', 0, {m: 1, z: 21}]], {y: 87, h: 80})],
  },
  'power-cost': {
    hook: 'The size of y does not matter.',
    draw: (p) => p.rows([['classic', 'log y multiplies', 'gray'], ['log and exp', 'O(d) bit steps + 1 multiply by y', 'good']], {m: 0, z: 20, lw: 200}),
  },
  'shift-add': {
    hook: 'x plus a shifted x.',
    draw: ({q, chain}) => [chain([['x + (x << n)', 'info', 0, {m: 1, z: 21}], ['x + x · 2ⁿ', 'gray', 0, {m: 1, z: 21}], ['x · (2ⁿ + 1)', 'good', 1, {m: 1, z: 21}]], {y: 87, h: 80})],
  },
  'log-subtract': {
    hook: 'We walked to 1, so we found the inverse.',
    draw: ({q, chain}) => [chain([['x · factors\n= 1', 'info', 0, {m: 1, z: 21}], ['the factors\nare 1/x', 'good', 1, {z: 21}], ['log(1/x)\n= − log x', 'good', 1, {m: 1, z: 21}]], {y: 87, h: 80})],
  },
  'exp-mirror': {
    hook: 'Exp plays the film backwards.',
    draw: (p) => p.rows([['log: bit is there', 'take a factor away', 'info'], ['exp: bit n is set', 'multiply by 2ⁿ + 1', 'good']], {m: 0, z: 21}),
  },
  'half-loop': {
    hook: 'High bits need no table.',
    draw: (p) => p.rows([['2n < d', 'look in the table', 'info'], ['2n ≥ d', '4L(2ⁿ + 1) = 2ⁿ', 'good']], {z: 22}),
  },
};

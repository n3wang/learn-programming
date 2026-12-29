export default {
  'reorder-six': {
    hook: 'Two weeks of three.',
    draw: ({q, chain}) => [chain([['3 a week', 'info', 0, {z: 21}], ['× 2 weeks', 'gray', 0, {z: 21}], ['6', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'up-to-eighteen': {
    hook: 'Look every 4, wait 2: cover 6.',
    draw: ({q, chain}) => [chain([['3 a week', 'info', 0, {z: 21}], ['× (4 + 2)', 'gray', 0, {z: 21}], ['18', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'littles-law': {
    hook: 'How fast, times how long.',
    draw: ({q, chain}) => [chain([['3 a week', 'info', 0, {z: 21}], ['2 weeks on\nthe way', 'gray', 0, {z: 21}], ['6 are on\nthe way', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'review-interval': {
    hook: 'Q by D is the time.',
    draw: ({q, chain}) => [chain([['Q* = √(2KD/h)', 'info', 0, {z: 21}], ['/ D', 'gray', 0, {z: 21}], ['√(2K/(hD))', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'position-target': {
    hook: 'S is for shelf plus truck.',
    draw: (p) => p.rows([['only the shelf', 'never reaches S', 'bad'], ['shelf + truck', 'is S', 'good']], {m: 0}),
  },
  'average-four-half': {
    hook: 'Ten, minus five on the way, minus half a day.',
    draw: ({q, chain}) => [chain([['10', 'info', 0, {z: 21}], ['− 5', 'gray', 0, {z: 21}], ['− 0.5', 'gray', 0, {z: 21}], ['4.5', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'up-to-release': {
    hook: 'Read, count, subtract, order.',
    draw: ({steps}) => steps(['read the stock', 'count the position', 'S − position', 'order it, if > 0']),
  },
  'power-of-two': {
    hook: '1, 2, 4, 8: pick the near one.',
    draw: ({steps}) => steps(['choose the base', 'list 1, 2, 4, 8', 'compare with R*', 'take the cheapest']),
  },
};

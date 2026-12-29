export default {
  'memory-order': {
    hook: 'Near is small and fast.',
    draw: ({steps}) => steps(['registers', 'L1', 'L2', 'L3', 'DRAM']),
  },
  'miss-steps': {
    hook: 'Not here? Ask next door.',
    draw: ({steps}) => steps(['address is not in the cache', 'ask the next level', 'put the line in the cache', 'try again: hit']),
  },
};

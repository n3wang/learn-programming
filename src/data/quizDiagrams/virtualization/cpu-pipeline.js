export default {
  'five-stages': {
    hook: 'Fetch, decode, do, memory, write.',
    draw: ({steps}) => steps(['IF: fetch', 'ID: decode', 'EX: compute', 'MEM: memory', 'WB: write back']),
  },
  'forwarding-steps': {
    hook: 'Hand it over, do not post it.',
    draw: ({steps}) => steps(['ADD makes R1 in EX', 'result goes straight\nto the next EX', 'SUB uses R1, no stall', 'without it: wait for WB']),
  },
};

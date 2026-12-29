export default {
  'branch-steps': {
    hook: 'Guess now, know later.',
    draw: ({steps}) => steps(['fetch the branch', 'predictor guesses', 'fetch on the guessed path', 'EX: the real answer']),
  },
  'two-bit-states': {
    hook: 'A line of four chairs.',
    draw: ({steps}) => steps(['strongly not taken', 'weakly not taken', 'weakly taken', 'strongly taken']),
  },
  'mispredict-steps': {
    hook: 'Wrong road: go back.',
    draw: ({steps}) => steps(['guess, run ahead', 'EX: the guess was wrong', 'flush the wrong ones', 'refill: 15 cycles lost']),
  },
  'predictor-history': {
    hook: 'Always, one, two, two together, TAGE.',
    draw: ({steps}) => steps(['static:\nalways taken', '1-bit', '2-bit counter', 'tournament', 'TAGE']),
  },
};

import {t, box} from '../kit.js';

export default {
  'bayes-posterior': {
    hook: 'Post means after.',
    draw: (p) => p.rows([['P(A)', 'prior: before the news', 'info'], ['P(A|B)', 'posterior:\nafter the news', 'good']], {m: 0}),
  },
  'bayes-pieces': {
    hook: 'Likelihood times prior, over evidence.',
    draw: ({steps}) => steps(['P(B|A):\nlikelihood', 'P(A): prior', 'P(B): evidence']),
  },
  'bayes-careful': {
    hook: 'How rare? Which way? False alarms?',
    draw: (p) => p.rows([['how common is it?', 'name the prior', 'good'], ['which direction?', 'P(B|A) is not P(A|B)', 'good'], ['rare event?', 'watch the false\npositives', 'good']], {m: 0}),
  },
  'independent-events': {
    hook: 'The news changes nothing.',
    draw: ({q, chain}) => [chain([['P(A) = 0.3', 'info', 0, {z: 21}], ['B happens', 'gray', 0, {z: 21}], ['still 0.3', 'info', 0, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'A and B are independent', 'good', {z: 21}))],
  },
  'given-that': {
    hook: '"Given" is the bell for Bayes.',
    draw: ({q}) => [t(320, 38, '"What is the probability of A …', {b: 1, z: 21, w: 600}), q(40, 92, 560, 100, box(40, 92, 560, 100, '… given that B happened?"', 'good', {z: 23}))],
  },
  'rare-disease': {
    hook: 'Few sick, many false alarms.',
    draw: ({rows}) => [t(320, 32, '10,000 people, 1 of 1,000 is sick', {b: 1, z: 19, w: 600}), rows([['sick, test says yes', 'about 10', 'good'], ['healthy, test says yes', 'about 100', 'bad']], {heads: ['', ''], m: 0})],
  },
  'total-probability': {
    hook: 'Each group, by its size.',
    draw: ({q, term}) => [term(20, 64, 600, 122, ['P(A) = {?|P(A|B1) P(B1)}', '     + {?|P(A|B2) P(B2)}', '     + {?|P(A|B3) P(B3)}'], {z: 20})],
  },
  'segments-rate': {
    hook: 'Mix the groups.',
    draw: ({rows, q}) => [rows([['new users: 60% of all', '2% buy', 'info'], ['old users: 40% of all', '10% buy', 'info']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, '0.6·2% + 0.4·10% = 5.2%', 'good', {m: 1, z: 20}))],
  },
  'counting-checklist': {
    hook: 'Read, order?, formula.',
    draw: ({steps}) => steps(['read the story', 'does order\nmatter?', 'use P(n,k)\nor C(n,k)']),
  },
  'password-permutation': {
    hook: 'AB is not BA.',
    draw: ({rows, q}) => [rows([['password ABCD, DCBA', 'two different ones', 'good']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'permutation: 10 · 9 · 8 · 7', 'good', {m: 1, z: 20}))],
  },
  'order-matters': {
    hook: 'Codes and races.',
    draw: (p) => p.rows([['PIN 1234 and 4321', 'order matters', 'good'], ['1st, 2nd, 3rd place', 'order matters', 'good'], ['a team of 3', 'order does not matter', 'gray']], {m: 0}),
  },
  'committee-combination': {
    hook: 'A team has no first seat.',
    draw: ({rows, q}) => [rows([['Ana, Bo, Cy and Cy, Bo, Ana', 'the same team', 'good']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'C(10,3) = 10! / (3! · 7!) = 120', 'good', {m: 1, z: 20}))],
  },
  'same-suit': {
    hook: 'Good hands over all hands.',
    draw: ({q, chain}) => [chain([['hands with 4\nof one suit', 'good', 1, {z: 21}], ['divided by', 'gray', 0, {z: 21}], ['all hands of 4', 'good', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'it is a counting problem', 'good', {z: 21}))],
  },
  'pdf-point': {
    hook: 'One point has no width.',
    draw: (p) => p.rows([['P(X = x)', '0', 'good'], ['f(x)', 'density, not\na probability', 'good']], {m: 0}),
  },
  'cdf-name': {
    hook: 'C for collected, up to x.',
    draw: ({q, cells}) => [cells(['0.1', '0.2', '0.3', '0.4'], {y: 55, h: 64, hit: [0, 1, 2], idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'P(X ≤ x): the CDF adds from the left', 'good', {z: 21}))],
  },
  'cdf-from-pmf': {
    hook: 'Add the bars.',
    draw: (p) => p.rows([['P(X=1), P(X=2), P(X=3)', '0.2, 0.3, 0.5', 'info'], ['F(2)', '0.2 + 0.3 = 0.5', 'good']], {m: 0}),
  },
  'marginal-integrate': {
    hook: 'Squash the other one away.',
    draw: ({q, chain}) => [chain([['f(x, y)', 'info', 0, {z: 21}], ['integrate\nover y', 'good', 1, {z: 21}], ['f(x)', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'joint-first': {
    hook: 'Two together: look at the pair.',
    draw: ({q, chain}) => [chain([['X and Y', 'info', 0, {z: 21}], ['joint\ndistribution', 'good', 1, {z: 21}], ['marginals,\nconditionals', 'gray', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'binomial-heads': {
    hook: 'n tries, same p.',
    draw: ({rows, q}) => [t(320, 32, '20 fair coin flips, count the heads', {b: 1, z: 19, w: 600}), rows([['tries', 'n = 20', 'good'], ['chance each', 'p = 1/2', 'good']], {heads: ['', ''], low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'Binomial', 'good', {z: 20}))],
  },
  'binomial-stories': {
    hook: 'Fixed number, yes or no.',
    draw: (p) => p.rows([['50 items, how\nmany are broken?', 'Binomial', 'good'], ['visits per hour', 'Poisson', 'gray'], ['time until the next visit', 'Exponential', 'gray']], {m: 0}),
  },
  'poisson-visits': {
    hook: 'How many in one hour?',
    draw: ({q, cells}) => [cells(['·', 'x', 'x', '·', 'x', '·'], {y: 55, h: 64, idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'count per hour, rate λ: Poisson(λ)', 'good', {z: 21}))],
  },
  'binomial-variance': {
    hook: 'n, p, and not p.',
    draw: (p) => p.rows([['mean', 'np', 'info'], ['variance', 'np(1 − p)', 'good']], {m: 0}),
  },
  'poisson-mean-var': {
    hook: 'One λ for both.',
    draw: (p) => p.rows([['mean', 'λ', 'good'], ['variance', 'λ', 'good']], {m: 0}),
  },
  'exponential-wait': {
    hook: 'How long until the next?',
    draw: (p) => p.rows([['how many per hour?', 'Poisson', 'info'], ['how long to wait?', 'Exponential', 'good']], {m: 0}),
  },
  'memoryless': {
    hook: 'The bus does not know you waited.',
    draw: ({rows, q}) => [rows([['waited 0 min', 'P(10 more) = 0.4', 'info'], ['waited 30 min', 'P(10 more) = 0.4', 'good']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'memoryless: Exponential', 'good', {z: 20}))],
  },
  'uniform-variance': {
    hook: 'Width squared, by twelve.',
    draw: ({q, chain}) => [chain([['a', 'info', 0, {z: 21}], ['width b − a', 'gray', 0, {z: 21}], ['b', 'info', 0, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, '(b − a)² / 12', 'good', {m: 1, z: 21}))],
  },
  'normal-why': {
    hook: 'Add many small things: a bell.',
    draw: (p) => p.rows([['many averages', 'CLT: a bell', 'good'], ['height, errors', 'a bell too', 'good']], {m: 0}),
  },
  'markov-property': {
    hook: 'Only today counts.',
    draw: ({q, chain}) => [chain([['yesterday', 'gray', 0, {z: 21}], ['today', 'info', 0, {z: 21}], ['tomorrow', 'good', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'given today, yesterday tells nothing new', 'good', {z: 21}))],
  },
  'markov-attack': {
    hook: 'Places, arrows, long run.',
    draw: ({steps}) => steps(['name the states', 'write the\nmatrix P', 'solve π = πP']),
  },
  'markov-cues': {
    hook: 'Places, long run, no memory.',
    draw: (p) => p.rows([['sunny → rainy → sunny', 'states with jumps', 'good'], ['in the long run …?', 'share of time per state', 'good'], ['only today counts', 'no memory', 'good']], {m: 0}),
  },
  'stationary-pi': {
    hook: 'One more step, nothing changes.',
    draw: ({q, chain}) => [chain([['π', 'info', 0, {z: 21}], ['one step with P', 'gray', 0, {z: 21}], ['π again', 'good', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'π = πP', 'good', {m: 1, z: 21}))],
  },
  'user-states': {
    hook: 'Users hop between rooms.',
    draw: ({q, chain}) => [chain([['new', 'info', 0, {z: 21}], ['active', 'info', 0, {z: 21}], ['churned', 'info', 0, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'Markov chain, with a transition matrix', 'good', {z: 21}))],
  },
  'transient-state': {
    hook: 'You may never come back.',
    draw: (p) => p.rows([['recurrent', 'you always come back', 'info'], ['transient', 'maybe you never\ncome back', 'good']], {m: 0}),
  },
};

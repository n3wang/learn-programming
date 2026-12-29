import {box} from '../kit.js';

export default {
  'checksum-steps': {
    hook: 'Count it now, count it later.',
    draw: ({steps}) => steps(['write: store C(D)\nwith the data', 'read: compute it again', 'compare the two', 'different: use the\ncopy, or error']),
  },
  'fail-partial': {
    hook: 'The disk lives, one block is dead.',
    draw: (p) => p.rows([['fail-stop', 'works, or is all dead', 'info'], ['fail-partial', 'some blocks bad,\ndisk looks fine', 'good']], {m: 0}),
  },
  'lse-vs-corruption': {
    hook: 'One shouts, one lies.',
    draw: (p) => p.rows([['latent sector error', 'disk says "error"', 'good'], ['corruption', 'disk says nothing', 'bad']], {m: 0}),
  },
  'stored-vs-computed': {
    hook: 'Same number? Good data.',
    draw: ({q, chain}) => [chain([['stored Cs(D)', 'info', 0, {z: 21}], ['equal?', 'good', 1, {z: 21}], ['computed Cc(D)', 'info', 0, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'different: the data is corrupt', 'good', {z: 21}))],
  },
  'physical-id': {
    hook: 'Right letter, wrong mailbox.',
    draw: ({rows, q}) => [rows([['wanted', 'disk 1, block 4', 'info'], ['landed at', 'disk 1, block 9', 'info']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'the physical ID shows a misdirected write', 'good', {z: 20}))],
  },
  'lost-write': {
    hook: 'The old one still looks right.',
    draw: (p) => p.rows([['old data + old checksum', 'match: no alarm', 'warn'], ['new data', 'never arrived', 'bad']], {m: 0}),
  },
  'scrubbing': {
    hook: 'Look at the old boxes too.',
    draw: ({rows, q}) => [rows([['data you read often', 'checked each time', 'good'], ['cold data', 'nobody looks: may rot', 'warn']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'scrubbing reads everything from time to time', 'good', {z: 20}))],
  },
};

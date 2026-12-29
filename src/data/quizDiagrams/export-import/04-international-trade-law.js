import {box} from '../kit.js';

export default {
  'carrier-pays': {
    hook: 'Ask the ship\'s contract, not the sale.',
    draw: (p) => p.rows([['sale contract', 'seller and buyer', 'info'], ['carrier\'s money', 'carriage contract,\nHague-Visby', 'good']], {m: 0}),
  },
  'phone-deal': {
    hook: 'A spoken yes is a yes. But prove it.',
    draw: (p) => p.rows([['is it valid?', 'yes', 'good'], ['the hard part', 'to prove it', 'good']], {m: 0}),
  },
  'civil-law': {
    hook: 'Civil law: the book. Common law: the cases.',
    draw: (p) => p.rows([['book of laws first', 'old cases only help', 'info', ''], ['civil law', 'this one', 'good', 'l']], {m: 0}),
  },
  'credit-order': {
    hook: 'Deal, credit, ship, papers.',
    draw: ({steps}) => steps(['sale contract', 'letter of credit', 'ship, insure', 'papers to the bank']),
  },
  'seat-and-law': {
    hook: 'Substance: Sweden. Steps: Geneva.',
    draw: (p) => p.rows([['who is right?', 'Swedish law', 'good'], ['how to run it?', 'law of Geneva', 'good']], {m: 0}),
  },
  'cisg-title': {
    hook: 'The CISG does not say who owns.',
    draw: (p) => p.rows([['offer, delivery', 'CISG', 'info'], ['when is it mine?', 'national law', 'good']], {m: 0}),
  },
  'posted-acceptance': {
    hook: 'Posted? Too late to take it back.',
    draw: ({q, chain}) => [chain([['Mon: posted', 'info', 0, {z: 21}], ['Tue: "I take it\nback": too late', 'bad', 1, {z: 21}], ['Wed: contract', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'formation-steps': {
    hook: 'Send, reach, answer, reach.',
    draw: ({steps}) => steps(['offer sent', 'offer arrives', 'yes is sent', 'yes arrives']),
  },
  'last-shot': {
    hook: 'Read, mark, talk, last shot, write.',
    draw: ({steps}) => steps(['read the PO', 'mark differences', 'talk', 'send your terms', 'write it all down']),
  },
  'sue-steps': {
    hook: 'Loss, contract, cost, chance, decide.',
    draw: ({steps}) => steps(['count the loss', 'read the contract', 'count the costs', 'what chance?', 'decide']),
  },
  'master-contract': {
    hook: 'The sale is the boss.',
    draw: ({q, chain}) => [chain([['sale contract', 'good', 1, {z: 21}], ['credit, transport,\ninsurance', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'incoterms-carrier': {
    hook: 'Incoterms do not talk to the ship.',
    draw: (p) => p.rows([['seller and buyer', 'Incoterms', 'info'], ['carrier\'s liability', 'other rules: false', 'good']], {m: 0}),
  },
  'new-york-cisg': {
    hook: 'New York has the CISG inside.',
    draw: ({q, chain}) => [chain([['law of New York', 'info', 0, {z: 21}], ['part of the US', 'gray', 0, {z: 21}], ['CISG applies', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'home-tv': {
    hook: 'A TV for home is not CISG.',
    draw: (p) => p.rows([['firm to firm', 'CISG', 'info'], ['shop to family', 'not CISG', 'good', 'b']], {m: 0}),
  },
  'changed-date': {
    hook: 'Yes, but… is a no.',
    draw: ({q, chain}) => [chain([['"yes, but\nin June"', 'info', 0, {z: 21}], ['no to the offer', 'bad', 1, {z: 21}], ['a new offer', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'national-title': {
    hook: 'Who owns it? Ask at home.',
    draw: (p) => p.rows([['offer, breach', 'CISG', 'info'], ['ownership of the goods', 'national law', 'good', 'b']], {m: 0}),
  },
  'rotten-tomatoes': {
    hook: 'Do not let it rot.',
    draw: ({q, chain}) => [chain([['bad, but\ncan be sold', 'info', 0, {z: 21}], ['lets it rot', 'bad', 0, {z: 21}], ['gets less money', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'suing-value': {
    hook: 'Half a win is not enough.',
    draw: ({rows, q}) => [rows([['50% × 40,000', '+ 20,000', 'good'], ['50% × 20,000', '− 10,000', 'good'], ['own costs', '− 35,000', 'info']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, '−25,000', 'bad', {z: 20}))],
  },
  'letter-intent': {
    hook: 'Sign only what you can do.',
    draw: (p) => p.rows([['what you sign', 'you can do it', 'good'], ['each part', 'says: binding, or not', 'good']], {m: 0}),
  },
  'bound-by-cases': {
    hook: 'The old case is the boss.',
    draw: (p) => p.rows([['civil law', 'the book is the boss', 'info', ''], ['common law', 'old cases are the boss', 'good', 'l']], {m: 0}),
  },
};

export default {
  'lambda-raw-list': {
    hook: 'The lambda asks "what type?", and the raw list shrugs.',
    draw: (p) => p.rows([['List<String> words', 's1, s2 are Strings', 'info', ''], ['List words', 's1, s2 are … Object?', 'bad']], {z: 21}),
  },
  'lambda-this': {
    hook: 'A lambda has no "me".',
    draw: (p) => p.rows([['this in a lambda', 'the class around it', 'info'], ['this in an anonymous class', 'the function object itself', 'good']], {m: 0, z: 20}),
  },
};

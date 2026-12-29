import {t, box, arrow, GREEN, BLUE} from '../kit.js';

export default {
  'use-what-we-have': {
    hook: 'You cook with what is in the fridge.',
    draw: (p) => p.rows([['collect good data at scale', 'very expensive', 'warn'], ['Common Crawl', 'free and huge', 'info'], ['so teams', 'use what they have', 'good']], {m: 0, z: 20}),
  },
  'small-good-data': {
    hook: 'A small good book beats a big bad library.',
    draw: (p) => p.rows([['huge model, average data', 'beaten', 'gray'], ['1.3B model, 7B good tokens', 'wins at coding', 'good']], {m: 0, z: 20}),
  },
  'english-share': {
    hook: 'Almost half of the web speaks English.',
    draw: ({q}) => [t(320, 45, 'Common Crawl by language', {b: 1, z: 21}), box(20, 75, 600, 70, '', 'gray'), q(20, 75, 600, 70, box(20, 75, 276, 70, 'English 46%', 'good', {z: 22}), box(296, 75, 34, 70, '', 'info'), box(330, 75, 290, 70, 'all the others', 'gray', {z: 19})), q(180, 165, 330, 55, t(345, 200, 'next language: about 6%', {b: 1, z: 20, c: BLUE}))],
  },
  'translate-loss': {
    hook: 'Each translation loses a little.',
    draw: ({q, chain}) => [chain([['small\nlanguage', 'info', 0, {z: 21}], ['→ English\nloses meaning', 'warn', 1, {z: 21}], ['model', 'gray', 0, {z: 21}], ['→ back\nloses more', 'warn', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'burmese-tokens': {
    hook: 'More pieces, more money.',
    draw: ({rows}) => [t(320, 32, 'the same sentence', {b: 1, z: 19, w: 600}), rows([['English', '7 tokens', 'good'], ['Burmese', 'about 72 tokens: 10 × the price', 'good']], {heads: ['', ''], m: 0, z: 21, lw: 200})],
  },
  'rare-domain-data': {
    hook: 'The web has cat photos, not cancer scans.',
    draw: (p) => p.rows([['web text', 'plenty', 'info'], ['medical scans, proteins', 'rare, private, expensive', 'good']], {m: 0, z: 20, lw: 280}),
  },
  'alphafold': {
    hook: 'A special job needs special food.',
    draw: ({q, chain}) => [chain([['100,000 known\nproteins', 'good', 1, {z: 21}], ['AlphaFold', 'info', 0, {z: 21}], ['3D shape', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'seq2seq-problems': {
    hook: 'One small bag, and one word at a time.',
    draw: (p) => p.rows([['one final hidden state', 'attention: look\nat every token', 'good', 'b'], ['RNN: word by word', 'transformer: all at once', 'good', 'b']], {heads: ['old: seq2seq', 'new'], m: 0, z: 19}),
  },
  'query-vector': {
    hook: 'Query: what am I looking for?',
    draw: (p) => p.rows([['Query', 'what I look for now', 'good', 'b'], ['Key', 'the label of an old token', 'info', 'b'], ['Value', 'its content', 'info', 'b']], {m: 0, z: 22, lw: 180}),
  },
  'multi-head': {
    hook: 'Many eyes, each looks for something else.',
    draw: ({q}) => [box(20, 90, 150, 70, 'token', 'info', {z: 22}), q(185, 20, 435, 210, ...['who did it?', 'when?', 'which word before?'].flatMap((s, i) => [arrow(175, 125, 268, 52 + i * 73, GREEN), box(275, 22 + i * 73, 335, 60, `head ${i + 1}: ${s}`, 'good', {z: 19})]))],
  },
  'simple-activation': {
    hook: 'Simple, cheap, and just as good.',
    draw: (p) => p.rows([['fancy function', 'more compute, no clear win', 'warn'], ['ReLU, GELU', 'cheap, works as well', 'good']], {m: 0, z: 20, lw: 220}),
  },
  'chinchilla': {
    hook: '20 tokens of food for each parameter.',
    draw: ({q, chain}) => [chain([['fixed budget', 'info', 0, {z: 21}], ['1 parameter', 'good', 1, {z: 21}], ['20 tokens', 'good', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'the best mix of model size and data', 'good', {z: 21}))],
  },
  'llama-small': {
    hook: 'A little weaker, much easier to use.',
    draw: (p) => p.rows([['"optimal" big model', 'costly to run', 'warn'], ['Llama: smaller', 'cheap to run, many users', 'good']], {m: 0, z: 20}),
  },
  'moe-active': {
    hook: 'Eight experts in the house, two at work.',
    draw: ({q}) => [t(320, 36, 'Mixtral: 8 experts', {b: 1, z: 20}), ...[0, 1, 2, 3, 4, 5, 6, 7].map((i) => box(20 + i * 76, 55, 68, 70, `E${i + 1}`, 'gray', {z: 20})), q(20, 138, 600, 92, box(20, 145, 290, 75, '2 work on each token', 'good', {z: 21}), box(330, 145, 290, 75, 'cost: 12.9B, not 46.7B', 'good', {z: 20}))],
  },
  'scaling-limits': {
    hook: 'Two empty tanks: data and power.',
    draw: ({q, chain}) => [chain([['bigger models', 'info', 0, {z: 21}], ['new human text\nruns out', 'bad', 1, {z: 21}], ['electricity\nruns out', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'pretrained-continues': {
    hook: 'It only finishes your sentence.',
    draw: ({rows}) => [t(320, 32, '"How do I make pizza?"', {b: 1, z: 19, w: 600}), rows([['only pre-trained', '"… for six people?"', 'good'], ['after SFT', '"First, mix the flour …"', 'good']], {heads: ['', ''], m: 0, z: 20, lw: 220})],
  },
  'comparison-data': {
    hook: '"Which is better?" is easier than "How many points?"',
    draw: (p) => p.rows([['give points: 7? 8? 6?', 'changes from day to day', 'bad', ''], ['A or B: which is better?', 'people agree more', 'good', 'b']], {m: 0, z: 19, lw: 290}),
  },
  'rlhf-dpo': {
    hook: 'DPO skips the judge.',
    draw: (p) => p.rows([['RLHF', 'reward model, then reinforcement learning', 'good'], ['DPO', 'straight from the pairs', 'good']], {z: 19, lw: 130}),
  },
  'greedy-boring': {
    hook: 'Always the favorite: boring.',
    draw: ({q}) => [t(320, 30, 'My favorite color is …', {b: 1, z: 20}), ...[['red', 0.5], ['green', 0.3], ['purple', 0.2]].map(([s, p], i) => t(120, 75 + i * 52, s, {b: 1, z: 21, a: 'end'}) + box(135, 50 + i * 52, p * 420, 38, `${p * 100}%`, 'info', {z: 17})), q(400, 60, 220, 120, box(400, 60, 220, 120, 'always "red",\nevery time', 'bad', {z: 22}))],
  },
  'low-temperature': {
    hook: 'Cold: only the strongest survives.',
    draw: (p) => p.rows([['T = 1', '50%  30%  20%', 'info'], ['T → 0', '100%  0%  0%', 'good']], {z: 23, lw: 200}),
  },
  'logprobs': {
    hook: 'Too small to write? Write the log.',
    draw: (p) => p.rows([['0.000000…01', 'becomes 0', 'bad'], ['its log: −46', 'easy to store', 'good', 'b']], {z: 21}),
  },
  'topk-topp': {
    hook: 'k counts heads. p counts percent.',
    draw: (p) => p.rows([['top-k = 3', 'always 3 tokens', 'good'], ['top-p = 0.9', 'as many as you need for 90%', 'good']], {z: 19, lw: 220}),
  },
  'early-stop-json': {
    hook: 'Cut too early, and the bracket is missing.',
    draw: ({q, term}) => [term(20, 77, 370, 96, ['{"name": "Ana",', ' "age": 3{?|▌ stop!}'], {z: 20}), q(410, 75, 210, 100, box(410, 75, 210, 100, 'cut off: not\nvalid JSON', 'bad', {z: 21}))],
  },
  'test-time-compute': {
    hook: 'Think longer, do not train more.',
    draw: ({q, chain}) => [chain([['question', 'info', 0, {z: 21}], ['many answers\nor longer thinking', 'good', 1, {z: 21}], ['pick the best', 'good', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'the model stays the same', 'good', {z: 21}))],
  },
  'self-consistency': {
    hook: 'Ask five times, take the most common.',
    draw: ({q, cells}) => [cells(['42', '42', '17', '42', '40'], {y: 55, h: 64, idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'the majority: 42', 'good', {z: 21}))],
  },
  'deterministic': {
    hook: 'A calculator repeats. A dice does not.',
    draw: (p) => p.rows([['same input, normal program', 'always the same', 'info'], ['same input, sampling', 'may be different', 'good']], {m: 0, z: 20, lw: 330}),
  },
  'self-delusion': {
    hook: 'It believes its own story.',
    draw: ({q, chain}) => [chain([['one wrong\nword', 'info', 0, {z: 21}], ['"I said it,\nso it is true"', 'bad', 1, {z: 21}], ['more and\nmore wrong', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'knowledge-mismatch': {
    hook: 'We taught it to sound sure.',
    draw: ({q, chain}) => [chain([['a person writes\nwhat THEY know', 'info', 0, {z: 21}], ['the model\ncopies it', 'gray', 0, {z: 21}], ['says things it\ndoes not know', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
};

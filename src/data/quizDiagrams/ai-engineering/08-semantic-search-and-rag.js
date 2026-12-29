import {t, box, line, arrow, dot, GRAY, RED, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  'dense-vs-rerank': {
    hook: 'First fish, then sort the fish.',
    draw: ({q, chain}) => [chain([['whole archive', 'info', 0, {z: 21}], ['dense retrieval:\nfinds 100', 'good', 1, {z: 21}], ['reranker:\nsorts the 100', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'rag-goal': {
    hook: 'Open book exam: fewer invented answers.',
    draw: (p) => p.rows([['from memory', 'may invent', 'bad'], ['with found texts (RAG)', 'says what the text says', 'good', 'b']], {m: 0, z: 20}),
  },
  'keyword-miss': {
    hook: 'Same meaning, other words.',
    draw: ({rows}) => [t(320, 32, 'query: "how expensive is it?"', {b: 1, z: 19, w: 600}), rows([['keyword search: "The price is $5"', 'no common word', 'bad'], ['dense retrieval:\n"The price is $5"', 'found: same meaning', 'good']], {heads: ['', ''], m: 0, z: 18, lw: 330})],
  },
  'distance-threshold': {
    hook: 'The nearest can still be far away.',
    draw: ({q}) => [dot(150, 125, AMBER, 11), t(150, 160, 'query', {b: 1, z: 19}), dot(520, 90, BLUE, 11), t(520, 65, 'nearest text', {b: 1, z: 19}), line(165, 123, 505, 92, GRAY, {d: 1}), q(200, 165, 420, 65, box(200, 168, 420, 60, 'too far: say "nothing found"', 'good', {z: 20}))],
  },
  'hybrid-search': {
    hook: 'Two nets catch more.',
    draw: (p) => p.rows([['dense', 'meaning', 'good'], ['keyword', 'exact words, codes', 'good'], ['hybrid', 'both', 'good']], {m: 0, z: 23}),
  },
  'averaged-document': {
    hook: 'All colors mixed make brown.',
    draw: ({q, chain}) => [chain([['10 topics', 'info', 0, {z: 21}], ['one average', 'gray', 0, {z: 21}], ['every topic\nis blurred', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'chunk-overlap': {
    hook: 'Neighbors share a little ground.',
    draw: ({q}) => [t(320, 38, 'one long text', {b: 1, z: 20}), box(20, 50, 600, 45, '', 'gray'), q(20, 110, 600, 120, box(20, 115, 260, 45, 'chunk 1', 'info', {z: 19}), box(220, 170, 260, 45, 'chunk 2', 'good', {z: 19}), box(420, 115, 200, 45, 'chunk 3', 'info', {z: 19}))],
  },
  'ann-when': {
    hook: 'Few? Look at all. Millions? Take a shortcut.',
    draw: (p) => p.rows([['1,000 vectors', 'compare all', 'info'], ['millions', 'ANN index: FAISS', 'good']], {m: 0, z: 22}),
  },
  'retrieval-finetune': {
    hook: 'Pull friends close, push strangers away.',
    draw: ({q}) => [dot(320, 125, AMBER, 12), t(320, 160, 'query', {b: 1, z: 19}), dot(480, 125, GREEN, 12), t(530, 131, 'right', {b: 1, z: 19}), dot(160, 125, RED, 12), t(105, 131, 'wrong', {b: 1, z: 19}), q(340, 80, 125, 35, arrow(460, 98, 345, 98, GREEN)), q(180, 80, 125, 35, arrow(185 + 115, 98, 185, 98, RED)), q(170, 185, 300, 45, t(320, 215, 'pull close, push away', {b: 1, z: 21, c: GREEN}))],
  },
  'rerank-easy': {
    hook: 'Add one step at the end.',
    draw: ({q, chain}) => [chain([['old search\n(stays)', 'gray', 0, {z: 21}], ['shortlist', 'info', 0, {z: 21}], ['+ reranker', 'good', 1, {z: 21}], ['better\norder', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'rerank-shortlist': {
    hook: 'The careful reader gets only a small pile.',
    draw: ({q, chain}) => [chain([['1,000,000\ntexts', 'info', 0, {z: 21}], ['fast\nsearch', 'gray', 0, {z: 21}], ['100 texts', 'good', 1, {z: 21}], ['slow, careful\nreranker', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'cross-encoder': {
    hook: 'Read both together, or each alone.',
    draw: (p) => p.rows([['dense: [query] [text]', 'two vectors,\ncompare later', 'info'], ['cross-encoder: [query + text]', 'read together: one score', 'good']], {m: 0, z: 18, lw: 320}),
  },
  'precision-at-position': {
    hook: 'Found late, worth less.',
    draw: (p) => p.rows([['found at place 1', '1/1 = 1.0', 'good'], ['found at place 3', '1/3 = 0.33', 'good']], {m: 0, z: 23}),
  },
  'mean-average-precision': {
    hook: 'The average of the averages.',
    draw: ({q, chain}) => [chain([['query\n1: 0.9', 'info', 0, {z: 21}], ['query\n2: 0.5', 'info', 0, {z: 21}], ['query\n3: 0.7', 'info', 0, {z: 21}], ['MAP = 0.7', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'grounded': {
    hook: 'Feet on the ground: answer from real texts.',
    draw: ({q, chain}) => [chain([['question', 'info', 0, {z: 21}], ['+ found\ntexts', 'good', 1, {z: 21}], ['model', 'gray', 0, {z: 21}], ['answer', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'citation-spans': {
    hook: 'Every claim carries its receipt.',
    draw: ({rows}) => [t(320, 32, '"Gravity was real [1], the team won an Oscar [2]"', {b: 1, z: 19, w: 600}), rows([['[1]', 'article A', 'good'], ['[2]', 'article B', 'good']], {heads: ['', ''], z: 23})],
  },
  'stuff-chain': {
    hook: 'Stuff it: all into one bag.',
    draw: ({q, chain}) => [chain([['chunk 1, 2, 3', 'info', 0, {z: 21}], ['all go into\nthe prompt', 'good', 1, {z: 21}], ['model', 'gray', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'query-rewriting': {
    hook: 'First tidy the question, then search.',
    draw: ({q, chain}) => [chain([['"Ok, and what about\nthe second one?"', 'info', 0, {z: 21}], ['"price of\nmodel B"', 'good', 1, {z: 21}], ['search', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'multi-hop': {
    hook: 'Side by side, or one after the other.',
    draw: (p) => p.rows([['multi-query', 'many searches at once', 'good'], ['multi-hop', 'search 2 needs the\nanswer of search 1', 'good']], {m: 0, z: 19, lw: 220}),
  },
  'agentic-rag': {
    hook: 'The agent chooses which shelf to open.',
    draw: ({q}) => [box(230, 25, 180, 65, 'model', 'info', {z: 22}), q(20, 95, 600, 135, ...['web search', 'wiki', 'database'].flatMap((s, i) => [arrow(320, 98, 120 + i * 200, 148, GREEN), box(35 + i * 200, 155, 170, 65, s, 'good', {z: 20})]))],
  },
  'citation-metrics': {
    hook: 'Recall: all covered? Precision: all right?',
    draw: (p) => p.rows([['claims that have a source', 'citation recall', 'good'], ['sources that really fit', 'citation precision', 'good']], {m: 0, z: 20, lw: 330}),
  },
  'faithfulness': {
    hook: 'Faithful to the text.',
    draw: ({q, chain}) => [chain([['found text', 'info', 0, {z: 21}], ['same?', 'good', 1, {z: 21}], ['answer', 'info', 0, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'faithful = nothing added, nothing against it', 'good', {z: 21}))],
  },
};

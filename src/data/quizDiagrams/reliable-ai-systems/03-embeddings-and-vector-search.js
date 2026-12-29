import {box} from '../kit.js';

export default {
  'medical-embedding': {
    hook: 'A doctor\'s ear, in the own house.',
    draw: (p) => p.rows([['normal model, by API', 'data goes out', 'bad'], ['medical model, own server', 'knows the words,\ndata stays', 'good']], {m: 0}),
  },
  're-embed-all': {
    hook: 'A new language: translate every book.',
    draw: (p) => p.rows([['old vectors + new query', 'no match', 'bad'], ['all made again', 'match', 'good']], {m: 0}),
  },
  'precompute-listings': {
    hook: 'Cook before the guests come.',
    draw: (p) => p.rows([['homes: many, change rarely', 'made before', 'good'], ['the query: short, new', 'made now', 'good']], {m: 0}),
  },
  'reranker': {
    hook: 'Second look at the first twenty.',
    draw: ({q, chain}) => [chain([['top 20, right\none is 9th', 'info', 0, {z: 21}], ['cross-encoder', 'good', 1, {z: 21}], ['now it is 1st', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'cross-encoder-slow': {
    hook: 'A careful reader is slow.',
    draw: (p) => p.rows([['all 1,000,000 pages', 'much too slow', 'bad'], ['only the top 50', 'fine', 'good']], {m: 0}),
  },
  'rrf-ranks': {
    hook: 'Do not add meters and kilos.',
    draw: (p) => p.rows([['BM25 14.2 + cosine 0.83', 'not the same scale', 'bad'], ['place 1 + place 3', 'ranks can be added', 'good']], {m: 0}),
  },
  'hnsw-layers': {
    hook: 'Motorway, road, street.',
    draw: (p) => p.rows([['flat', 'look at every vector', 'bad'], ['HNSW', 'big jumps, then\nsmall ones', 'good']], {m: 0}),
  },
  'faiss-library': {
    hook: 'An engine is not a car.',
    draw: (p) => p.rows([['FAISS', 'search', 'good'], ['save, filter, copies', 'not inside: take\na vector DB', 'bad']], {m: 0}),
  },
  'text-elsewhere': {
    hook: 'Keep the number, not the book.',
    draw: (p) => p.rows([['vector DB', 'vector + ID', 'good'], ['cheap store', 'ID → text', 'good']], {m: 0}),
  },
  'mixed-spaces': {
    hook: 'Two maps, one compass.',
    draw: ({rows, q}) => [rows([['query', 'new model', 'info'], ['old documents', 'old model', 'bad']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'the numbers do not fit', 'bad', {z: 20}))],
  },
  'int8-quantization': {
    hook: 'Four bytes become one.',
    draw: (p) => p.rows([['float32', '4 bytes', 'info'], ['int8', '1 byte: 4 times smaller', 'good']], {m: 0}),
  },
};

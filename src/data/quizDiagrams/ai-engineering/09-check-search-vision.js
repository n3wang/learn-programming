import {t, box, arrow} from '../kit.js';

export default {
  'rerank-not-all': {
    hook: 'The careful reader is slow.',
    draw: (p) => p.rows([['retrieval', 'stored vectors: fast', 'info'], ['reranker', 'one model run per chunk:\n1,000,000 runs', 'good']], {m: 0, z: 20, lw: 220}),
  },
  'rerank-cannot-find': {
    hook: 'You can only sort what is in the basket.',
    draw: ({q, chain}) => [chain([['100 found', 'info', 0, {z: 21}], ['reranker', 'gray', 0, {z: 21}], ['right one is missing:\nstill missing', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'overlap-border': {
    hook: 'Neighbors share a little ground.',
    draw: ({rows}) => [t(320, 32, '"He was born in Ulm. | It is a German city."', {b: 1, z: 19, w: 600}), rows([['no overlap', '"It" = what?', 'bad'], ['with overlap', 'one chunk has both', 'good', 'b']], {heads: ['', ''], m: 0, z: 22})],
  },
  'product-code': {
    hook: 'Meaning cannot find AX-4711.',
    draw: (p) => p.rows([['dense', '"something similar"', 'bad'], ['dense + keyword', 'finds AX-4711', 'good', 'b']], {m: 0, z: 22}),
  },
  'average-precision-value': {
    hook: '1/1 and 2/4, then the middle.',
    draw: ({q, cells}) => [cells(['yes', 'no', 'no', 'yes'], {y: 55, h: 64, hit: [0, 3], idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, '(1/1 + 2/4) / 2 = 0.75', 'good', {z: 21}))],
  },
  'grounded-meaning': {
    hook: 'Feet on the ground: answer from real texts.',
    draw: ({q, chain}) => [chain([['sources in\nthe prompt', 'info', 0, {z: 21}], ['model', 'gray', 0, {z: 21}], ['answer from them,\nwith citations', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'image-patches': {
    hook: 'Cut the photo like a puzzle.',
    draw: ({q}) => [box(30, 45, 160, 160, 'image', 'info', {z: 22}), arrow(200, 125, 258, 125), q(265, 40, 175, 170, ...[0, 1, 2].flatMap((i) => [0, 1, 2].map((j) => box(268 + i * 57, 43 + j * 57, 50, 50, '', 'good')))), q(450, 85, 170, 80, box(450, 85, 170, 80, 'each patch\n→ a vector', 'good', {z: 20}))],
  },
  'clip-learns': {
    hook: 'Photo and caption belong together.',
    draw: (p) => p.rows([['photo of a cat + "a cat"', 'vectors close', 'good'], ['photo of a cat + "a car"', 'vectors far', 'good']], {m: 0, z: 20, lw: 330}),
  },
  'blip-trained-part': {
    hook: 'Only the bridge is new.',
    draw: ({q, chain}) => [chain([['vision model:\nfrozen', 'gray', 0, {z: 21}], ['Q-Former:\ntrained', 'good', 1, {z: 21}], ['LLM:\nfrozen', 'gray', 0, {z: 21}]], {y: 87, h: 80})],
  },
};

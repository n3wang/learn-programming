import {t, box, dot, GREEN, BLUE} from '../kit.js';

export default {
  'no-patch-dictionary': {
    hook: 'There is no dictionary of pictures.',
    draw: (p) => p.rows([['words', 'come back again and again: an ID', 'good'], ['patches', 'almost never the same: no ID', 'good']], {m: 0, z: 20, lw: 180}),
  },
  'patches-like-tokens': {
    hook: 'Inside, nobody asks where you came from.',
    draw: ({q, chain}) => [chain([['image patch', 'info', 0, {z: 21}], ['vector', 'good', 1, {z: 21}], ['the same\nencoder', 'gray', 0, {z: 21}]], {y: 39, h: 80}), chain([['word', 'info', 0, {z: 21}], ['vector', 'good', 1, {z: 21}], ['the same\nencoder', 'gray', 0, {z: 21}]], {y: 135, h: 80})],
  },
  'same-vector-space': {
    hook: 'One map for photos and words.',
    draw: ({q}) => [t(320, 32, 'CLIP', {b: 1, z: 21}), q(60, 45, 520, 185, box(60, 45, 520, 185, '', 'plain'), dot(200, 110, BLUE, 11), t(200, 90, 'photo of a dog', {b: 1, z: 18}), dot(235, 140, GREEN, 11), t(235, 172, '"a dog"', {b: 1, z: 18}), dot(470, 90, GREEN, 11), t(470, 122, '"a car"', {b: 1, z: 18}), t(440, 205, 'can be compared directly', {b: 1, z: 18, c: GREEN}))],
  },
  'clip-zero-shot': {
    hook: 'Which sentence is nearest to the photo?',
    draw: ({rows}) => [t(320, 32, 'a photo comes in', {b: 1, z: 19, w: 600}), rows([['"a photo of a cat"', '0.31: take it', 'good'], ['"a photo of a dog"', '0.22', 'gray']], {heads: ['', ''], m: 0, z: 21})],
  },
  'clip-negatives': {
    hook: 'Without "far", all fall into one point.',
    draw: (p) => p.rows([['only right pairs', 'all vectors become the same', 'bad'], ['+ wrong pairs', 'different things stay apart', 'good']], {m: 0, z: 19, lw: 220}),
  },
  'same-length': {
    hook: 'You can compare only the same length.',
    draw: (p) => p.rows([['text', '[1, 512]', 'good'], ['image', '[1, 512]', 'good']], {z: 25, m: 0, rm: 1}),
  },
  'score-relative': {
    hook: '0.33: is that much? Compare!',
    draw: (p) => p.rows([['cat photo, "a cat"', '0.33', 'info'], ['cat photo, "a car"', '0.10: now 0.33 is high', 'good']], {m: 0, z: 21}),
  },
  'blip-bridge': {
    hook: 'Do not build new cities, only the bridge.',
    draw: ({q, chain}) => [chain([['vision model:\nready, frozen', 'gray', 0, {z: 21}], ['small bridge:\nQ-Former', 'good', 1, {z: 21}], ['LLM:\nready, frozen', 'gray', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'soft-visual-prompt': {
    hook: 'The picture dresses up as words.',
    draw: ({q, chain}) => [chain([['image', 'info', 0, {z: 21}], ['Q-Former', 'gray', 0, {z: 21}], ['vectors like\nword vectors', 'good', 1, {z: 21}], ['LLM', 'gray', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'caption-vs-vqa': {
    hook: '"Describe it", or "What color is the car?"',
    draw: (p) => p.rows([['image only', 'captioning', 'good'], ['image + question', 'visual question answering', 'good']], {m: 0, z: 20, lw: 260}),
  },
  'visual-chat': {
    hook: 'It has no memory: you send the old talk again.',
    draw: ({q, chain}) => [chain([['image', 'info', 0, {z: 21}], ['+ old question\n+ old answer', 'good', 1, {z: 21}], ['+ new\nquestion', 'info', 0, {z: 21}], ['model', 'gray', 0, {z: 21}]], {y: 87, h: 80})],
  },
};

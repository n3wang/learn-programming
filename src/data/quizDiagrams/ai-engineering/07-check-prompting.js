import {t, box} from '../kit.js';

export default {
  'observation-is': {
    hook: 'The tool speaks, the model listens.',
    draw: (p) => p.rows([['Thought, Action', 'written by the model', 'info'], ['Observation', 'comes from the tool', 'good']], {m: 0, z: 22}),
  },
  'wrong-observation': {
    hook: 'A crooked first brick, a crooked wall.',
    draw: ({q, chain}) => [chain([['wrong result', 'bad', 0, {z: 21}], ['next thought\nuses it', 'warn', 1, {z: 21}], ['wrong, but\nsounds sure', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'do-sample-false': {
    hook: 'No dice, no surprise.',
    draw: (p) => p.rows([['do_sample=False', 'the same every time', 'good', 'b'], ['do_sample=True', 'changes', 'warn']], {z: 22}),
  },
  'few-shot-prompt': {
    hook: 'Show two, get the third.',
    draw: ({q, term}) => [term(20, 59, 370, 132, ['great film  -> positive', 'so boring   -> negative', 'I loved it  -> {?|positive}'], {z: 20}), q(410, 75, 210, 100, box(410, 75, 210, 100, 'solved examples\nin the prompt', 'good', {z: 21}))],
  },
  'majority-answer': {
    hook: 'Many tries, one vote.',
    draw: ({q, cells}) => [cells(['A', 'B', 'A', 'A', 'C'], {y: 55, h: 64, idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'sample several, take the most common: A', 'good', {z: 21}))],
  },
  'json-strongest': {
    hook: 'A rail, not advice.',
    draw: (p) => p.rows([['ask politely', ' may fail', 'warn'], ['one example', 'may fail', 'warn'], ['grammar-constrained sampling', 'cannot break JSON', 'good', 'b']], {m: 0, z: 19, lw: 320}),
  },
  'sixteen-to-four': {
    hook: 'Four times smaller, a little less exact.',
    draw: ({q}) => [t(110, 85, '16-bit', {b: 1, z: 22}), box(190, 50, 420, 60, '', 'info'), t(110, 180, '4-bit', {b: 1, z: 22}), q(190, 145, 430, 65, box(190, 148, 105, 58, '¼', 'good', {z: 24}), t(460, 185, 'a little less exact', {b: 1, z: 20}))],
  },
  'window-two': {
    hook: 'Only what is on the desk.',
    draw: ({q, cells}) => [t(320, 38, '10 turns ago: "I am Ana"', {b: 1, z: 21, w: 600}), cells(['turn 1', 'turn 8', 'turn 9', 'turn 10'], {y: 72, h: 64, hide: [0, 1], idx: false}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'the name is gone', 'bad', {z: 21}))],
  },
  'title-character-story': {
    hook: 'Small steps, each done well.',
    draw: ({q, chain}) => [chain([['title', 'info', 0, {z: 21}], ['character', 'good', 1, {z: 21}], ['story', 'good', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'one clear job each, later\nsteps use the earlier ones', 'good', {z: 21}))],
  },
};

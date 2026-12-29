import {box} from '../kit.js';

export default {
  'forward-harder': {
    hook: 'The old one cannot know the future.',
    draw: (p) => p.rows([['new code, old data', 'easy: I know\nthe old form', 'good'], ['old code, new data', 'hard: must skip\nthe unknown', 'warn']], {m: 0}),
  },
  'pickle-danger': {
    hook: 'A parcel that can run code.',
    draw: ({q, chain}) => [chain([['bytes from\na stranger', 'info', 0, {z: 21}], ['decode', 'gray', 0, {z: 21}], ['makes any\nclass', 'bad', 1, {z: 21}], ['runs their\ncode', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'big-tweet-id': {
    hook: 'Too long for a JavaScript number.',
    draw: ({rows, q}) => [rows([['10765432100123457', '10765432100123456', 'bad']], {low: 172, m: 1, rm: 1}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'send it as text too', 'good', {z: 20}))],
  },
  'binary-json-size': {
    hook: 'It still writes every name.',
    draw: ({rows, q}) => [rows([['JSON', '81 bytes', 'info'], ['MessagePack', '66 bytes', 'warn']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, '"userName" is still inside', 'good', {z: 20}))],
  },
  'tag-not-name': {
    hook: 'The number is the name.',
    draw: (p) => p.rows([['rename the field', 'fine: names are\nnot in the bytes', 'good'], ['change the tag 1 → 4', 'old data cannot be read', 'bad']], {m: 0}),
  },
  'new-field-optional': {
    hook: 'The old letters do not have it.',
    draw: (p) => p.rows([['new field is required', 'old data fails', 'bad'], ['new field is optional', 'old data is fine', 'good']], {m: 0}),
  },
  'repeated-field': {
    hook: 'The same tag, again and again.',
    draw: ({q, chain}) => [chain([['tag 3: a', 'info', 0, {z: 21}], ['tag 3: b', 'info', 0, {z: 21}], ['tag 3: c', 'info', 0, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'optional can become a list: no break', 'good', {z: 21}))],
  },
  'avro-schema-needed': {
    hook: 'Only values. No names, no numbers.',
    draw: ({rows, q}) => [rows([['Protobuf', 'tag, type, value', 'info'], ['Avro', 'value, value, value', 'good']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'you need the writer\'s schema', 'good', {z: 20}))],
  },
  'avro-default': {
    hook: 'A default fills the hole.',
    draw: (p) => p.rows([['add a field', 'needs a default', 'good'], ['remove a field', 'it had a default', 'good']], {m: 0}),
  },
  'avro-dynamic': {
    hook: 'Names, no numbers to give.',
    draw: ({q, chain}) => [chain([['table columns', 'info', 0, {z: 21}], ['schema made\nby itself', 'good', 1, {z: 21}], ['Avro file', 'info', 0, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'fields match by name', 'good', {z: 21}))],
  },
};

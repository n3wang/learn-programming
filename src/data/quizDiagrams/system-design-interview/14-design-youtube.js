import {t, box} from '../kit.js';

export default {
  'cdn-cost': {
    hook: 'The delivery costs more than the kitchen.',
    draw: ({q}) => [t(320, 38, '25 million views × 0.3 GB × $0.02', {b: 1, z: 21, w: 600}), q(40, 92, 560, 100, box(40, 92, 560, 100, 'about $150,000 a day', 'good', {z: 23}))],
  },
  'completion-queue': {
    hook: 'Put it on the shelf, go on.',
    draw: ({q, chain}) => [chain([['transcoder', 'info', 0, {z: 21}], ['"done"\nqueue', 'good', 1, {z: 21}], ['handler', 'good', 1, {z: 21}], ['metadata', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'stream-vs-download': {
    hook: 'Drink from the tap, or fill the bucket.',
    draw: (p) => p.rows([['streaming', 'piece by piece,\nstarts at once', 'good'], ['download', 'all of it first', 'info']], {m: 0}),
  },
  'container-vs-codec': {
    hook: 'The box, and how it is folded.',
    draw: (p) => p.rows([['.mp4, .mov', 'box: video, sound, data', 'good'], ['H.264, VP9', 'how it is made small', 'good']], {m: 0}),
  },
  'dag-transcoding': {
    hook: 'Each film its own recipe.',
    draw: ({q, chain}) => [chain([['video', 'info', 0, {z: 21}], ['picture, sound,\nthumbnail:\ntogether', 'good', 1, {z: 21}], ['put together', 'info', 0, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'each creator can choose the steps', 'good', {z: 21}))],
  },
  'gop-temporary': {
    hook: 'Keep the pieces till it is done.',
    draw: ({q, chain}) => [chain([['pieces', 'info', 0, {z: 21}], ['saved\nfor now', 'good', 1, {z: 21}], ['encoding\nfails', 'bad', 0, {z: 21}], ['take the\npiece again', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'client-gop-upload': {
    hook: 'Many small boxes, not one big one.',
    draw: (p) => p.rows([['1 GB file breaks', 'begin again', 'bad'], ['pieces', 'send together, only\nthe lost one again', 'good']], {m: 0}),
  },
  'presigned-tamper': {
    hook: 'The seal is broken.',
    draw: (p) => p.rows([['expires=1000', 'seal fits', 'info'], ['expires=9999', 'seal does not\nfit: refused', 'bad']], {m: 0}),
  },
  'long-tail': {
    hook: 'Hits near the door, the rest in the cellar.',
    draw: (p) => p.rows([['a few hits', 'CDN', 'good'], ['all the others', 'cheap servers,\nfewer sizes', 'good']], {m: 0}),
  },
  'malformed-video': {
    hook: 'Broken is broken. Do not try again.',
    draw: (p) => p.rows([['one task fails', 'try again', 'info'], ['bad file', 'stop, send an error code', 'good']], {m: 0}),
  },
};

import {t, box} from '../kit.js';

export default {
  'bind-localhost': {
    hook: 'Only the roommate can knock.',
    draw: ({q, chain}) => [chain([['client', 'info', 0, {z: 21}], ['HTTPS', 'gray', 0, {z: 21}], ['TLS\nsidecar', 'good', 1, {z: 21}], ['127.0.0.1', 'good', 1, {z: 21}], ['old app', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'sidecar-vs-rebuild': {
    hook: 'New door, old house.',
    draw: (p) => p.rows([['rebuild the app', 'maybe impossible', 'bad'], ['add a sidecar', 'HTTPS, app not changed', 'good']], {m: 0}),
  },
  'topz-sidecar': {
    hook: 'One tool for all languages.',
    draw: (p) => p.rows([['a library for each language', 'Java, Go, Python …', 'bad'], ['one sidecar', 'the same for all', 'good']], {m: 0}),
  },
  'pid-namespace': {
    hook: 'Share the room to see who is in it.',
    draw: ({q, chain}) => [chain([['topz sidecar', 'info', 0, {z: 21}], ['shared PID\nnamespace', 'good', 1, {z: 21}], ['app processes', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'frequency-units': {
    hook: '10 what?',
    draw: ({rows, q}) => [t(320, 32, 'UPDATE_FREQUENCY=10', {b: 1, z: 19, w: 600, m: 1}), rows([['old release', '10 seconds', 'info'], ['new release', '10 milliseconds', 'bad']], {heads: ['', ''], low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'a breaking API change', 'bad', {z: 20}))],
  },
  'env-variables': {
    hook: 'Fill in the form, same image.',
    draw: ({q, chain}) => [chain([['manifest', 'info', 0, {z: 21}], ['env variables', 'good', 1, {z: 21}], ['same image,\nother settings', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
};

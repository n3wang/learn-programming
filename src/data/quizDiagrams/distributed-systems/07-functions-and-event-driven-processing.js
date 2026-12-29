import {box} from '../kit.js';

export default {
  'serverless-vs-faas': {
    hook: 'No servers, or on an event.',
    draw: (p) => p.rows([['serverless', 'you do not\nmanage machines', 'good'], ['FaaS', 'code runs when\nan event comes', 'good']], {m: 0}),
  },
  'faas-big-index': {
    hook: 'It must read the whole book first.',
    draw: ({q, chain}) => [chain([['request', 'info', 0, {z: 21}], ['cold start', 'bad', 1, {z: 21}], ['load 10 GB', 'bad', 1, {z: 21}], ['answer', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'faas-cycle': {
    hook: 'A dog after its own tail.',
    draw: ({q, chain}) => [chain([['A', 'info', 0, {z: 21}], ['B', 'gray', 0, {z: 21}], ['C', 'gray', 0, {z: 21}], ['A again', 'bad', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'until the money is gone', 'bad', {z: 21}))],
  },
  'faas-decorator': {
    hook: 'A small helper before the big one.',
    draw: ({q, chain}) => [chain([['JSON', 'info', 0, {z: 21}], ['function fills\nin defaults', 'good', 1, {z: 21}], ['core API', 'info', 0, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'each scales alone', 'good', {z: 21}))],
  },
  'async-2fa': {
    hook: 'Show the page, send the SMS later.',
    draw: (p) => p.rows([['in the login request', 'user waits for the SMS', 'bad'], ['async function', 'page at once', 'good']], {m: 0}),
  },
  'pipeline-vs-micro': {
    hook: 'Short sparks, or lamps always on.',
    draw: (p) => p.rows([['event pipeline', 'runs on an\nevent, then ends', 'good'], ['microservice', 'runs all the time', 'info']], {m: 0}),
  },
  'optional-webhook': {
    hook: 'Must, or only if asked.',
    draw: (p) => p.rows([['welcome email', 'always', 'good'], ['mailing list', 'only if the key is there', 'good']], {m: 0}),
  },
};

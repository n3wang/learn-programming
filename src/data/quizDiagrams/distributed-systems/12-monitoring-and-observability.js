import {box} from '../kit.js';

export default {
  'logs-vs-metrics': {
    hook: 'One story, or the total.',
    draw: (p) => p.rows([['log', 'user 7 failed at 10:02', 'good'], ['metric', '12 errors per minute', 'good']], {m: 0}),
  },
  'log-levels': {
    hook: 'Turn the noise down.',
    draw: (p) => p.rows([['test', 'debug, info, error', 'info'], ['production', 'info, error', 'good']], {m: 0}),
  },
  'prometheus-label': {
    hook: 'A few boxes, not endless.',
    draw: (p) => p.rows([['status: 200, 404, 500', 'good label', 'good'], ['latency: 0.0132 …', 'endless values', 'bad']], {m: 0}),
  },
  'push-gateway': {
    hook: 'Gone before the visit.',
    draw: (p) => p.rows([['long service', 'Prometheus\ncomes and reads', 'info'], ['short job', 'pushes before it ends', 'good']], {m: 0}),
  },
  'alert-slo': {
    hook: 'Where does normal end?',
    draw: (p) => p.rows([['promise: 99.9% ok', 'the SLO', 'info'], ['below it', 'wake someone up', 'good']], {m: 0}),
  },
  'small-cohort': {
    hook: '1% can be all of one group.',
    draw: (p) => p.rows([['all users', '0.4% errors: no alert', 'info'], ['users of one country', '100% errors', 'bad']], {m: 0}),
  },
  'correlation-id': {
    hook: 'One thread through the maze.',
    draw: ({q, chain}) => [chain([['web', 'info', 0, {z: 21}], ['id 7f3', 'good', 1, {z: 21}], ['cart', 'info', 0, {z: 21}], ['id 7f3', 'good', 1, {z: 21}], ['pay', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'opentelemetry': {
    hook: 'Do not build your own wheel.',
    draw: (p) => p.rows([['your own library', 'write it for\neach language', 'bad'], ['OpenTelemetry', 'ready, works\nwith all tools', 'good']], {m: 0}),
  },
  'downsampling': {
    hook: 'One minute instead of sixty seconds.',
    draw: ({q, chain}) => [chain([['60 values', 'info', 0, {z: 21}], ['average', 'good', 1, {z: 21}], ['1 value', 'good', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, '60 times smaller', 'good', {z: 21}))],
  },
  'cold-storage': {
    hook: 'The cellar: cheap, slow, for years.',
    draw: (p) => p.rows([['asked every day', 'hot storage', 'info'], ['must keep 7 years', 'cold storage', 'good']], {m: 0}),
  },
};

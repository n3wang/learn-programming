import {box} from '../kit.js';

export default {
  'conditional-missing-bean': {
    hook: 'You brought your own? Then Boot sits down.',
    draw: (p) => p.rows([['no DataSource bean', 'Boot makes one', 'info'], ['your own DataSource', 'Boot steps back', 'good']], {m: 0, z: 21}),
  },
  'conditional-on-class': {
    hook: 'OnClass looks in the box, not on the table.',
    draw: (p) => p.rows([['@ConditionalOnClass', 'is it on the classpath?', 'good'], ['@ConditionalOnBean', 'is there a bean?', 'gray']], {z: 20}),
  },
  'actuator-default': {
    hook: 'The doctor shows only health at the door.',
    draw: (p) => p.rows([['/actuator/health', 'open', 'good'], ['/actuator/heapdump', 'closed', 'bad'], ['/actuator/shutdown', 'closed', 'bad']], {z: 21}),
  },
  'health-indicator': {
    hook: 'Make it a bean and /health finds it.',
    draw: ({q, term}) => [term(20, 59, 370, 132, ['{?|@Component}', 'class DbHealth', '    implements HealthIndicator'], {z: 20}), q(410, 75, 210, 100, box(410, 75, 210, 100, 'shown in /health', 'good', {z: 21}))],
  },
  'counter-vs-gauge': {
    hook: 'A counter forgets when it sleeps. A gauge goes and looks.',
    draw: (p) => p.rows([['Counter', 'starts at 0 again', 'bad'], ['Gauge', 'reads the DB: still 42', 'good']], {heads: ['42 courses, then a restart', ''], z: 22}),
  },
};

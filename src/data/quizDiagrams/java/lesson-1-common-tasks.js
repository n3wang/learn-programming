import {t, box, arrow} from '../kit.js';

export default {
  'command-line-wins': {
    hook: 'The last word is yours: the command line wins.',
    draw: (p) => p.rows([['application.properties', 'server.port = 8080', 'gray'], ['--server.port=9090', 'wins: 9090', 'good']], {z: 21}),
  },
  'config-name-early': {
    hook: 'You cannot write the address of a letter inside the letter.',
    draw: ({q}) => [box(20, 85, 180, 80, 'which file\nshall I read?', 'warn', {z: 20}), arrow(205, 125, 253, 125), box(260, 85, 200, 80, 'application\n.properties', 'info', {m: 1, z: 20}), arrow(465, 125, 503, 125), q(510, 70, 110, 110, box(510, 70, 110, 110, 'too late\nto rename', 'bad', {z: 19})), t(320, 215, 'spring.config.name', {m: 1, b: 1, z: 19})],
  },
  'propertysource-yaml': {
    hook: '@PropertySource reads .properties only.',
    draw: (p) => p.rows([['app.properties', 'works', 'good'], ['app.yml', 'not without extra work', 'bad']], {heads: ['@PropertySource', ''], z: 23}),
  },
  'configuration-properties': {
    hook: 'One typed box instead of ten loose strings.',
    draw: (p) => p.rows([['@Value ×10', 'ten loose fields', 'warn'], ['@ConfigurationProperties', 'one typed object,\ncan be validated', 'good']], {z: 20}),
  },
  'prefix-path': {
    hook: 'Prefix, dot, field.',
    draw: ({q, chain}) => [chain([['prefix\napp.sbip.ct', 'info', 0, {m: 1, z: 21}], ['field\nport', 'gray', 0, {m: 1, z: 21}], ['app.sbip.ct.port', 'good', 1, {m: 1, z: 21}]], {y: 87, h: 80})],
  },
  'command-line-runner': {
    hook: 'Runs once, just before you open.',
    draw: ({q, chain}) => [chain([['context ready', 'gray', 0, {z: 21}], ['run(args)', 'good', 1, {m: 1, z: 21}], ['app is up', 'gray', 0, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'once, at the end of startup', 'good', {z: 21}))],
  },
  'runner-order': {
    hook: 'Numbers on the back: @Order(1), @Order(2).',
    draw: ({q, chain}) => [t(320, 34, 'two startup tasks, fixed order', {b: 1, z: 20}), chain([['@Order(1)\nRunnerA', 'good', 1, {m: 1, z: 21}], ['@Order(2)\nRunnerB', 'good', 1, {m: 1, z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'two @Component classes', 'good', {z: 21}))],
  },
  'logback-default': {
    hook: 'Logback came with the starter.',
    draw: ({q, chain}) => [chain([['starter-web', 'info', 0, {m: 1, z: 21}], ['starter-logging', 'warn', 1, {m: 1, z: 21}], ['Logback', 'good', 1, {m: 1, z: 21}]], {y: 87, h: 80})],
  },
  'log4j2-spring': {
    hook: 'Add -spring and Boot takes care of it.',
    draw: (p) => p.rows([['log4j2.xml', 'read before Spring starts', 'warn'], ['log4j2-spring.xml', 'Boot starts it', 'good', 'b']], {z: 21}),
  },
  'starter-validation': {
    hook: 'You want validation? The starter is called validation.',
    draw: (p) => p.rows([['starter-logging', 'Logback', 'gray'], ['starter-log4j2', 'Log4j2', 'gray'], ['starter-validation', 'Hibernate Validator', 'good', 'b']], {z: 21}),
  },
  'constraint-validator': {
    hook: 'The @ is the sign, the validator is the judge.',
    draw: ({q, chain}) => [chain([['@Password', 'info', 0, {m: 1, z: 21}], ['@Constraint(\nvalidatedBy)', 'gray', 0, {m: 1, z: 21}], ['Constraint\nValidator.isValid', 'good', 1, {m: 1, z: 21}]], {y: 87, h: 80})],
  },
};

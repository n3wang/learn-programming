import {box, arrow} from '../kit.js';

export default {
  'starter-web': {
    hook: 'A starter is a meal kit: all parts, sizes that fit.',
    draw: ({q, chain}) => [chain([['starter-web', 'info', 0, {m: 1, z: 21}], ['Tomcat', 'good', 1, {z: 21}], ['Spring MVC', 'good', 1, {z: 21}], ['Jackson', 'good', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'one line brings them all, versions tested', 'good', {z: 21}))],
  },
  'maven-wrapper': {
    hook: 'mvnw brings its own Maven.',
    draw: (p) => p.rows([['mvn package', 'needs Maven installed', 'warn'], ['./mvnw package', 'downloads the right Maven', 'good']], {z: 21}),
  },
  'managed-versions': {
    hook: 'The parent buys the clothes: all in matching sizes.',
    draw: ({q}) => [q(150, 20, 340, 70, box(150, 20, 340, 70, 'spring-boot-starter-parent\nholds the versions', 'good', {z: 20})), ...['web', 'data-jpa', 'security'].flatMap((s, i) => [arrow(320, 92, 120 + i * 200, 148), box(35 + i * 200, 155, 170, 65, s + '\n(no version)', 'info', {z: 18})])],
  },
  'spring-boot-run': {
    hook: 'run = compile and go, no jar.',
    draw: (p) => p.rows([['mvn test', 'runs the tests', 'gray'], ['mvn package', 'builds the jar', 'gray'], ['mvn spring-boot:run', 'starts from the classes', 'good', 'b']], {z: 21}),
  },
  'springbootapplication': {
    hook: 'One @ with three jobs: set up, guess, search.',
    draw: ({q, chain}) => [chain([['@SpringBoot\nApplication', 'info', 0, {m: 1, z: 21}]], {y: 52, h: 80}), q(20, 172, 186, 60, box(20, 172, 186, 60, 'configuration', 'good', {z: 21})), q(226, 172, 186, 60, box(226, 172, 186, 60, 'auto-configuration', 'good', {z: 21})), q(432, 172, 186, 60, box(432, 172, 186, 60, 'component scan', 'good', {z: 21}))],
  },
  'application-ready': {
    hook: 'Ready = the shop is open.',
    draw: ({q, chain}) => [chain([['Environment', 'gray', 0, {z: 21}], ['context\nrefresh', 'gray', 0, {z: 21}], ['Tomcat up', 'gray', 0, {z: 21}], ['Application\nReadyEvent', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'start-class': {
    hook: 'The loader starts first, then your class.',
    draw: (p) => p.rows([['Main-Class', 'Boot\'s JarLauncher', 'gray'], ['Start-Class', 'your @SpringBootApplication', 'good']], {heads: ['in the manifest', 'points to'], z: 20}),
  },
};

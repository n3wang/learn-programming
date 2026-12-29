import {t, box, line, arrow, cross, RED} from '../kit.js';

export default {
  'repackage': {
    hook: 'One fat jar: your code, the libraries and the starter motor.',
    draw: ({q, chain}) => [chain([['thin jar', 'info', 0, {z: 21}], ['repackage', 'gray', 0, {m: 1, z: 21}], ['fat jar:\nloader + libs + code', 'good', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'java -jar app.jar', 'good', {m: 1, z: 21}))],
  },
  'layertools': {
    hook: 'What never changes goes at the bottom.',
    draw: ({q}) => [t(160, 40, 'app.jar', {m: 1, b: 1, z: 21}), box(60, 60, 200, 150, 'one big\nfile', 'info', {z: 22}), arrow(268, 135, 333, 135), q(340, 20, 280, 210, ...['your code', 'snapshots', 'loader', 'libraries'].map((s, i) => box(340, 22 + i * 52, 280, 46, s, i ? 'gray' : 'good', {z: 19})))],
  },
  'cf-push': {
    hook: 'Push the app, the platform brings the Java.',
    draw: ({q, chain}) => [chain([['cf push', 'info', 0, {m: 1, z: 21}], ['upload jar', 'gray', 0, {z: 21}], ['buildpack\nadds a JRE', 'good', 1, {z: 21}], ['running', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'heroku-dyno': {
    hook: 'A dyno is a small Linux box for your process.',
    draw: ({q, chain}) => [chain([['git push\nheroku', 'info', 0, {m: 1, z: 21}], ['dyno:\nLinux container', 'good', 1, {z: 21}], ['java -jar …', 'gray', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'build-image': {
    hook: 'No Dockerfile? Maven builds the image.',
    draw: ({q, chain}) => [chain([['mvn spring-boot:\nbuild-image', 'info', 0, {m: 1, z: 21}], ['buildpacks', 'good', 1, {z: 21}], ['container image', 'good', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'no Dockerfile needed', 'good', {z: 21}))],
  },
  'clusterip': {
    hook: 'ClusterIP: an inside phone number.',
    draw: ({q}) => [box(20, 90, 130, 70, 'internet', 'gray', {z: 20}), box(230, 20, 390, 210, '', 'plain'), t(425, 48, 'cluster', {b: 1, z: 18}), box(250, 90, 150, 70, 'Service\nClusterIP', 'info', {z: 20}), box(460, 90, 140, 70, 'app', 'good', {z: 22}), arrow(405, 125, 453, 125), q(150, 95, 80, 60, line(153, 125, 228, 125, RED, {d: 1}), cross(190, 125, 13)), q(250, 175, 350, 44, t(425, 204, 'inside only; outside needs Ingress', {b: 1, z: 18}))],
  },
  'servlet-initializer': {
    hook: 'A WAR has no main: this class starts it.',
    draw: (p) => p.rows([['java -jar app.jar', 'main() starts it', 'gray'], ['app.war in Tomcat', 'SpringBootServletInitializer', 'good']], {z: 21}),
  },
};

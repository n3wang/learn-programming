import {box, arrow} from '../kit.js';

export default {
  'dispatcher-servlet': {
    hook: 'One reception desk for the whole house.',
    draw: ({q}) => [box(20, 85, 120, 80, 'request', 'info', {z: 21}), arrow(145, 125, 183, 125), q(190, 75, 200, 100, box(190, 75, 200, 100, 'Dispatcher\nServlet', 'good', {m: 1, z: 22})), ...['mapping', 'controller', 'view'].flatMap((s, i) => [arrow(393, 125, 456, 53 + i * 72), box(463, 25 + i * 72, 157, 56, s, 'gray', {z: 20})])],
  },
  'view-resolver': {
    hook: 'From a name to a page.',
    draw: ({q, chain}) => [chain([['"index"', 'info', 0, {m: 1, z: 21}], ['ViewResolver', 'good', 1, {z: 21}], ['index.html', 'info', 0, {m: 1, z: 21}]], {y: 87, h: 80})],
  },
  'templates-folder': {
    hook: 'Templates live in templates.',
    draw: ({q, term}) => [term(20, 59, 370, 132, ['src/main/resources/', '  static/      {d|css, js}', '  {?|templates/}   {d|index.html}'], {z: 20}), q(410, 75, 210, 100, box(410, 75, 210, 100, 'here', 'good', {z: 21}))],
  },
  'controller-view': {
    hook: '@Controller: the String is a page. @RestController: it is just text.',
    draw: (p) => p.rows([['@Controller', '"index" → index.html', 'good'], ['@RestController', '"index" → the word index', 'bad']], {z: 20}),
  },
  'hidden-method': {
    hook: 'The browser knows GET and POST only; a hidden note says DELETE.',
    draw: ({q, chain}) => [chain([['form: POST', 'info', 0, {z: 21}], ['_method=delete', 'warn', 1, {m: 1, z: 21}], ['HiddenHttp\nMethodFilter', 'good', 1, {z: 21}], ['@DeleteMapping', 'good', 0, {m: 1, z: 21}]], {y: 87, h: 80, gap: 26})],
  },
};

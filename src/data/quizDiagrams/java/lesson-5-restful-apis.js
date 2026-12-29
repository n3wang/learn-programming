import {box} from '../kit.js';

export default {
  'restcontroller': {
    hook: 'Rest: the answer goes straight to the body.',
    draw: (p) => p.rows([['@Controller', '"index" → a page', 'info', ''], ['@RestController', 'object → JSON body', 'good']], {z: 21}),
  },
  'rest-path': {
    hook: 'The path is the thing, the verb is the method.',
    draw: (p) => p.rows([['GET /getAllCourses', 'verb twice', 'bad'], ['POST /courses/list', 'POST to read?', 'bad'], ['GET /courses/', 'verb + thing', 'good', 'b']], {z: 21}),
  },
  'header-version': {
    hook: 'The version travels in the envelope, not in the address.',
    draw: ({q, term}) => [term(20, 77, 370, 96, ['GET /courses/', '{?|X-API-VERSION: v2}'], {z: 20}), q(410, 75, 210, 100, box(410, 75, 210, 100, 'a request header', 'good', {z: 21}))],
  },
  'media-type-version': {
    hook: '"I accept version 2", says the client.',
    draw: ({q, term}) => [term(20, 48, 600, 88, ['GET /courses/', '{?|Accept: application/vnd.sbip.app-v2+json}'], {z: 20}), q(20, 172, 600, 60, box(20, 172, 600, 60, 'produces = "…v2+json" on the method', 'good', {z: 21}))],
  },
  'course-404': {
    hook: 'Not there? Then say so: 404.',
    draw: ({q, chain}) => [chain([['DELETE\n/courses/99', 'info', 0, {m: 1, z: 21}], ['CourseNotFound\nException', 'gray', 0, {z: 21}], ['404', 'bad', 1, {m: 1, z: 21}]], {y: 87, h: 80})],
  },
  'oauth2-resource-server': {
    hook: 'Show your ticket at the door of the API.',
    draw: ({q, chain}) => [chain([['client', 'info', 0, {z: 21}], ['Bearer\nJWT', 'warn', 0, {m: 1, z: 21}], ['API checks the\nsignature', 'good', 1, {z: 21}], ['courses', 'gray', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'mockmvc': {
    hook: 'Test the controller without opening a port.',
    draw: ({q, chain}) => [chain([['test', 'info', 0, {z: 21}], ['MockMvc', 'good', 1, {m: 1, z: 21}], ['Controller', 'gray', 0, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'no real server needed', 'good', {z: 21}))],
  },
};

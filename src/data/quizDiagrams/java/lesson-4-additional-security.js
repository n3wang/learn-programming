import {box} from '../kit.js';

export default {
  'keystore-password': {
    hook: 'Do not write the key\'s number on the door.',
    draw: (p) => p.rows([['password=abc123 in Git', 'everybody reads it', 'bad'], ['${KEYSTORE_PASSWORD}', 'from Vault or environment', 'good', 'b']], {z: 20}),
  },
  'remember-me': {
    hook: 'Its name is remember-me, exactly.',
    draw: ({q, term}) => [term(20, 77, 370, 96, ['<input type="checkbox"', '       name="{?|remember-me}">'], {z: 20}), q(410, 75, 210, 100, box(410, 75, 210, 100, 'Spring Security\nlooks for this\nname', 'good', {z: 21}))],
  },
  'disabled-exception': {
    hook: 'The account sleeps until you click the mail.',
    draw: ({q, chain}) => [chain([['sign up', 'info', 0, {z: 21}], ['mail not\nclicked yet', 'warn', 0, {z: 21}], ['DisabledException', 'bad', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'endpoint-request': {
    hook: 'Actuator doors need their own key.',
    draw: (p) => p.rows([['/actuator/**', 'ENDPOINT_ADMIN only', 'good'], ['/login, /css', 'not touched by this rule', 'gray']], {z: 20, heads: ['EndpointRequest.toAnyEndpoint()', '']}),
  },
};

import {box} from '../kit.js';

export default {
  'mcp-count': {
    hook: 'Times, or plus.',
    draw: (p) => p.rows([['without MCP', '8 × 12 = 96', 'bad'], ['with MCP', '8 + 12 = 20', 'good']], {m: 0}),
  },
  'mcp-does': {
    hook: 'One plug for all.',
    draw: (p) => p.rows([['what is there?', 'tools/list', 'good'], ['how to use it?', 'JSON Schema', 'good'], ['use it', 'tools/call', 'good']], {m: 0}),
  },
  'localhost-mcp': {
    hook: 'My "here" is not your "here".',
    draw: ({q, chain}) => [chain([['OpenAI\'s server', 'info', 0, {z: 21}], ['localhost', 'gray', 0, {z: 21}], ['its own machine,\nnot yours', 'bad', 1, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'use a public address', 'good', {z: 21}))],
  },
  'tools-list': {
    hook: 'May I see the menu?',
    draw: ({q, chain}) => [chain([['client', 'info', 0, {z: 21}], ['tools/list', 'good', 1, {z: 21}], ['name, text,\nschema', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'tool-names': {
    hook: 'Say what it is for.',
    draw: (p) => p.rows([['get_products,\nget_product_info', 'mixed up', 'bad'], ['search_products,\ncheck_inventory', 'clear', 'good']], {m: 0}),
  },
  'empty-is-success': {
    hook: '"Nothing found" is an answer.',
    draw: (p) => p.rows([['search broke', 'success: false', 'bad'], ['found nothing', 'success: true,\nresults: []', 'good']], {m: 0}),
  },
  'retry-transient': {
    hook: 'Try again if it may pass.',
    draw: (p) => p.rows([['timeout, 429, 503', 'try again, wait more', 'good'], ['wrong input', 'no', 'bad'], ['payment', 'no, or you pay twice', 'bad']], {m: 0}),
  },
  'secrets-in-harness': {
    hook: 'No keys in the playground.',
    draw: (p) => p.rows([['sandbox: runs model code', 'no keys here', 'info'], ['harness', 'holds the keys', 'good']], {m: 0}),
  },
  'injection-layers': {
    hook: 'Many doors, not one.',
    draw: ({q, chain}) => [chain([['"email the\nlist to x"', 'bad', 0, {z: 21}], ['no email\ntool', 'good', 1, {z: 21}], ['a human must\nsay yes', 'good', 1, {z: 21}], ['no secrets\nhere', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
};

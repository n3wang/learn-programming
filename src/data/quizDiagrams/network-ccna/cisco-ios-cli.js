import {box} from '../kit.js';

export default {
  'shell': {
    hook: 'The shell is the outside you touch.',
    draw: ({q, chain}) => [chain([['you', 'info', 0, {z: 21}], ['shell: GUI\nor CLI', 'good', 1, {z: 21}], ['operating\nsystem', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'console-port': {
    hook: 'Sit next to it and talk.',
    draw: (p) => p.rows([['console port', 'you, at the box', 'good'], ['other ports', 'user traffic', 'good']], {m: 0}),
  },
  'rollover': {
    hook: 'Roll it over: 1 becomes 8.',
    draw: (p) => p.rows([['pin 1', '8', 'good'], ['pin 2', '7', 'good'], ['pin 3', '6', 'good'], ['pin 4', '5', 'good']], {m: 0}),
  },
  'user-exec': {
    hook: '> looks, # rules.',
    draw: (p) => p.rows([['Router>', 'look only (user EXEC)', 'good'], ['Router#', 'all commands', 'good'], ['Router(config)#', 'change settings', 'good']], {m: 1}),
  },
  'climb-modes': {
    hook: 'Two steps up.',
    draw: ({q, chain}) => [chain([['R1>', 'info', 0, {m: 1, z: 21}], ['enable', 'good', 1, {m: 1, z: 21}], ['R1#', 'info', 0, {m: 1, z: 21}], ['conf t', 'good', 1, {m: 1, z: 21}]], {y: 87, h: 80, m: 1})],
  },
  'do-show': {
    hook: 'In config, say "do" first.',
    draw: (p) => p.rows([['(config)# show clock', 'error', 'bad'], ['(config)# do show clock', 'works', 'good', 'b']], {m: 1}),
  },
  'running-startup': {
    hook: 'RAM is now, NVRAM is next time.',
    draw: (p) => p.rows([['running-config', 'RAM, live now', 'good'], ['startup-config', 'NVRAM, read at boot', 'good']], {m: 0}),
  },
  'save-config': {
    hook: 'Write it down or lose it.',
    draw: ({q, chain}) => [chain([['RAM', 'info', 0, {z: 21}], ['write', 'good', 1, {m: 1, z: 21}], ['NVRAM', 'info', 0, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'copy running-config startup-config', 'good', {m: 1, z: 21}))],
  },
  'enable-password': {
    hook: 'Written on the door for all to read.',
    draw: (p) => p.rows([['enable password', 'plain text in the config', 'bad'], ['+ type 7', 'weak, easy to undo', 'bad']], {m: 0}),
  },
  'secret-wins': {
    hook: 'The secret beats the password.',
    draw: (p) => p.rows([['both are set', 'ask for one', 'good'], ['enable password', 'ignored', 'bad', 'b'], ['enable secret', 'accepted', 'good', 'b']], {m: 0}),
  },
  'unique-prefix': {
    hook: 'Short is fine if only one fits.',
    draw: (p) => p.rows([['e', 'enable? exit? ethernet?', 'bad'], ['en', 'enable', 'good']], {m: 1}),
  },
  'ctrl-z': {
    hook: 'Z runs the line, C drops it.',
    draw: (p) => p.rows([['Ctrl-C', 'throws the line away', 'good'], ['Ctrl-Z', 'runs the line,\nthen leaves', 'warn']], {m: 0}),
  },
};

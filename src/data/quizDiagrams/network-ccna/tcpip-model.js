import {box} from '../kit.js';

export default {
  'why-layers': {
    hook: 'Change one drawer, not the desk.',
    draw: (p) => p.rows([['mail', 'stays the same', 'good'], ['Ethernet or Wi-Fi', 'can be changed', 'good']], {m: 0}),
  },
  'protocol': {
    hook: 'A language for machines.',
    draw: ({q, chain}) => [chain([['device', 'info', 0, {z: 21}], ['same rules', 'good', 1, {z: 21}], ['device', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'osi-order': {
    hook: 'Please Do Not Throw Sausage Pizza Away.',
    draw: ({steps}) => steps(['Physical', 'Data Link', 'Network', 'Transport', 'Session', 'Presentation', 'Application']),
  },
  'still-layer-seven': {
    hook: 'Five floors, but the top is still "7".',
    draw: (p) => p.rows([['OSI', '7 layers, top is 7', 'good'], ['TCP/IP here', '5 layers, top\nis still "7"', 'good']], {m: 0}),
  },
  'layer-two-job': {
    hook: 'Layer 2 goes one step at a time.',
    draw: ({q, chain}) => [chain([['PC1', 'info', 0, {z: 21}], ['R1', 'info', 0, {z: 21}], ['R2', 'info', 0, {z: 21}], ['SRV1', 'info', 0, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'each hop, with MAC addresses', 'good', {z: 21}))],
  },
  'switch-no-hop': {
    hook: 'A switch is not a stop.',
    draw: (p) => p.rows([['next router', 'a hop', 'good'], ['last host', 'a hop', 'good'], ['switch', 'not a hop', 'bad']], {m: 0}),
  },
  'ip-vs-mac': {
    hook: 'IP stays, MAC changes.',
    draw: (p) => p.rows([['destination IP', 'SRV1, all the way', 'good'], ['destination MAC', 'new at each hop', 'good']], {m: 0}),
  },
  'port-numbers': {
    hook: 'IP finds the house, the port finds the room.',
    draw: (p) => p.rows([['53', 'DNS', 'good'], ['80', 'HTTP', 'good'], ['443', 'HTTPS', 'good']], {m: 0}),
  },
  'https-layer': {
    hook: 'It serves the app. It is not the app.',
    draw: (p) => p.rows([['browser', 'the app', 'info'], ['HTTPS', 'layer 7 protocol', 'good'], ['IP', 'layer 3', 'info']], {m: 0}),
  },
  'encapsulation': {
    hook: 'Wrap from 7 down to 2, then bits.',
    draw: ({steps}) => steps(['data (L7)', '+ port (L4)', '+ IP (L3)', '+ MAC (L2)', 'bits']),
  },
  'frame': {
    hook: 'Segment in packet in frame.',
    draw: (p) => p.rows([['L4', 'segment', 'good'], ['L3', 'packet', 'good'], ['L2', 'frame', 'good', 'b']], {m: 0}),
  },
  'same-layer': {
    hook: 'Same floor, two houses.',
    draw: (p) => p.rows([['L3 on PC1 ↔ L3 on SRV1', 'same-layer', 'good'], ['L4 on L3, in one PC', 'adjacent-layer', 'info', '']], {m: 0}),
  },
};

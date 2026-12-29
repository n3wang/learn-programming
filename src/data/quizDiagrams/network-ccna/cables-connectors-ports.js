import {box} from '../kit.js';

export default {
  'shared-standards': {
    hook: 'Different makers, one rule book.',
    draw: ({q, chain}) => [chain([['Dell PC', 'info', 0, {z: 21}], ['same standard', 'good', 1, {z: 21}], ['Cisco switch', 'info', 0, {z: 21}]], {y: 52, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'same plug, same bit format', 'good', {z: 21}))],
  },
  'bit-and-byte': {
    hook: 'Eight bits make one byte.',
    draw: (p) => p.rows([['1 bit', 'a 0 or a 1', 'good'], ['1 byte', '8 bits', 'good']], {m: 0}),
  },
  'megabit': {
    hook: 'Links count by thousands, not 1,024.',
    draw: (p) => p.rows([['1 kilobit', '1,000 bits', 'good'], ['1 megabit', '1,000,000 bits', 'good'], ['1 gigabit', '1,000,000,000 bits', 'good']], {m: 0}),
  },
  'rj45': {
    hook: 'Eight places, eight contacts.',
    draw: ({q, chain}) => [chain([['8 pins, copper plug', 'info', 0, {z: 21}], ['8P8C = RJ45', 'good', 1, {z: 21}]], {y: 87, h: 80})],
  },
  'utp': {
    hook: 'Four twisted pairs, no metal coat.',
    draw: (p) => p.rows([['pairs', '4 (8 wires)', 'good'], ['twisted', 'less noise', 'good'], ['metal shield', 'none', 'bad']], {m: 0}),
  },
  'copper-100m': {
    hook: 'Copper gets tired at 100 meters.',
    draw: ({rows, q}) => [rows([['up to the limit', 'good signal', 'good'], ['past it', 'weak, errors', 'bad']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'UTP limit: 100 m', 'good', {z: 20}))],
  },
  'cat-by-speed': {
    hook: 'Faster copper, higher Cat.',
    draw: (p) => p.rows([['10BASE-T', 'Cat 3', 'good'], ['100BASE-T', 'Cat 5', 'good'], ['1000BASE-T', 'Cat 5e', 'good']], {m: 0}),
  },
  'crossover': {
    hook: 'Same kind of device: cross the wires.',
    draw: ({rows, q}) => [rows([['router sends on 1–2', 'far side hears on 3–6', 'good']], {low: 172, m: 0}), q(20, 184, 600, 50, box(20, 184, 600, 50, 'crossover cable', 'good', {z: 20}))],
  },
  'auto-mdix': {
    hook: 'The port turns itself around.',
    draw: ({q, chain}) => [chain([['any cable', 'info', 0, {z: 21}], ['port swaps\nTx and Rx', 'good', 1, {z: 21}], ['link works', 'info', 0, {z: 21}]], {y: 87, h: 80})],
  },
  'gigabit-pairs': {
    hook: 'Gigabit uses every wire, both ways.',
    draw: (p) => p.rows([['100BASE-T', '2 pairs, one way each', 'good'], ['1000BASE-T', '4 pairs, both ways', 'good']], {m: 0}),
  },
  'single-mode': {
    hook: 'One thin core, very far.',
    draw: (p) => p.rows([['multimode', 'inside a\nbuilding, cheaper', 'good'], ['single-mode', 'tens of km, laser, dear', 'good']], {m: 0}),
  },
  'utp-for-pcs': {
    hook: 'Near and cheap wins the desk.',
    draw: (p) => p.rows([['one floor', 'under 100 m', 'good'], ['switch ports', 'cheap', 'good'], ['most PCs', 'no fiber port', 'bad']], {m: 0}),
  },
};

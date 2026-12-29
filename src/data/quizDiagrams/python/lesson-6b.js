import {t, box, line, arrow, curve, cross, tick, dot, person, disk, folder, lock, INK, GRAY, RED, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  'break-remaining': {
    hook: 'break: out of the door. The rest never happens.',
    draw: ({q}) => [...[0, 1, 2, 3].map((i) => box(20 + i * 88, 85, 80, 80, String(i), i === 3 ? 'warn' : 'info', {m: 1, z: 26})), t(324, 195, 'break', {m: 1, b: 1, z: 20, c: RED}), q(385, 85, 235, 80, box(385, 85, 235, 80, '4 … 99: skipped', 'gray', {z: 22}))],
  },
  'break-last-print': {
    hook: 'It prints first, then checks, then leaves.',
    draw: ({q, term}) => [term(20, 30, 330, 190, ['for i in range(100):', '    print(i)', '    if i == 3:', '        {y|break}'], {z: 21}), arrow(356, 125, 403, 125), q(410, 30, 210, 190, term(410, 30, 210, 190, ['0', '1', '2', '{g|3}   last'], {z: 24}))],
  },
  'break-meaning': {
    hook: 'break = exit. continue = next round.',
    draw: ({q}) => [box(30, 45, 330, 160, '', 'info'), t(195, 80, 'loop', {b: 1, z: 22}), box(120, 105, 150, 65, 'break', 'warn', {m: 1, z: 24}), q(280, 105, 340, 65, arrow(276, 137, 423, 137, RED), box(430, 105, 190, 65, 'after the loop', 'good', {z: 22}))],
  },
};

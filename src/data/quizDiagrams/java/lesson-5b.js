import {t, box, line, dot, INK, RED, GREEN} from '../kit.js';

export default {
  'next-double': {
    hook: 'From 0.0 up to almost 1.',
    draw: ({q}) => [t(320, 40, 'rand.nextDouble()', {m: 1, b: 1, z: 23}), line(100, 120, 540, 120, INK, {w: 4}), q(60, 70, 520, 80, dot(100, 120, GREEN, 12), `<circle cx="540" cy="120" r="12" fill="#fff" stroke="${RED}" stroke-width="4"/>`, t(100, 95, '0.0 in', {b: 1, z: 19}), t(540, 95, '1.0 out', {b: 1, z: 19})), q(130, 170, 380, 55, box(130, 170, 380, 55, '0.0 <= value < 1.0', 'good', {m: 1, z: 22}))],
  },
  'random-index': {
    hook: '4 things: nextInt(4) gives exactly 0 to 3.',
    draw: ({q, cells}) => [cells(['"A"', '"B"', '"C"', '"D"'], {y: 55, h: 64}), q(60, 172, 520, 60, box(60, 172, 520, 60, 'rand.nextInt(4)', 'good', {m: 1, z: 21}))],
  },
};

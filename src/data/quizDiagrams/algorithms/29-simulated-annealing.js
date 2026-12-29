import {t, box, arrow, curve, dot, GREEN, BLUE, AMBER} from '../kit.js';

export default {
  'many-minima': {
    hook: 'Many valleys: you must be able to climb out.',
    draw: ({q}) => [curve('M40 60C90 60 90 170 140 170S190 90 230 90S280 215 340 215S400 70 440 70S490 180 530 180S580 60 610 60', BLUE, {plain: 1}), dot(140, 160, AMBER, 10), q(250, 30, 180, 32, t(340, 54, 'many valleys', {b: 1, z: 20, c: GREEN})), q(150, 50, 160, 85, curve('M150 142C175 60 255 50 296 125', GREEN))],
  },
  'better-accepted': {
    hook: 'Better? Always yes.',
    draw: (p) => p.rows([['E gets smaller', 'always accept', 'good'], ['E gets bigger', 'accept sometimes: exp(−ΔE / T)', 'warn']], {m: 0, z: 20, lw: 220}),
  },
  'cooling': {
    hook: 'It cools down slowly.',
    draw: ({q, chain}) => [t(320, 38, 'T ← T · u,  u = 0.9', {b: 1, z: 21, w: 600, m: 1}), chain([['100', 'info', 0, {m: 1, z: 21}], ['90', 'good', 1, {m: 1, z: 21}], ['81', 'good', 1, {m: 1, z: 21}], ['73', 'good', 1, {m: 1, z: 21}], ['…', 'good', 1, {m: 1, z: 21}]], {y: 70, h: 80}), q(60, 172, 520, 60, box(60, 172, 520, 60, '0 < u < 1', 'good', {m: 1, z: 21}))],
  },
  'tsp-neighbor': {
    hook: 'Swap two cities and try.',
    draw: ({q, cells}) => [cells(['A', 'B', 'C', 'D', 'E'], {y: 30, h: 58, idx: false}), arrow(320, 95, 320, 142), q(20, 148, 600, 70, cells(['A', 'D', 'C', 'B', 'E'], {y: 154, h: 58, idx: false, hit: [1, 3]}))],
  },
  'slow-cooling': {
    hook: 'Slow cooling makes better metal.',
    draw: (p) => p.rows([['u = 0.80', 'few steps, fast', 'warn'], ['u = 0.999', 'many steps, often better', 'good']], {z: 21, lw: 220}),
  },
};

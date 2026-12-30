import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, axes, box, circle, dot, ground, label, line, path, plot, spring} from './common.js';

const wall = (x) => [line(x, 70, x, 170, INK, {w: 5}), line(x, 172, x + 4, 172, INK)];
const wave = (x, y, w, a, n, c) => path('M' + Array.from({length: 61}, (_, i) => `${x + (w * i) / 60} ${y - a * Math.sin((n * Math.PI * i) / 60)}`).join('L'), 'none', c, 4);

export default {
  mass: {
    hook: 'ω = √(k/m): four times the mass, half the frequency.',
    draw: ({back}) => [
      line(60, 50, 60, 100, INK, {w: 5}),
      spring(60, 200, 80),
      box(200, 55, 60, 50, 'm', 'info', {z: 20}),
      line(60, 150, 60, 200, INK, {w: 5}),
      spring(60, 200, 180),
      box(200, 140, 120, 80, '4m', 'info', {z: 22}),
      back(label(430, 82, 'ω', GREEN, 26), label(430, 180, 'ω / 2', RED, 26)),
    ],
  },
  hanging: {
    hook: 'Gravity shifts the rest position, not the frequency.',
    draw: ({back}) => [
      line(60, 40, 60, 110, INK, {w: 5}),
      spring(60, 190, 80),
      box(190, 55, 60, 50, 'm', 'info', {z: 20}),
      line(380, 30, 480, 30, INK, {w: 5}),
      path('M430 30v14l-14 8 28 14-28 14 28 14-28 14 14 8v16', 'none', INK, 3),
      box(400, 148, 60, 50, 'm', 'info', {z: 20}),
      arrow(500, 130, 500, 200, AMBER, {w: 4}),
      label(522, 168, 'g', AMBER, 22),
      back(label(250, 220, 'same √(k/m)', GREEN, 24)),
    ],
  },
  envelopes: {
    hook: 'Friction: straight-line decay. Viscous: exponential.',
    draw: ({back}) => [
      axes(60, 40, 500, 170, 't', 'x'),
      plot(60, 40, 500, 170, (u) => 0.5 + 0.48 * (1 - 0.8 * u) * Math.cos(36 * u)),
      back(line(60, 44, 560, 116, RED, {w: 3, dash: 1}), line(60, 206, 560, 134, RED, {w: 3, dash: 1})),
    ],
  },
  door: {
    hook: 'ζ = 1: back to rest fastest, with no swing through.',
    draw: ({back}) => [
      axes(60, 30, 480, 180, 't', ''),
      line(60, 150, 540, 150, GRAY, {w: 2, dash: 1}),
      plot(60, 30, 480, 180, (u) => 0.33 + 0.6 * Math.exp(-3 * u) * Math.cos(22 * u), RED),
      plot(60, 30, 480, 180, (u) => 0.33 + 0.6 * Math.exp(-2.5 * u), AMBER),
      plot(60, 30, 480, 180, (u) => 0.33 + 0.6 * (1 + 9 * u) * Math.exp(-9 * u), GREEN),
      back(label(430, 70, 'green: ζ = 1', GREEN, 20), label(430, 98, 'red rings, amber creeps', GRAY, 16)),
    ],
  },
  modes: {
    hook: 'Mode 1 together, mode 2 opposed.',
    draw: ({back}) => [
      wall(40),
      spring(40, 180, 120),
      box(180, 95, 70, 50, 'm', 'info', {z: 20}),
      spring(250, 390, 120),
      box(390, 95, 70, 50, 'm', 'info', {z: 20}),
      spring(460, 600, 120),
      wall(600),
      back(arrow(186, 68, 246, 68, RED, {w: 5}), arrow(454, 68, 394, 68, RED, {w: 5}), label(320, 204, 'mode 2: ω = √(3k/m)', RED, 22)),
    ],
  },
  string: {
    hook: 'Every whole number of half-waves fits.',
    draw: ({back}) => [
      line(60, 40, 60, 220, INK, {w: 6}),
      line(580, 40, 580, 220, INK, {w: 6}),
      wave(60, 70, 520, 30, 1, BLUE),
      back(wave(60, 140, 520, 26, 2, GREEN), wave(60, 200, 520, 22, 3, AMBER), label(320, 236, '1, 2, 3, … half-waves', GRAY, 17)),
    ],
  },
};

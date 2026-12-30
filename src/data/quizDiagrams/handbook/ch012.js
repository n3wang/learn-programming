import {AMBER, BLUE, GRAY, GREEN, INK, RED, curve} from '../kit.js';
import {arrow, box, chain, circle, dot, ground, label, line, path} from './common.js';

export default {
  bend: {
    hook: 'Turning at steady speed still accelerates: towards the centre.',
    draw: ({back}) => [
      curve('M150 220A170 170 0 0 1 320 50', GRAY, {w: 24, plain: 1}),
      dot(200, 100, BLUE, 14),
      arrow(200, 100, 262, 38, INK, {w: 5}),
      label(282, 34, 'v', INK, 20),
      back(arrow(200, 100, 280, 180, RED, {w: 6}), label(340, 188, 'a = v²/R', RED, 22)),
      dot(320, 220, GRAY, 6),
      label(362, 226, 'centre', GRAY, 15),
    ],
  },
  radar: {
    hook: 'One range and two angles: spherical.',
    draw: ({q, back}) => [
      ground(90, 320, 200),
      path('M150 200a40 30 0 0 1 80 0z', '#dbeafe', BLUE),
      line(190, 185, 330, 55, GRAY, {w: 3, dash: 1}),
      dot(336, 50, RED, 11),
      back(label(250, 96, 'ρ', INK, 22), curve('M250 186A62 62 0 0 0 236 142', AMBER), label(270, 162, 'φ, θ', AMBER, 20)),
      q(400, 100, 200, 60, box(400, 100, 200, 60, 'spherical', 'good', {z: 22})),
    ],
  },
  bead: {
    hook: 'Turning frame plus motion inside it: Coriolis.',
    draw: ({back}) => [
      dot(170, 190, INK, 10),
      line(170, 190, 470, 90, GRAY, {w: 12}),
      dot(320, 140, AMBER, 18),
      curve('M250 215A90 90 0 0 0 262 150', BLUE, {w: 4}),
      label(288, 204, 'ω', BLUE, 24),
      arrow(342, 133, 410, 110, GREEN, {w: 5}),
      label(420, 136, 'sliding out', GREEN, 16),
      back(arrow(314, 122, 290, 52, RED, {w: 6}), label(288, 36, '2ω × v_rel', RED, 20)),
    ],
  },
  newton: {
    hook: 'Forces, frame, kinematics, then F = ma.',
    draw: ({back}) => [
      box(60, 90, 110, 80, 'body', 'info'),
      arrow(115, 90, 115, 30, GREEN, {w: 5}),
      arrow(115, 170, 115, 232, RED, {w: 5}),
      arrow(170, 130, 250, 130, INK, {w: 5}),
      back(chain([['forces', 'good'], ['axes', 'info'], ['a', 'info'], ['F = ma', 'good']], {x: 270, w: 350, gap: 22, y: 100, h: 60, z: 17})),
    ],
  },
  collision: {
    hook: 'Internal impact forces cancel: momentum stays, energy does not.',
    draw: ({back}) => [
      ground(30, 610, 180),
      box(60, 130, 100, 46, 'A', 'info'),
      arrow(170, 153, 240, 153, BLUE, {w: 5}),
      box(260, 130, 100, 46, 'B', 'warn'),
      arrow(390, 120, 430, 120, GRAY, {w: 3}),
      box(450, 130, 80, 46, 'A', 'info'),
      box(530, 130, 80, 46, 'B', 'warn'),
      back(label(320, 40, 'Σ mv before = Σ mv after', GREEN, 24), label(320, 220, 'kinetic energy is lost', RED, 18)),
    ],
  },
  coaster: {
    hook: 'Speed against height: energy.',
    draw: ({back}) => [
      path('M40 60C140 60 180 200 280 200S420 90 600 110', 'none', GRAY, 6),
      dot(70, 46, BLUE, 13),
      dot(280, 186, BLUE, 13),
      line(330, 60, 330, 186, AMBER, {w: 3, dash: 1}),
      label(348, 124, 'h', AMBER, 20),
      back(label(450, 210, '½v² gained = g h', GREEN, 22)),
    ],
  },
  paths: {
    hook: 'Gravity only cares about the height difference.',
    draw: ({back}) => [
      ground(80, 560, 210),
      line(380, 70, 560, 70, INK, {w: 6}),
      box(120, 164, 50, 44, '', 'warn'),
      path('M145 164V70H385', 'none', BLUE, 4),
      path('M170 185C300 250 260 10 400 70', 'none', GREEN, 4),
      circle(400, 70, 9, INK),
      back(label(480, 130, 'W = −mgh', RED, 24), label(480, 160, 'either way', GRAY, 17)),
    ],
  },
};

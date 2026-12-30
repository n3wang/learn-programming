import {AMBER, BLUE, GRAY, GREEN, INK, RED} from '../kit.js';
import {arrow, axes, box, chain, circle, dot, label, line, path} from './common.js';

const spiral = (n, dt) => {
  let [x, v] = [1, 0];
  const pts = [];
  for (let i = 0; i <= n; i++) {
    pts.push([200 + 60 * x, 125 - 60 * v]);
    [x, v] = [x + dt * v, v - dt * x];
  }
  return 'M' + pts.map(([a, b]) => `${a.toFixed(1)} ${b.toFixed(1)}`).join('L');
};

export default {
  state: {
    hook: 'z = [x; ẋ]: first order, twice the size.',
    draw: ({back}) => [
      box(60, 90, 200, 70, 'M ẍ + C ẋ + K x = f', 'info', {z: 20}),
      arrow(280, 125, 360, 125, INK, {w: 4}),
      back(box(380, 90, 200, 70, 'ż = A z + F', 'good', {z: 22}), label(480, 190, '2n first-order equations', GRAY, 16)),
    ],
  },
  euler: {
    hook: 'Tangent steps spiral outwards: energy is invented.',
    draw: ({back}) => [
      circle(200, 125, 60, 'none', GRAY, 3),
      dot(260, 125, INK, 8),
      label(200, 210, 'exact: a closed circle', GRAY, 16),
      label(120, 30, 'phase plane', GRAY, 15),
      back(path(spiral(9, 0.32), 'none', RED, 3), label(470, 110, 'Euler: growing', RED, 24)),
    ],
  },
  cholesky: {
    hook: 'Symmetric and cheapest: Cholesky.',
    draw: ({back}) => [
      ['state matrix', 'M⁻¹K', 'generalized', 'Cholesky'].map((s, i) => box(30 + i * 150, 60, 130, 60, s, 'info', {z: 18})).join(''),
      back(['2626', '191', '417', '97'].map((s, i) => label(95 + i * 150, 150, `${s} flops`, i === 3 ? GREEN : GRAY, 20)).join(''), label(545, 190, 'symmetric too', GREEN, 18)),
    ],
  },
  slopes: {
    hook: 'Displacement lines rise, acceleration lines fall.',
    draw: ({back}) => [
      axes(120, 30, 400, 180, 'log f', 'log v'),
      back(line(150, 200, 330, 40, BLUE, {w: 4}), line(310, 40, 490, 200, RED, {w: 4}), label(180, 130, 'constant x: +1', BLUE, 18), label(470, 110, 'constant a: −1', RED, 18)),
    ],
  },
};

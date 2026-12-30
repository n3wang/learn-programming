import {AMBER, BLUE, GRAY, GREEN, INK, RED, circle, dot, line, r, sketch, t} from './lib';

const lumped = (n) => 2 * n * Math.sin(Math.PI / (4 * n));
const consistent = (n) => {
  const c = Math.cos(Math.PI / (2 * n));
  return n * Math.sqrt((6 * (1 - c)) / (2 + c));
};
const exact = Math.PI / 2;

export default {
  rod: {
    id: 'hb/ch016/rod',
    title: 'How many elements are enough?',
    subtitle: 'First axial frequency of a fixed-free rod, in units of c/L (exact π/2 = 1.5708)',
    formula: '$\\omega_{lumped} = 2n\\sin\\dfrac{\\pi}{4n}, \\quad \\omega_{consistent} = n\\sqrt{\\dfrac{6(1-\\cos\\frac{\\pi}{2n})}{2+\\cos\\frac{\\pi}{2n}}}$',
    params: [{key: 'n', label: 'Elements n', meaning: 'Number of equal elements.', min: 1, max: 10, step: 1, default: 2}],
    compute: ({n}) => {
      const [a, b] = [lumped(n), consistent(n)];
      const Y = (v) => 190 - (v - 1.4) * 420;
      return {
        chartType: 'line',
        yLabel: 'number of elements; height is the lumped-mass frequency',
        series: Array.from({length: 10}, (_, i) => ({x: i + 1, y: +lumped(i + 1).toFixed(4), highlight: i + 1 === n})),
        sketch: sketch([
          line(40, 40, 40, 100, INK, {w: 6}),
          line(40, 70, 380, 70, INK, {w: 8}),
          Array.from({length: n}, (_, i) => dot(40 + (340 * (i + 1)) / n, 70, BLUE, 9)).join(''),
          line(40, Y(exact), 380, Y(exact), GREEN, {w: 3, dash: 1}),
          t(392, Y(exact), 'exact', {a: 'start', c: GREEN, z: 16}),
          dot(160, Y(a), BLUE, 10),
          dot(260, Y(b), AMBER, 10),
          t(530, 130, `lumped ${r(a, 4)}`, {c: BLUE, b: 1, z: 19}),
          t(530, 160, `consistent ${r(b, 4)}`, {c: AMBER, b: 1, z: 19}),
          t(530, 190, `errors ${r((100 * (a - exact)) / exact)} % / +${r((100 * (b - exact)) / exact)} %`, {c: GRAY, z: 16}),
        ]),
        stats: [
          {label: 'lumped', value: `${r(a, 4)} c/L`},
          {label: 'consistent', value: `${r(b, 4)} c/L`},
        ],
        note: 'The two methods bracket the exact answer, and both errors fall roughly as 1/n².',
      };
    },
  },
};

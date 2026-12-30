import {AMBER, BLUE, GRAY, GREEN, INK, RED, box, dot, line, poly, r, series, sketch, t} from './lib';

const mounts = [null, ['hand-held probe', 2], ['magnet', 7], ['beeswax', 25], ['steel stud', 31]];

export default {
  mount: {
    id: 'hb/ch019/mount',
    title: 'Mounted resonance and measurement error',
    subtitle: 'Accelerometer as a resonator; mounted frequencies are illustrative values',
    formula: '$\\dfrac{\\text{reading}}{\\text{true}} = \\dfrac{1}{1-(f/f_n)^2}$',
    params: [
      {key: 'm', label: 'Mounting', meaning: '1 probe, 2 magnet, 3 wax, 4 stud.', min: 1, max: 4, step: 1, default: 2},
      {key: 'f', label: 'f (kHz)', meaning: 'Frequency being measured.', min: 0.1, max: 6, step: 0.1, default: 1.5},
    ],
    compute: ({m, f}) => {
      const [name, fn] = mounts[m];
      const gain = (x) => Math.min(5, 1 / Math.abs(1 - (x / fn) ** 2));
      const err = (gain(f) - 1) * 100;
      const color = Math.abs(err) <= 5 ? GREEN : RED;
      const X = (x) => 60 + (x / 6) * 520;
      const Y = (g) => 200 - ((Math.min(3, g) - 0.5) / 2.5) * 160;
      return {
        chartType: 'line',
        yLabel: 'frequency, kHz; height is reading divided by true value',
        series: series(0.1, 6, 59, gain, f),
        sketch: sketch([
          line(60, 200, 590, 200, GRAY, {w: 2}),
          line(60, Y(1.05), 580, Y(1.05), GRAY, {w: 1, dash: 1}),
          poly(Array.from({length: 121}, (_, i) => [X(i / 20), Y(gain(i / 20))]), BLUE, 3),
          dot(X(f), Y(gain(f)), color, 9),
          t(70, 24, `${name}: resonance near ${fn} kHz`, {a: 'start', b: 1, z: 20}),
          t(70, 52, `error ${r(err)} %`, {a: 'start', c: color, b: 1, z: 22}),
          t(600, 224, 'dashed line: +5 %', {a: 'end', c: GRAY, z: 15}),
        ]),
        stats: [
          {label: '5 % limit', value: `${r(fn * Math.sqrt(1 - 1 / 1.05), 2)} kHz`},
          {label: 'error here', value: `${r(err)} %`},
        ],
        note: 'Keep the signal below about a fifth of the mounted resonance. (Standard undamped model, not from the handbook.)',
      };
    },
  },
};

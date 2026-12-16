import * as C from './cx';
import {sdiv} from './geom';

const {mul, scale, sub} = C;

/** Analytic test functions with first and second derivatives; `at` is a typical ordinary point. */
export const FN = [
  {label: 'z²', go: (z) => mul(z, z), d: (z) => scale(z, 2), dd: () => [2, 0], at: [0.9, 0.5]},
  {label: 'eᶻ', go: C.exp, d: C.exp, dd: C.exp, at: [0.2, 0.7]},
  {label: '1/z', go: (z) => sdiv([1, 0], z), d: (z) => sdiv([-1, 0], mul(z, z)), dd: (z) => sdiv([2, 0], C.ipow(z, 3)), at: [1.1, 0.9]},
  {label: 'sin z', go: C.sin, d: C.cos, dd: (z) => scale(C.sin(z), -1), at: [0.5, 0.6]},
  {label: 'z³ − z', go: (z) => sub(C.ipow(z, 3), z), d: (z) => sub(scale(mul(z, z), 3), [1, 0]), dd: (z) => scale(z, 6), at: [0.9, 0.6]},
];
export const fnOptions = FN.map(({label}, value) => ({label, value}));

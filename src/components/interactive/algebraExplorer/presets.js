import {A1} from './a1Groups';
import {A7} from './a7Rings';
import {A10} from './a10Modules';
import {A13} from './a13Fields';

/** Presets for <AlgebraExplorer preset="…" />. Same shape as the ComplexExplorer presets. */
export const ALGEBRA_PRESETS = {
  ...A1,
  ...A7,
  ...A10,
  ...A13,
};

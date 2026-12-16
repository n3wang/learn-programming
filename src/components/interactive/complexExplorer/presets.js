import {CH1_ARITHMETIC} from './ch1Arithmetic';
import {CH1_GEOMETRY} from './ch1Geometry';
import {CH2_MAPPINGS} from './ch2Mappings';
import {CH2_SERIES} from './ch2Series';
import {CH2_MULTIFUNCTIONS} from './ch2Multifunctions';

/**
 * Presets for <ComplexExplorer preset="…" />. Each has
 *   title, subtitle, formula ($…$ KaTeX), fig (book figure numbers), params,
 *   compute(values) → {panels, stats: [[label, value]], note}
 */
export const COMPLEX_PRESETS = {
  ...CH1_ARITHMETIC,
  ...CH1_GEOMETRY,
  ...CH2_MAPPINGS,
  ...CH2_SERIES,
  ...CH2_MULTIFUNCTIONS,
};

export const getComplexPreset = (id) => COMPLEX_PRESETS[id] ?? null;
